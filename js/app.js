/* Page behaviour: settings, sentence history, read-aloud and highlighting. */
(function () {
  const SWT = window.SWT;
  const $ = (id) => document.getElementById(id);
  const el = (tag, props, ...kids) => {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids);
    return n;
  };

  // ---------------------------------------------------------------- settings

  const KEY = 'common-word-trainer';
  const ALL_GROUPS = SWT.WORD_LISTS.flatMap((l) => l.groups.map((g) => l.id + ':' + g.id));
  const DEFAULTS = { groups: ALL_GROUPS, length: 'any', endings: true, gentle: true, silly: true, voice: '', rate: 0.8 };

  function load() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* storage blocked or damaged: use defaults */ }
    const s = Object.assign({}, DEFAULTS, saved);
    s.groups = Array.isArray(s.groups) ? s.groups.filter((g) => ALL_GROUPS.includes(g)) : DEFAULTS.groups;
    if (!SWT.LENGTHS[s.length]) s.length = DEFAULTS.length;
    if (!(s.rate >= 0.4 && s.rate <= 1.2)) s.rate = DEFAULTS.rate;
    return s;
  }
  const settings = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch (e) { /* not saved, still works */ } };

  // --------------------------------------------------------------- sentences

  let engine = null;
  let words = [];
  let history = [];
  let at = -1;

  function rebuild() {
    words = [...new Set(SWT.WORD_LISTS.flatMap((l) => l.groups.filter((g) => settings.groups.includes(l.id + ':' + g.id)).flatMap((g) => g.words)))];
    engine = SWT.createEngine(words, { endings: settings.endings, gentle: settings.gentle, silly: settings.silly });
    history = [];
    at = -1;
    updateStatus();
    next();
  }

  function next() {
    stopSpeaking();
    if (at < history.length - 1) at++;
    else {
      const s = engine.next({ length: settings.length });
      if (s) { history.push(s); at = history.length - 1; }
    }
    show();
  }
  function back() {
    if (at <= 0) return;
    stopSpeaking();
    at--;
    show();
  }

  /* The report link opens a new GitHub issue with the sentence filled in.
     Nothing is sent unless the person submits it there. */
  const REPORT_URL = $('report').href;
  function updateReport(s) {
    if (!s) { $('report').href = REPORT_URL; return; }
    const body = `Sentence: ${s.text}\nTemplate: \`${s.template}\`\nSilly sentences: ${settings.silly ? 'on' : 'off'}\n\nWhat is wrong?\n\n`;
    $('report').href = REPORT_URL + '?' + new URLSearchParams({ title: 'Problem sentence: ' + s.text, body });
  }

  function show() {
    const s = history[at];
    updateReport(s);
    const box = $('sentence');
    box.textContent = '';
    $('caption').textContent = '';
    box.classList.toggle('message', !s);
    box.classList.toggle('long', !!s && s.text.length > 34);
    $('back').disabled = at <= 0;
    $('next').disabled = !s;
    $('speak').disabled = !s || !canSpeak;
    if (!s) {
      box.textContent = words.length ? 'These words cannot make a sentence yet. Add another grade.' : 'Choose a grade to begin.';
      return;
    }
    s.tokens.forEach((t, i) => {
      const b = el('button', { type: 'button', className: 'word', textContent: t.text });
      b.addEventListener('click', () => tapWord(t, i));
      if (i) box.append(' ');
      // Keeps punctuation on the same line as its word.
      box.append(el('span', { className: 'chunk' }, t.before, b, t.after));
    });
    // Long words can wrap to a third line; the smaller size keeps the buttons in view.
    if (box.clientHeight > 2.5 * parseFloat(getComputedStyle(box).lineHeight)) box.classList.add('long');
    const strip = $('strip');
    strip.classList.remove('fresh');
    void strip.offsetWidth; // restart the slide-in
    strip.classList.add('fresh');
    drawGuides();
  }

  /* Paint handwriting guides under each line of text. */
  function drawGuides() {
    const box = $('sentence');
    if (!history[at]) { box.style.backgroundPosition = ''; return; }
    const lineHeight = parseFloat(getComputedStyle(box).lineHeight);
    const lines = Math.max(1, Math.round(box.clientHeight / lineHeight));
    const images = [], positions = [], sizes = [];
    const RULES = [
      ['linear-gradient(var(--rule-red), var(--rule-red))', '--base'],
      ['repeating-linear-gradient(90deg, var(--rule-blue) 0 14px, transparent 14px 24px)', '--mid'],
      ['linear-gradient(var(--rule-blue), var(--rule-blue))', '--top'],
    ];
    for (let i = 0; i < lines; i++) {
      for (const [image, y] of RULES) {
        images.push(image);
        positions.push(`0 calc(var(${y}) + ${i} * var(--line))`);
        sizes.push('100% 2px');
      }
    }
    box.style.backgroundImage = images.join(',');
    box.style.backgroundPosition = positions.join(',');
    box.style.backgroundSize = sizes.join(',');
  }

  function measureFont() {
    const c = document.createElement('canvas').getContext('2d');
    c.font = '200px Andika, "Segoe UI", sans-serif';
    const m = c.measureText('x'), cap = c.measureText('H');
    if (!m.fontBoundingBoxAscent) return;
    const set = (name, px) => document.documentElement.style.setProperty(name, (px / 200).toFixed(4));
    set('--ascent', m.fontBoundingBoxAscent);
    set('--descent', m.fontBoundingBoxDescent);
    set('--x-height', m.actualBoundingBoxAscent);
    set('--cap-height', cap.actualBoundingBoxAscent);
  }

  // -------------------------------------------------------------- read aloud

  const synth = window.speechSynthesis;
  const canSpeak = !!synth && 'SpeechSynthesisUtterance' in window;
  let voices = [];
  let current = null; // the utterance being spoken; older ones are ignored
  let reading = false; // true while the whole sentence is being read

  function loadVoices() {
    const english = synth.getVoices().filter((v) => /^en([-_]|$)/i.test(v.lang));
    // Voices on this device keep everything in the browser; online ones do not.
    const local = english.filter((v) => v.localService);
    voices = (local.length ? local : english).sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
    const select = $('voice');
    select.textContent = '';
    if (!voices.length) select.append(el('option', { value: '', textContent: 'Default voice' }));
    voices.forEach((v) => select.append(el('option', { value: v.voiceURI, textContent: v.name.replace(/^Microsoft /, '').replace(/ - English.*$/, '') + ' (' + v.lang.replace('_', '-') + ')' })));
    if (voices.some((v) => v.voiceURI === settings.voice)) select.value = settings.voice;
  }
  const rank = (v) => (/US/i.test(v.lang) ? 0 : 1) - (v.default ? 0.5 : 0);

  function clearSpoken() { document.querySelectorAll('.word.spoken').forEach((n) => n.classList.remove('spoken')); }
  function setSpeaking(on) { reading = on; $('speak-label').textContent = on ? 'Stop' : 'Read aloud'; }
  function stopSpeaking() {
    current = null;
    if (canSpeak) synth.cancel();
    clearSpoken();
    setSpeaking(false);
  }

  function say(text, { onWord, onEnd } = {}) {
    stopSpeaking();
    const u = new SpeechSynthesisUtterance(text);
    const voice = voices.find((v) => v.voiceURI === settings.voice) || voices[0];
    if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-US';
    u.rate = settings.rate;
    current = u;
    u.onboundary = (e) => { if (current === u && onWord && e.name !== 'sentence') onWord(e.charIndex); };
    const finish = () => { if (current === u) { current = null; clearSpoken(); setSpeaking(false); if (onEnd) onEnd(); } };
    u.onend = finish;
    u.onerror = (e) => {
      const failed = current === u && !/interrupted|canceled/.test(e.error);
      finish();
      if (failed) $('caption').textContent = 'The computer voice did not work. Try another reader in Words and settings.';
    };
    synth.speak(u);
  }

  function readSentence() {
    if (reading) return stopSpeaking(); // the button says Stop
    const s = history[at];
    if (!s || !canSpeak) return;
    const buttons = [...document.querySelectorAll('.sentence .word')];
    let pos = 0;
    // What the voice is given can differ from the screen (see SAY_AS in lexicon.js).
    const spoken = s.tokens.map((t) => t.before + SWT.sayAs(t.text) + t.after);
    const starts = s.tokens.map((t, i) => { const p = pos + t.before.length; pos += spoken[i].length + 1; return p; });
    say(spoken.join(' '), {
      onWord(charIndex) {
        let i = starts.length - 1;
        while (i > 0 && starts[i] > charIndex) i--;
        clearSpoken();
        buttons[i].classList.add('spoken');
      },
    });
    setSpeaking(true);
  }

  function tapWord(t, i) {
    const types = t.type ? [t.type] : SWT.typesOf(t.word);
    $('caption').textContent = t.word + (types.length ? ': ' + types.slice(0, 3).join(' or ') : '') + (t.helper ? ' (helper word, not in the chosen grades)' : '');
    if (!canSpeak) return;
    say(SWT.sayAs(t.word));
    document.querySelectorAll('.sentence .word')[i].classList.add('spoken');
  }

  // ---------------------------------------------------------- settings panel

  function buildLists() {
    for (const list of SWT.WORD_LISTS) {
      const total = new Set(list.groups.flatMap((g) => g.words)).size;
      const master = el('input', { type: 'checkbox' });
      const boxes = list.groups.map((g) => {
        const input = el('input', { type: 'checkbox', value: list.id + ':' + g.id });
        input.addEventListener('change', () => { sync(); readGroups(); });
        return input;
      });
      const sync = () => {
        const on = boxes.filter((b) => b.checked).length;
        master.checked = on === boxes.length;
        master.indeterminate = on > 0 && on < boxes.length;
      };
      master.addEventListener('change', () => { boxes.forEach((b) => (b.checked = master.checked)); sync(); readGroups(); });
      boxes.forEach((b) => (b.checked = settings.groups.includes(b.value)));
      sync();
      const groups = el('div', { className: 'groups' }, ...boxes.map((b, i) => el('label', {}, b, el('span', { textContent: list.groups[i].name }))));
      groups.hidden = boxes.length === 1; // the list's own checkbox is enough
      groups.setAttribute('role', 'group');
      groups.setAttribute('aria-label', list.name + ' sections');
      $('lists').append(el('div', { className: 'list' }, el('label', { className: 'list-name' }, master, el('span', {}, list.name + ' ', el('small', { textContent: total.toLocaleString('en-US') + ' words' }))), groups));
    }
  }
  function readGroups() {
    settings.groups = [...document.querySelectorAll('.groups input:checked')].map((b) => b.value);
    changed();
  }
  function changed() { save(); rebuild(); }

  function updateStatus() {
    const n = engine.templateCount(settings.length);
    const wordCount = words.length.toLocaleString('en-US') + (words.length === 1 ? ' word' : ' words');
    let text;
    if (!words.length) text = 'No grades chosen yet.';
    else {
      text = `${wordCount}, ${n.toLocaleString('en-US')} sentence patterns.`;
      if (engine.borrowed) text += ' These grades have few joining words like “the” and “is”, so some are added to make sentences.';
      if (!n) text += ' No patterns of this length fit these words, so other lengths are used.';
    }
    $('status').textContent = text;
    $('silly-note').textContent = settings.silly
      ? 'Silly sentences are on. Laughing at “The cold sun is green” is part of the fun, and your child has to read each word instead of guessing it.'
      : 'Silly sentences are off, so most sentences make sense. Turn them on for something to laugh about together.';

    const upset = SWT.upsettingIn(words).length;
    $('gentle-note').textContent = !settings.gentle ? 'The upsetting words filter is off, so words like “gun” and “war” may appear.'
      : upset ? `The upsetting words filter is on: ${upset} ${upset === 1 ? 'word is' : 'words are'} left out of these grades.`
      : 'The upsetting words filter is on. These grades have no upsetting words.';

    const grades = SWT.WORD_LISTS.flatMap((l) => l.groups.map((g) => ({ name: g.name, on: settings.groups.includes(l.id + ':' + g.id) })));
    const on = grades.filter((g) => g.on).map((g) => g.name.replace(/ /g, '\u00a0')); // keeps "Grade 2" on one line
    $('list-summary').textContent = !on.length ? 'No grade levels chosen.'
      : on.length === grades.length ? `Grade levels: all, from ${on[0]} to ${on[on.length - 1]} (${wordCount}).`
      : `Grade levels: ${on.join(', ')} (${wordCount}).`;
    if ($('word-details').open) fillWordTable();
  }

  function fillWordTable() {
    const body = $('word-table');
    body.textContent = '';
    const rows = [...words].sort((a, b) => a.localeCompare(b));
    body.append(...rows.map((w) => el('tr', {}, el('td', { textContent: w }), el('td', { textContent: SWT.typesOf(w).join(', ') }))));
  }

  const showRate = () => { $('rate-label').textContent = settings.rate <= 0.6 ? 'Slow' : settings.rate < 1 ? 'Easy pace' : 'Normal'; };

  // ------------------------------------------------------------------- start

  buildLists();
  document.querySelector(`input[name=length][value=${settings.length}]`).checked = true;
  $('endings').checked = settings.endings;
  $('gentle').checked = settings.gentle;
  const allUpsetting = SWT.upsettingIn(SWT.WORD_LISTS.flatMap((l) => l.groups.flatMap((g) => g.words))).sort((a, b) => a.localeCompare(b));
  $('gentle-words').textContent = `Skips these ${allUpsetting.length} words: ${allUpsetting.join(', ')}.`;
  $('silly').checked = settings.silly;
  $('rate').value = settings.rate;
  showRate();
  if (canSpeak) {
    loadVoices();
    if (synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices);
  } else {
    $('voice').disabled = true;
    $('voice').append(el('option', { textContent: 'Not available in this browser' }));
  }

  $('next').addEventListener('click', next);
  $('back').addEventListener('click', back);
  $('speak').addEventListener('click', readSentence);
  const openSettings = () => { stopSpeaking(); $('settings').showModal(); };
  $('open-settings').addEventListener('click', openSettings);
  const openSettingsAt = (input) => { openSettings(); input.scrollIntoView({ block: 'center' }); input.focus(); };
  $('silly-change').addEventListener('click', () => openSettingsAt($('silly')));
  $('gentle-change').addEventListener('click', () => openSettingsAt($('gentle')));
  $('grades-change').addEventListener('click', () => openSettingsAt(document.querySelector('.groups input')));
  $('close-settings').addEventListener('click', () => $('settings').close());
  $('settings').addEventListener('click', (e) => { if (e.target === $('settings')) $('settings').close(); });
  $('length').addEventListener('change', (e) => { settings.length = e.target.value; changed(); });
  $('endings').addEventListener('change', (e) => { settings.endings = e.target.checked; changed(); });
  $('gentle').addEventListener('change', (e) => { settings.gentle = e.target.checked; changed(); });
  $('silly').addEventListener('change', (e) => { settings.silly = e.target.checked; changed(); });
  $('voice').addEventListener('change', (e) => { settings.voice = e.target.value; save(); say('The cat can run.'); });
  $('rate').addEventListener('input', (e) => { settings.rate = +e.target.value; showRate(); save(); });
  $('word-details').addEventListener('toggle', () => { if ($('word-details').open) fillWordTable(); });

  document.addEventListener('keydown', (e) => {
    if ($('settings').open || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === ' ' && e.target.closest('button')) return; // Space presses the focused button
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); if (!$('next').disabled) next(); }
    else if (e.key === 'ArrowLeft') back();
    else if (e.key === 'r' || e.key === 'R') readSentence();
  });

  measureFont();
  rebuild();
  if (document.fonts) document.fonts.load('400 40px Andika').then(() => { measureFont(); drawGuides(); }, () => {});
  window.addEventListener('resize', drawGuides);
  window.addEventListener('pagehide', stopSpeaking);
})();
