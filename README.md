# Lexa · English grammar highlighter

**Free and open-source software · [MIT](LICENSE) · Created by [Cristhian Mercado Cespedes](https://github.com/Stumbleine)**

![Lexa open book](public/icons/icon48.png)

Lexa helps English learners notice verb groups while reading. It analyzes text on demand in the browser, without a Lexa account or an analysis server.

> They **read** books. Yesterday they **read** books.

The first sentence allows two readings. The time cue in the second favors Past Simple. Ambiguous groups count once in the total and once for each relevant tense.

## Try it

Use the standalone Playground for a demonstration without extension permissions. To evaluate the extension, follow the [installation and verification guide](INSTALL.md). Open Lexa on a reading page, turn it on, select tenses and hover or focus a highlighted verb group. Press Escape to dismiss the explanation.

- Ten supported tenses, questions, contractions and examples in [GRAMMAR.md](GRAMMAR.md).
- 1,028 curated base spellings, including British and American variants. This is not a frequency-ranked corpus or a complete grammar checker.
- The engine can miss verbs and split phrases across HTML elements. Use Re-analyze after page changes. A reload requires fresh activation.
- This is a pilot build for technical review. Avoid confidential documents.

## Build and contribute

Use Node.js 24 and npm. From the project root run:

```sh
npm ci
npm test
npm run build
```

The extension is in `dist/`. Run `npm run dev` and open /playground.html for the demo. From a clean Git checkout, `npm run release` builds the local packages and checksums without uploading them.

Please include an anonymized failing sentence, expected verb boundaries and a regression test with grammar changes. Review [privacy](PRIVACY.md), [permissions](PERMISSIONS.md), [security](SECURITY.md), [changes](CHANGELOG.md) and [roadmap](ROADMAP.md).

## License and attribution

Copyright (c) 2026 Cristhian Mercado Cespedes. The MIT license allows use, study, modification and redistribution, including commercial use. Keep the copyright and permission notice with copies or substantial portions. Bundles include third-party notices for Preact and Vite. The package is marked private to prevent accidental npm publication.
