/* Run with:  node tests/run.js      (no packages needed, takes a few seconds) */
const fs = require('fs');
const path = require('path');
const assert = require('assert');
for (const f of ['data/words', 'data/lexicon', 'data/templates', 'generator']) require(path.join(__dirname, '..', 'js', f + '.js'));
const SWT = globalThis.SWT;

let seed = 42; // fixed, so a failure can be repeated
const random = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const groupsOf = (l) => l.groups.map((g) => ({ name: l.id + ':' + g.id, words: g.words }));
const all = [...new Set(SWT.WORD_LISTS.flatMap((l) => l.groups.flatMap((g) => g.words)))];
const lower = (s) => s.toLowerCase();
let failed = 0;
const test = (name, fn) => { try { console.log('ok    ' + name + (fn() || '')); } catch (e) { failed++; console.log('FAIL  ' + name + '\n      ' + e.message); } };

test('the page has the same words as words.md', () => {
  const read = (s) => s.split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
  const master = read(fs.readFileSync(path.join(__dirname, '..', 'words.md'), 'utf8'));
  assert.deepStrictEqual(read(SWT.WORDS_TEXT), master, 'run: node tools/update-words.js');
  assert.strictEqual(new Set(all.map(lower)).size, master.length, 'a word is listed twice');
  return ` (${master.length} words, ${SWT.WORD_LISTS[0].groups.map((g) => g.name + ': ' + g.words.length).join(', ')})`;
});

test('every word has a type and is in the lexicon', () => {
  const none = all.filter((w) => !SWT.typesOf(w).length || !SWT.lexiconTypes(w).length);
  assert.strictEqual(none.length, 0, 'missing: ' + none.join(', '));
});

test('templates parse, are unique, and can all be used', () => {
  const t = SWT.templates();
  assert.ok(t.length >= 1000, 'only ' + t.length);
  const seen = new Set(), dup = t.filter((x) => seen.size === seen.add(lower(x.source)).size);
  assert.strictEqual(dup.length, 0, 'repeated: ' + dup.map((x) => x.source).join(' | '));
  const active = new Set(SWT.createEngine(all, { gentle: false }).active.map((x) => x.t));
  const dead = t.filter((x) => !active.has(x));
  assert.strictEqual(dead.length, 0, 'never usable: ' + dead.map((x) => x.source).join(' | '));
  return ` (${t.length} templates)`;
});

test('no fixed sentences, and over 1000 different word-type sequences', () => {
  const fixed = SWT.templates().filter((t) => !t.tokens.some((k) => k.slot));
  assert.strictEqual(fixed.length, 0, 'nothing to fill in: ' + fixed.map((t) => t.source).join(' | '));
  const sequences = new Set(SWT.templates().map(SWT.typePattern));
  assert.ok(sequences.size > 1000, 'only ' + sequences.size + ' sequences');
  return ` (${sequences.size} sequences)`;
});

test('every template can make at least 10 different sentences', () => {
  const e = SWT.createEngine(all, { gentle: false, random });
  const narrow = e.active.map((x) => [e.variety(x, 10), x.t.source]).filter(([n]) => n < 10);
  assert.strictEqual(narrow.length, 0, 'too few: ' + narrow.map(([n, s]) => s + ' (' + n + ')').join(' | '));
});

test('silly sentences use more words, keep grammar slots, and stay kind', () => {
  const text = (silly) => { const e = SWT.createEngine(all, { gentle: false, silly, random }); return Array.from({ length: 12000 }, () => e.next().text); };
  const e = SWT.createEngine(all, { gentle: false, silly: true, random });
  const plain = SWT.createEngine(all, { gentle: false, random });
  const options = (x) => x.choices.reduce((n, c) => n + (c ? c.length : 0), 0);
  assert.ok(e.active.reduce((n, x) => n + options(x), 0) > 3 * plain.active.reduce((n, x) => n + options(x), 0), 'not much sillier');
  for (const slot of ['good', 'dayword', 'span', 'dir']) assert.strictEqual(SWT.slotEntries({ form: 'noun', tags: [slot] }, true).length, SWT.slotEntries({ form: 'noun', tags: [slot] }).length, slot);
  for (const s of text(true)) {
    assert.doesNotMatch(s, /\b(die|kill|hang|shake|destroy|threaten|shoot)\b.*\b(boys?|girls?|child|children|baby|babies)\b|\b(boys?|girls?|child|children|baby|babies)\b may die/i);
    assert.doesNotMatch(s, /\b(inside|into|upon|under|against) (the|a|my|his|her|our|your|their) (boys?|girls?|child|baby)\b/i);
    assert.doesNotMatch(s, /\b(black|brown|white|yellow|red) (\w+ )?(man|men|woman|women|boys?|girls?|child|children|people|person|bab(y|ies))\b/i);
    assert.doesNotMatch(s, /\b(sold|sells?|bought|buys?|hits?|beats?|cooks?|cooked)\b.* (man|men|woman|women|boys?|girls?|child|children|people|person|bab(y|ies))\b/i);
  }
});

