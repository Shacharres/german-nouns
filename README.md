# Nomen-Trainer

Practise German nouns: a picture (emoji or Wikipedia photo) and the English meaning pop up at random,
you type the singular (with article) and the plural, and get corrected.

## Adding your own nouns

Edit **`my-words.txt`**, commit and push. One word per line:

```
die Tasse
Stift
die Katze; Katzen; 🐈; cat      # spell everything out: article noun; plural; emoji; English
```

Gender, plural and English are looked up automatically from German Wiktionary (and cached in the browser).
Lines starting with `#` are ignored. The built-in starter list lives in `words.js`.

## Practice tab

A random mix of A1.1 exercises: translating sentences, building sentences from blocks
(e.g. `Eva; trinken; das Wasser` → *Eva trinkt das Wasser.*), conjugating verbs, filling in the
verb in a sentence, building sentences in the Perfekt (past), vocabulary (typed and multiple choice), der/die/das, and numbers.
Mistakes come back more often. Exercise types can be switched on/off under the card.

Edit these files to change what gets practised (add a line to add, put `#` in front to switch off):

- **`practice-vocab.js`** — `German = English / other meaning`
- **`practice-verbs.js`** — `infinitive = English | ich, du, er, wir, ihr, sie | things that can follow / …`
  `| hat gekauft` / `| ist gegangen` (optional, 4th part) gives the Perfekt; leave the forms empty for regular verbs, they are worked out automatically
- **`practice-sentences.js`** — `English = German | other correct version`, and build exercises as
  `B: block; block; verb; ? = Correct sentence?`, Perfekt ones as `P: English = blocks = answer`. `[brackets]` mark optional words.

## Hosting on GitHub Pages

1. Push this repo to GitHub.
2. Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`.
3. Open `https://<your-user>.github.io/<repo-name>/` on phone and computer.
   On the phone, use "Add to Home Screen" to get an app icon.

No build step; the site is plain HTML/CSS/JS. Progress is stored per device in the browser.
