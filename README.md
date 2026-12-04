# Cahier de français

An interactive French grammar and vocabulary practice notebook, A1 → B1, in the spirit of *English Grammar in Use*.

- **62 grammar units** (A1, A2, B1) and **12 vocabulary units**: a rule page and a practice page each
- Fill-in gaps, multiple choice, rewriting, translation and free writing, with instant checking (amber = only the accents are off)
- Accent keyboard, progress map, verb tables
- **Sync across devices** through a private GitHub Gist (open *Sync* in the site and paste a token with only the `gist` scope)
- **PDF version** (`cahier-de-francais.pdf`) with a faint answer key at the end of every unit

Live site: https://muratbekqzzy.github.io/cahier-de-francais/

## Editing

Units live in `units-a1.js`, `units-a2.js`, `units-b1.js` and `units-vocab.js`. Each exercise item is plain data; alternatives in answers are separated by `|`.

To rebuild the PDF after editing: `node tools/build-pdf.js && python3 tools/pdf.py` (needs Node, Playwright and the `@fontsource/fraunces` and `@fontsource/inter` packages).
