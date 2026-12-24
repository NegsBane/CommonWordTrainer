# Common Word Trainer

Random sentences made from common words, for a parent and child to read together.
Everything runs in the browser: no server, no account, no build step.

**Try it now: [negsbane.github.io/CommonWordTrainer](https://negsbane.github.io/CommonWordTrainer/)**

The live site is hosted on GitHub Pages and updates whenever `main` changes. To run your own copy, download this repository and open `index.html` in a browser, or copy the folder to any static web host.

## How it works

1. The chosen grades (Pre-K to 8) make a pool of words.
2. A sentence template is picked, such as `{det} {noun:animal} {verbs:animal}.`
3. Each slot is filled with a random word of the right type, favoring words not seen lately: "The dog runs."

There are over 2,100 fill-in templates, covering more than 1,000 different sequences of word types (determiner noun verb, pronoun verb adverb, and so on). With the whole word list, every template can make at least 10 different sentences, so none are fixed.

**Silly sentences** are on by default. They let ordinary nouns, adjectives and verbs swap freely while keeping the grammar right: "The cold sun is green." Turn them off in the settings for sentences that mostly make sense. The rules are under `SILLY` in `js/data/lexicon.js`.

**Words with two pronunciations:** "read" and "close" are each used with one sound only, so the voice does not have to guess.

- "read" always sounds like "reed" (I will read). It is never used in the past tense.
- "close" always sounds like "cloze" (close the door). It is never used to mean "near".

The screen shows the normal spelling, while the voice is given "reed" or "cloze". To change how another word is spoken, add it to `SAY_AS` in `js/data/lexicon.js`.

A template is only used if all of its words are in the pool. If the chosen grades have almost no joining words ("the", "is"), a few are added and the settings panel says so.

| File | What it holds |
| --- | --- |
| `words.md` | The word list, one word per line: word, grade, type(s), with a tab between each |
| `js/data/words.js` | A copy of `words.md` that the page loads; made by `node tools/update-words.js` |
| `js/data/lexicon.js` | How each word can be used in a sentence: its forms, plus meaning tags (animal, food, place) that keep sentences sensible |
| `js/data/templates.js` | The sentence templates, one per line; the slot notation is explained at the top |
| `js/generator.js` | Builds sentences |
| `js/app.js`, `css/styles.css` | The page |
| `tests/run.js` | Checks; run `node tests/run.js` after editing words or templates |

To add or change a word:

1. Edit `words.md`.
2. Run `node tools/update-words.js`.
3. If the word is new, add it to `js/data/lexicon.js`.
4. Run `node tests/run.js`. It reports any word that is missing from the lexicon or can never appear in a sentence.

## Report a problem

Found a bug or a bad sentence? [Open an issue](https://github.com/NegsBane/CommonWordTrainer/issues). The link on the main screen fills in the current sentence for you.

## License

The code, word list, lexicon and sentence templates are under the [MIT License](LICENSE).

The Andika font is © SIL International, under the [SIL Open Font License 1.1](fonts/OFL.txt). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
