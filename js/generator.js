/*
 * Sentence generator.
 *
 *   const engine = SWT.createEngine(words, { endings: true, gentle: true, silly: true });
 *   const s = engine.next({ length: 'any' });
 *   s.text    -> "The little dog runs."
 *   s.tokens  -> [{ text, word, type, helper, before, after }, ...]
 *
 * The template language is documented at the top of data/templates.js.
 */
(function (root) {
  const SWT = (root.SWT = root.SWT || {});

  // ------------------------------------------------------------------- words

  /* words.md has one word per line: word, grade, type; type (tabs between). */
  const listedTypes = new Map();
  const grades = new Map();
  for (const line of SWT.WORDS_TEXT.split('\n').filter((s) => s.trim())) {
    const [word, grade, types] = line.split('\t').map((s) => s.trim());
    if (!grades.has(grade)) grades.set(grade, []);
    grades.get(grade).push(word);
    listedTypes.set(word.toLowerCase(), types.toLowerCase().split(/\s*;\s*/));
  }
  // Pre-K, Kindergarten, 1, 2, 3, 3–4, 4, 4–5 ...
  const gradeOrder = (g) => (/^pre/i.test(g) ? -2 : /^k/i.test(g) ? -1 : (g.match(/\d+/g) || [99]).reduce((sum, n, i, all) => sum + n / all.length, 0));
  SWT.WORD_LISTS = [{
    id: 'common', name: 'Common Words',
    groups: [...grades].sort(([a], [b]) => gradeOrder(a) - gradeOrder(b)).map(([name, words]) => ({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, words })),
  }];

  // ---------------------------------------------------------------- spelling

  const O_TAKES_ES = /^(go|do|hero|echo|potato|tomato)$/; // but videos, photos, radios
  const addS = (w) => (/(s|x|z|ch|sh)$/.test(w) || O_TAKES_ES.test(w) ? w + 'es' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's');
  const addEd = (w, dbl) => (dbl ? w + w.slice(-1) + 'ed' : /e$/.test(w) ? w + 'd' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ied' : w + 'ed');
  const addIng = (w, dbl) => (dbl ? w + w.slice(-1) + 'ing' : /[^eo]e$/.test(w) ? w.slice(0, -1) + 'ing' : w + 'ing');

  // ----------------------------------------------------------------- lexicon

  function parseEntries(raw) {
    return raw
      .split(/[;\n]/)
      .map((s) => s.trim())
      .filter((s) => s && !s.startsWith('#'))
      .map((s) => {
        const i = s.lastIndexOf(':');
        return { head: s.slice(0, i).trim(), tags: s.slice(i + 1).trim().split(/\s+/) };
      });
  }

  /* An entry is { type, lemma, tags:Set, forms:{name:text}, regular:Set of
   * form names that are the base word plus a plain -s / -ed / -ing ending }. */
  function buildLexicon() {
    const R = SWT.RAW;
    const byKey = new Map();
    const add = (type, lemma, tags, forms, regular) => {
      const key = type + '|' + JSON.stringify(forms);
      let e = byKey.get(key);
      if (!e) byKey.set(key, (e = { type, lemma, tags: new Set(), forms, regular: new Set(regular) }));
      tags.forEach((t) => e.tags.add(t));
    };

    for (const { head, tags } of parseEntries(R.NOUNS)) {
      const [sg, pl] = head.split('/');
      const forms = {};
      if (sg !== '-') forms.noun = sg;
      if (pl !== '-') forms.nouns = pl || addS(sg);
      add('noun', sg === '-' ? pl : sg, tags, forms, pl ? (sg !== '-' && pl === addS(sg) ? ['nouns'] : []) : ['nouns']);
    }
    for (const { head, tags } of parseEntries(R.MASS_NOUNS)) add('noun', head, tags, { mass: head }, []);
    for (const { head, tags } of parseEntries(R.NAMES)) add('noun', head, tags, { name: head }, []);
    for (const { head, tags } of parseEntries(R.VERBS)) {
      let [base, past, pp] = head.split('/');
      const dbl = base.endsWith('!');
      if (dbl) base = base.slice(0, -1);
      const special = R.VERB_SPECIALS[base];
      const forms = {
        verb: base,
        verbs: special ? special[0] : addS(base),
        verbing: special ? special[1] : addIng(base, dbl),
        verbed: past || addEd(base, dbl),
        verben: pp || past || addEd(base, dbl),
      };
      if (past === '-') delete forms.verbed;
      if (past === '-' || pp === '-') delete forms.verben;
      const regular = ['verbing'];
      if (base !== 'have' && base !== 'do') regular.push('verbs');
      if (!past) regular.push('verbed', 'verben');
      add('verb', base, tags, forms, regular);
    }
    for (const { head, tags } of parseEntries(R.ADJECTIVES)) add('adjective', head, tags, { adj: head }, []);

    const slots = { det: 'det', poss: 'poss', number: 'num', pronoun: 'pron', modal: 'modal', preposition: 'prep', adverb: 'adv' };
    const typeNames = {
      det: 'determiner', poss: 'determiner', article: 'article', helper: 'helping verb', modal: 'helping verb',
      question: 'question word', any: 'pronoun',
    };
    for (const { head, tags } of parseEntries(R.OTHER.replace(/^(\s*)(\w+) (\w+): (.*)$/gm, (m, sp, type, tag, words) => `${sp}${words}: ${type} ${tag}`))) {
      const [kind, tag] = tags;
      for (const w of head.split(/\s*,\s*/)) add(typeNames[kind] || kind, w, [kind + ':' + tag], { [slots[kind] || kind]: w }, []);
    }
    return [...byKey.values()];
  }

  const lexicon = buildLexicon();
  const lc = (s) => s.toLowerCase();

  // word -> Set of types, and "regular ending" form -> base words
  const typeIndex = new Map();
  const endingIndex = new Map();
  const push = (map, k, v) => (map.has(k) ? map.get(k).add(v) : map.set(k, new Set([v])));
  const ARTICLES = new Set(['the', 'a', 'an']);
  const TYPE_ORDER = ['article', 'pronoun', 'helping verb', 'contraction', 'number', 'noun', 'verb', 'adjective', 'adverb', 'determiner', 'preposition', 'conjunction', 'question word', 'interjection'];
  for (const e of lexicon) {
    for (const [name, form] of Object.entries(e.forms)) {
      if (!(e.type === 'determiner' && ARTICLES.has(form))) push(typeIndex, lc(form), e.type);
      if (e.regular.has(name)) push(endingIndex, lc(form), lc(e.lemma));
    }
  }

  /** The types the sentence builder knows for a word, most typical first. */
  SWT.lexiconTypes = (word) => [...(typeIndex.get(lc(word)) || [])].sort((a, b) => TYPE_ORDER.indexOf(a) - TYPE_ORDER.indexOf(b));

  /** The type(s) to show for a word: those in words.md, or else the lexicon's. */
  SWT.typesOf = (word) => listedTypes.get(lc(word)) || SWT.lexiconTypes(word);

  const upsetting = new Set(lexicon.filter((e) => SWT.SCARY.includes(e.lemma)).flatMap((e) => Object.values(e.forms).map(lc)));
  /** The words that "Leave out upsetting words" removes, from the ones given. */
  SWT.upsettingIn = (words) => words.filter((w) => upsetting.has(lc(w)));

  /** How the voice should be given a word: "read" is sent as "reed". */
  SWT.sayAs = (word) => SWT.SAY_AS[lc(word)] || word;

  // --------------------------------------------------------------- templates

  // slot name in a template -> [form name, default tag]
  const SLOT_DEFAULTS = {
    det: 'det:one', dets: 'det:many', detm: 'det:mass', poss: 'poss:any', num: 'number:many',
    detp: 'det:person', detsp: 'det:people',
    pron: 'pronoun:plural', pronbe: 'pronoun:be', prons: 'pronoun:single', pronany: 'pronoun:all', obj: 'pronoun:object', self: 'pronoun:self', somebody: 'pronoun:any_one',
    prep: 'preposition:', adv: 'adverb:', modal: 'modal:yes',
  };
  const SLOT_FORM = { dets: 'det', detm: 'det', detp: 'det', detsp: 'det', pronbe: 'pron', prons: 'pron', pronany: 'pron', obj: 'pron', self: 'pron', somebody: 'pron' };
  const OPEN_SLOTS = new Set(['noun', 'nouns', 'mass', 'name', 'verb', 'verbs', 'verbed', 'verbing', 'verben', 'adj']);

  function parseTemplate(line) {
    const parts = line.match(/\{[^}]+\}|[A-Za-z']+|[^\sA-Za-z'{}]+/g) || [];
    const tokens = [];
    let opening = ''; // an opening quote mark waiting for its word
    const addToken = (tok) => { tokens.push(Object.assign(tok, { before: opening, after: '' })); opening = ''; };
    let at = 0;
    for (const p of parts) {
      at = line.indexOf(p, at) + p.length;
      if (p[0] === '{') {
        const m = /^\{(\w+)(?::([\w|]+))?\}$/.exec(p);
        if (!m) throw new Error('Bad slot ' + p + ' in template: ' + line);
        const [, name, tagText] = m;
        const open = OPEN_SLOTS.has(name);
        if (!open && !SLOT_DEFAULTS[name]) throw new Error('Unknown slot ' + p + ' in template: ' + line);
        let tags = tagText ? tagText.split('|') : [];
        if (!open) {
          const d = SLOT_DEFAULTS[name];
          tags = tags.length ? tags.map((t) => d.slice(0, d.indexOf(':') + 1) + t) : [d];
        }
        addToken({ slot: name, form: open ? name : SLOT_FORM[name] || name, tags });
      } else if (/^[A-Za-z']/.test(p)) addToken({ literal: p });
      else if (p === '"' && /\S/.test(line[at] || ' ')) opening = p;
      else tokens[tokens.length - 1].after += p;
    }
    return { source: line, tokens, words: tokens.length };
  }

  let parsed = null;
  SWT.templates = () =>
    parsed || (parsed = SWT.TEMPLATE_TEXT.split('\n').map((s) => s.trim()).filter((s) => s && !s.startsWith('#')).map(parseTemplate));

  /** A template as a sequence of word types: "determiner noun verb". */
  SWT.typePattern = (t) =>
    t.tokens
      .map((k) => (k.slot ? { det: 'determiner', poss: 'determiner', num: 'number', pron: 'pronoun', modal: 'helping verb', prep: 'preposition', adv: 'adverb', adj: 'adjective' }[k.form] || (/^verb/.test(k.form) ? 'verb' : 'noun') : (SWT.lexiconTypes(k.literal)[0] || '').replace('article', 'determiner')))
      .join(' ');

  const poolCache = new Map();
  const fits = (e, tok) => !tok.tags.length || tok.tags.some((t) => e.tags.has(t));

  // Silly sentences: which extra words a slot may use (see SILLY in lexicon.js).
  const tagSet = (s) => new Set(s.split(' '));
  const silly = Object.fromEntries(Object.entries(SWT.SILLY).map(([k, v]) => [k, { slots: tagSet(v.slots), fill: tagSet(v.fill) }]));
  function sillyRule(tok) {
    const kinds = { noun: ['noun'], nouns: ['noun'], mass: ['mass'], name: ['name'], adj: ['adj'] }[tok.form] || (/^verb/.test(tok.form) ? ['verb', 'verb_object'] : []);
    const kind = kinds.find((k) => tok.tags.some((t) => silly[k].slots.has(t)));
    return kind && silly[kind];
  }

  /** Every lexicon entry that could fill a slot, ignoring which words are chosen. */
  function slotEntries(tok, allowSilly) {
    const key = tok.form + ':' + tok.tags.join('|') + (allowSilly ? '!' : '');
    if (!poolCache.has(key)) {
      const rule = allowSilly && sillyRule(tok);
      poolCache.set(key, lexicon.filter((e) => e.forms[tok.form] && (fits(e, tok) || (rule && !SWT.NEVER_SILLY.includes(lc(e.lemma)) && [...e.tags].some((t) => rule.fill.has(t))))));
    }
    return poolCache.get(key);
  }
  SWT.slotEntries = slotEntries;

  // Words that silly sentences keep away from people (see NOT_WITH_PEOPLE).
  const peopleTags = tagSet(SWT.NOT_WITH_PEOPLE.people);
  const peopleWords = new Set(), touchyWords = tagSet(SWT.NOT_WITH_PEOPLE.words), touchyVerbs = tagSet(SWT.NOT_WITH_PEOPLE.verbs), touchyBefore = tagSet(SWT.NOT_WITH_PEOPLE.before);
  for (const e of lexicon) {
    const words = Object.values(e.forms).map(lc);
    if (e.type === 'noun' && [...e.tags].some((t) => peopleTags.has(t))) words.forEach((w) => peopleWords.add(w));
    if (e.type === 'verb' && touchyVerbs.has(lc(e.lemma))) words.forEach((w) => touchyWords.add(w));
  }
  const PEOPLE_PRONOUNS = /^(i|you|he|she|we|they|me|him|her|us|them|(every|some|any|no)(one|body))$/;

  /* words: [{ w, swapped }], where swapped marks a word silly mode let in. */
  function unkind(words) {
    const isPlace = (x, i) => x.swapped && peopleWords.has(lc(x.w)) && words.slice(Math.max(0, i - 3), i).some((y) => touchyBefore.has(lc(y.w)));
    if (words.some(isPlace)) return true;
    const touchy = words.filter((x) => touchyWords.has(lc(x.w)));
    if (!touchy.length) return false;
    const people = words.filter((x) => peopleWords.has(lc(x.w)));
    if (people.length && [...touchy, ...people].some((x) => x.swapped)) return true;
    return touchy.some((x) => x.swapped) && words.some((x) => PEOPLE_PRONOUNS.test(lc(x.w)));
  }

  // ------------------------------------------------------------------ engine

  const LENGTHS = { any: [0, 99], short: [0, 4], medium: [5, 6], long: [7, 99] };
  SWT.LENGTHS = LENGTHS;
  const MIN_TEMPLATES = 25; // below this we borrow HELPER_WORDS
  const startsWithVowelSound = (w) => (SWT.TAKES_AN.test(w) ? true : SWT.TAKES_A.test(w) ? false : /^[aeiou]/i.test(w));
  const SELF = { i: /^(me|us|myself)$/, we: /^(me|us)$/, you: /^you$/ };

  SWT.createEngine = function (words, options) {
    const opts = Object.assign({ endings: true, gentle: true, silly: false, random: Math.random }, options);
    const own = new Set(words.map(lc));
    if (opts.gentle) SWT.upsettingIn(words).forEach((w) => own.delete(lc(w)));

    const compile = (pool) => {
      // A form is usable if it is on a chosen list, or (with endings on) it is
      // a chosen word plus a plain -s, -ed or -ing.
      const usable = (form, entry, name) => {
        const f = lc(form);
        if (pool.has(f)) return true;
        if (!opts.endings) return false;
        if (entry) return entry.regular.has(name) && pool.has(lc(entry.lemma));
        const bases = endingIndex.get(f);
        return !!bases && [...bases].some((b) => pool.has(b));
      };
      const cache = new Map();
      const out = [];
      for (const t of SWT.templates()) {
        const choices = [];
        const ok = t.tokens.every((tok, i) => {
          if (tok.literal) {
            choices[i] = null;
            return /^an?$/i.test(tok.literal) ? pool.has('a') || pool.has('an') : usable(tok.literal);
          }
          const key = tok.form + ':' + tok.tags.join('|');
          if (!cache.has(key)) cache.set(key, slotEntries(tok, opts.silly).filter((e) => usable(e.forms[tok.form], e, tok.form)));
          choices[i] = cache.get(key);
          return choices[i].length > 0;
        });
        if (ok) out.push({ t, choices });
      }
      return { out, pool, usable };
    };

    let compiled = compile(own);
    let borrowed = false;
    if (compiled.out.length < MIN_TEMPLATES && own.size) {
      borrowed = true;
      compiled = compile(new Set([...own, ...SWT.HELPER_WORDS.map(lc)]));
    }
    const { pool } = compiled;
    const isOwn = (w) => {
      const f = lc(w);
      return own.has(f) || [...(endingIndex.get(f) || [])].some((b) => own.has(b));
    };

    // With borrowed words around, keep only templates that can show a chosen word.
    const active = !borrowed ? compiled.out : compiled.out.filter(({ t, choices }) => t.tokens.some((k, i) => (k.literal ? isOwn(k.literal) : choices[i].some((e) => isOwn(e.forms[k.form])))));

    const seen = new Map(); // word -> times shown, so new words come up first
    const count = (w) => seen.get(lc(w)) || 0;
    const recentText = [];
    const recentTemplates = [];

    function pick(items, weight) {
      const ws = items.map(weight);
      let r = opts.random() * ws.reduce((a, b) => a + b, 0);
      for (let i = 0; i < items.length; i++) if ((r -= ws[i]) <= 0) return items[i];
      return items[items.length - 1];
    }

    /** Fill one compiled template; returns null if this attempt cannot work. */
    function fill({ t, choices }) {
      const n = t.tokens.length;
      const chosen = new Array(n);
      const used = new Set(t.tokens.filter((x) => x.literal).map((x) => lc(x.literal)));
      const subject = [];
      t.tokens.forEach((tok) => tok.literal && SELF[lc(tok.literal)] && subject.push(lc(tok.literal)));

      for (let i = 0; i < n; i++) {
        const tok = t.tokens[i];
        if (tok.literal || tok.form === 'det') continue;
        const options = choices[i].filter((e) => {
          const w = lc(e.forms[tok.form]);
          if (used.has(w) || used.has(lc(e.lemma))) return false;
          if (tok.slot === 'obj' && subject.some((s) => SELF[s] && SELF[s].test(w))) return false;
          return true;
        });
        if (!options.length) return null;
        const e = pick(options, (x) => 1 / Math.pow(1 + count(x.forms[tok.form]), 1.5));
        const w = e.forms[tok.form];
        chosen[i] = { w, type: e.type, swapped: opts.silly && !fits(e, tok) };
        used.add(lc(w)).add(lc(e.lemma));
        if (tok.form === 'pron' && tok.slot !== 'obj') subject.push(lc(w));
      }
      // Articles depend on the word after them, so they are settled last.
      for (let i = n - 1; i >= 0; i--) {
        const tok = t.tokens[i];
        const next = i + 1 < n ? (t.tokens[i + 1].literal || (chosen[i + 1] && chosen[i + 1].w)) : '';
        const right = next && startsWithVowelSound(next) ? 'an' : 'a';
        if (tok.literal) {
          let w = tok.literal;
          if (/^an?$/i.test(w)) {
            if (!pool.has(right)) return null;
            w = right;
          }
          chosen[i] = { w, type: null };
        } else if (tok.form === 'det') {
          const options = choices[i].filter((e) => {
            const w = lc(e.forms.det);
            return w === 'a' || w === 'an' ? w === right : w === 'the' || !used.has(w);
          });
          if (!options.length) return null;
          const e = pick(options, (x) => (x.lemma === 'the' ? 4 : /^an?$/.test(x.lemma) ? 3 : 1));
          used.add(lc(e.forms.det));
          chosen[i] = { w: e.forms.det, type: ARTICLES.has(e.forms.det) ? 'article' : 'determiner' };
        }
      }

      if (opts.silly && unkind(chosen)) return null;

      const tokens = chosen.map((c, i) => {
        const text = i === 0 ? c.w[0].toUpperCase() + c.w.slice(1) : startsSentence(t.tokens[i - 1]) ? c.w[0].toUpperCase() + c.w.slice(1) : c.w;
        return { text, word: c.w, type: c.type, helper: !isOwn(c.w), before: t.tokens[i].before, after: t.tokens[i].after };
      });
      if (borrowed && tokens.every((x) => x.helper)) return null;
      return { tokens, text: tokens.map((x) => x.before + x.text + x.after).join(' '), template: t.source };
    }
    const startsSentence = (tok) => /[.!?]$/.test(tok.after);


    /** Higher is better: prefers sentences with words not seen lately. */
    const freshness = (s) => s.tokens.reduce((a, x) => a + (x.helper ? 0 : 1 / (1 + count(x.word))), 0) / s.tokens.length;

    const inRange = (length) => {
      const [lo, hi] = LENGTHS[length] || LENGTHS.any;
      return active.filter((x) => x.t.words >= lo && x.t.words <= hi);
    };

    return {
      borrowed,
      templateCount: (length) => inRange(length || 'any').length,
      /** Word forms that can show up; used by the tests. */
      active,
      /** How many different sentences a template from `active` can make, counting up to `enough`. */
      variety(compiledTemplate, enough = 10) {
        const found = new Set();
        for (let tries = 0; tries < enough * 60 && found.size < enough; tries++) {
          const s = fill(compiledTemplate);
          if (s) found.add(s.text);
        }
        return found.size;
      },
      next({ length = 'any' } = {}) {
        // "any" picks a length first, so the many long patterns do not crowd out short ones
        const r = opts.random();
        let usable = inRange(length === 'any' ? (r < 0.4 ? 'short' : r < 0.75 ? 'medium' : 'long') : length);
        if (length === 'all' || (length === 'any' && usable.length < 10)) usable = active;
        if (!usable.length) usable = active;
        if (!usable.length) return null;
        let best = null;
        for (let tries = 0, found = 0; tries < 300 && found < 3 && !(best && tries > 60); tries++) {
          const c = usable[Math.floor(opts.random() * usable.length)];
          if (tries < 30 && recentTemplates.includes(c.t)) continue;
          const s = fill(c);
          if (!s || (tries < 50 && recentText.includes(s.text))) continue;
          found++;
          s.score = freshness(s);
          s.source = c.t;
          if (!best || s.score > best.score) best = s;
        }
        // This length cannot work with these words, so use any length.
        if (!best) return usable === active ? null : this.next({ length: 'all' });
        best.tokens.forEach((x) => seen.set(lc(x.word), count(x.word) + 1));
        recentText.push(best.text);
        if (recentText.length > 200) recentText.shift();
        recentTemplates.push(best.source);
        if (recentTemplates.length > Math.min(60, usable.length / 2)) recentTemplates.shift();
        return best;
      },
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