test('"read" is never past tense and "close" is never "near"', () => {
  const near = SWT.lexiconTypes('close').filter((t) => t !== 'verb');
  assert.deepStrictEqual(near, [], 'close is also ' + near);
  for (const { t, choices } of SWT.createEngine(all, { gentle: false, silly: true }).active) t.tokens.forEach((k, i) => {
    if (k.slot) return assert.ok(!/^verb(ed|en)$/.test(k.form) || !choices[i].some((e) => lower(e.forms[k.form]) === 'read'), t.source);
    if (!/^(read|close)$/i.test(k.literal)) return;
    const prev = t.tokens[i - 1];
    assert.ok(!prev || prev.slot === 'modal' || /^(can|will|to|you)$/i.test(prev.literal), 'which sound? ' + t.source);
  });
  assert.deepStrictEqual(['Read', 'close', 'dog'].map(SWT.sayAs), ['reed', 'cloze', 'dog']);
});

test('word endings are spelled correctly', () => {
  const forms = new Map(); // "video nouns" -> "videos"
  for (const form of ['nouns', 'verbs', 'verbed', 'verbing']) for (const e of SWT.slotEntries({ form, tags: [] })) if (e.regular.has(form)) forms.set(e.lemma + ' ' + form, e.forms[form]);
  const expected = { 'video nouns': 'videos', 'photo nouns': 'photos', 'box nouns': 'boxes', 'city nouns': 'cities', 'boy nouns': 'boys', 'go verbs': 'goes', 'study verbed': 'studied', 'control verbed': 'controlled', 'control verbing': 'controlling', 'forget verbing': 'forgetting', 'make verbing': 'making', 'see verbing': 'seeing', 'visit verbing': 'visiting' };
  for (const [k, v] of Object.entries(expected)) assert.strictEqual(forms.get(k), v, k);
  // Short verbs like "stop" double the last letter: they need "!" in the lexicon.
  const single = [...forms].filter(([k, f]) => { const [w, form] = k.split(' '); return form === 'verbing' && /^[^aeiou]*[aeiou][bdgklmnprt]$/.test(w) && f === w + 'ing'; });
  assert.deepStrictEqual(single.map(([, f]) => f), [], 'add "!" after these verbs in lexicon.js');
  return ` (${forms.size} forms)`;
});

test('every word can appear in some sentence', () => {
  const reach = new Set();
  for (const { t, choices } of SWT.createEngine(all, { gentle: false }).active) t.tokens.forEach((k, i) => (k.literal ? reach.add(lower(k.literal)) : choices[i].forEach((e) => reach.add(lower(e.forms[k.form])))));
  const lost = all.filter((w) => !reach.has(lower(w)));
  assert.strictEqual(lost.length, 0, 'cannot appear: ' + lost.join(', '));
});

