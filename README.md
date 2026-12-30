# Hold the other end

A romantic portfolio by Jagdish Sah. A red kite connects eight chapters written for one reader.

Open index.html directly or run `python3 -m http.server 8000` here. No package installation, build, external fonts or API keys. For GitHub Pages serve the repository root. All internal paths are relative.

| Page | Contents |
| --- | --- |
| [The boy on the roof](about.html) | A self-portrait in three small admissions. |
| [The lost & found](poetry.html) | Poems for things we left behind. |
| [Radio दुई](radio.html) | Five frequencies for one listener. |
| [Open when…](letters.html) | Letters for the days I can’t predict. |
| [Made by hand](projects.html) | A garden, a moon, a coffee and a book. |
| [The night garden](garden.html) | Wake the flowers. They know a secret. |
| [Borrowed years](future.html) | Turn time forward, then bring us home. |
| [My application](cv.html) | For the seat beside you. A printable love CV. |

The prose and poems are imagined scenes. The external works on projects.html are separate sites. Optional narration uses the browser's speech synthesis and installed or provider voices. The garden resets when reloaded. The hidden note is publicly readable in source.

Edit the HTML for static chapters and shared assets/book.css for typography, layout and print. Radio poems and tuning live in assets/radio.js. The five future scenes live in future.html. Garden verses live in assets/garden.js.

Run `python3 tests/check.py` with Node.js installed to check internal links, IDs, SVGs and script syntax.
