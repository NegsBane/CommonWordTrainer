/*
 * Copies words.md into js/data/words.js, which the page loads.
 * Run with:  node tools/update-words.js      (after every change to words.md)
 */
const fs = require('fs');
const path = require('path');
const file = (...p) => path.join(__dirname, '..', ...p);

const lines = fs.readFileSync(file('words.md'), 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
const problems = [];
const seen = new Set();
for (const line of lines) {
  const [word, grade, types] = line.split('\t').map((s) => s.trim());
  if (!word || !grade || !types) problems.push('needs word, grade and type, with a tab between each: ' + line);
  else if (seen.has(word.toLowerCase())) problems.push('listed twice: ' + word);
  else seen.add(word.toLowerCase());
}
if (problems.length) {
  console.error('words.md has problems, so nothing was changed:\n  ' + problems.join('\n  '));
  process.exit(1);
}

const text = lines.join('\n').replace(/[\\`]|\$\{/g, '\\$&');
fs.writeFileSync(file('js', 'data', 'words.js'), `/* Made from words.md by tools/update-words.js.  Edit words.md, not this file. */
(function (root) {
  root.SWT = root.SWT || {};
  root.SWT.WORDS_TEXT = \`
${text}
\`;
})(typeof window !== 'undefined' ? window : globalThis);
`);
console.log(lines.length + ' words written to js/data/words.js');