// Many random sentences for each section, each whole list, and everything.
const picks = [...SWT.WORD_LISTS.flatMap(groupsOf), ...SWT.WORD_LISTS.map((l) => ({ name: l.id, words: l.groups.flatMap((g) => g.words) })), { name: 'all', words: all }];
const helpers = new Set(SWT.HELPER_WORDS.map(lower));
const checkSentence = (s, own, borrowed, endings, where) => {
  const at = `${where}: "${s.text}"`;
  assert.match(s.text, /^"?[A-Z]/, 'capital, ' + at);
  assert.match(s.text, /[.!?]"?$/, 'end mark, ' + at);
  assert.doesNotMatch(s.text, /undefined|[{}|]/, at);
  assert.doesNotMatch(s.text, /\bI (is|are|has|were)\b(?! \w+ing\?)|(?<!\b(did|does|can|could|will|would|should|might|may|must|shall) )\b(he|she) (are|have|am)\b/i, 'agreement, ' + at);
  s.tokens.forEach((t, i) => {
    const w = lower(t.word), nextWord = s.tokens[i + 1] && s.tokens[i + 1].word;
    if (!endings) assert.ok(own.has(w) || (borrowed && helpers.has(w)), `"${w}" is not on the list, ` + at);
    if (w === 'an') assert.match(nextWord, /^([aeiou]|hour)/i, at);
    if (w === 'a' && nextWord) assert.doesNotMatch(nextWord, /^([aeio]|un(?!i)|up)(?!ne$|nce$)/i, at);
  });
};
for (const silly of [false, true]) for (const endings of [true, false]) {
  test(`${silly ? 'silly' : 'plain'} sentences are well formed, word endings ${endings ? 'on' : 'off (exact list words only)'}`, () => {
    let n = 0;
    for (const p of picks) {
      const own = new Set(p.words.map(lower));
      const e = SWT.createEngine(p.words, { endings, silly, random });
      for (let i = 0; i < 400; i++) { const s = e.next(); assert.ok(s, 'no sentence for ' + p.name); checkSentence(s, own, e.borrowed, endings, p.name); n++; }
    }
    return ` (${n} sentences)`;
  });
}

test('every section works alone, at every length, with endings and silly on or off', () => {
  let n = 0;
  for (const silly of [false, true]) for (const p of SWT.WORD_LISTS.flatMap(groupsOf)) for (const endings of [true, false]) for (const length of Object.keys(SWT.LENGTHS)) {
    const e = SWT.createEngine(p.words, { endings, silly, random });
    for (let i = 0; i < 60; i++, n++) assert.ok(e.next({ length }), `no sentence for ${p.name}, ${length}, endings ${endings}`);
  }
  return ` (${n} sentences)`;
});

test('length setting is respected', () => {
  const e = SWT.createEngine(all, { random });
  for (const [name, [lo, hi]] of Object.entries(SWT.LENGTHS)) for (let i = 0; i < 200; i++) { const s = e.next({ length: name }); assert.ok(s.tokens.length >= lo && s.tokens.length <= hi, name + ': ' + s.text); }
});

test('upsetting words are left out when asked', () => {
  const listed = SWT.upsettingIn(all);
  assert.ok(listed.length >= SWT.SCARY.length, 'only ' + listed);
  const usable = new Set();
  for (const { t, choices } of SWT.createEngine(all, { gentle: true, silly: true }).active) t.tokens.forEach((k, i) => (k.literal ? usable.add(lower(k.literal)) : choices[i].forEach((x) => usable.add(lower(x.forms[k.form])))));
  assert.deepStrictEqual(listed.filter((w) => usable.has(lower(w))), []);
  const e = SWT.createEngine(all, { random, gentle: true });
  for (let i = 0; i < 3000; i++) assert.doesNotMatch(e.next().text, /\b(gun|guns|war|dead|death|died|die|dies|killed|kills|kill|blood|fight\w*)\b/i);
});

test('new words come round instead of repeating', () => {
  const words = SWT.WORD_LISTS[0].groups.slice(0, 3).flatMap((g) => g.words), e = SWT.createEngine(words, { random }), shown = new Set();
  let last = '';
  for (let i = 0; i < 400; i++) { const s = e.next(); assert.notStrictEqual(s.text, last); last = s.text; s.tokens.forEach((t) => shown.add(lower(t.word))); }
  const hit = words.filter((w) => shown.has(lower(w))).length;
  assert.ok(hit / words.length > 0.75, `only ${hit} of ${words.length}`);
  return ` (${hit} of ${words.length} Pre-K to grade 1 words seen in 400 sentences)`;
});

test('no words chosen gives no sentence', () => assert.strictEqual(SWT.createEngine([]).next(), null));

console.log(failed ? `\n${failed} failed` : '\nAll passed');
process.exit(failed ? 1 : 0);
