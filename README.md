# The Bureau of Unnatural Affairs

**مكتب الشؤون غير الطبيعية**

A bilingual, paper-toned government archive for registering objects and events that should not exist. Every entry receives a unique file number, a randomly assigned official note, a strangeness index, and a place in the Bureau's persistent local register.

## Features

- Register an impossibility with a name, description, department, status, and strangeness rating.
- Automatically create a unique archive number and official case note.
- Search names and descriptions; filter by department or status; sort by registration date or strangeness.
- Inspect complete records and remove files with confirmation.
- View live archive statistics and retain the register in browser Local Storage.
- Start with a small sample archive on first visit. Invalid saved data is reported and replaced with the sample archive.
- Responsive editorial archive design, keyboard-accessible file cards, native dialogs, and reduced-motion support.
- User-provided content is rendered with DOM text nodes, never interpreted as HTML.

## Technology

Plain HTML, CSS, and modern Vanilla JavaScript using native ES Modules and browser APIs. No framework or runtime dependency is required. Google Fonts are optional; system serif, sans-serif, and monospace fallbacks are included.

## Project structure

```text
project/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── state.js
│   ├── archive.js
│   ├── storage.js
│   ├── ui.js
│   ├── utils.js
│   └── concepts/
│       ├── bigint-and-weakref.js
│       ├── classes-and-prototypes.js
│       ├── data-and-collections.js
│       ├── generators.js
│       ├── iteration-and-timing.js
│       ├── this-binding.js
│       └── weak-collections.js
├── scripts/
│   └── serve.js
├── assets/
│   └── seal.svg
├── tests/
│   └── archive.test.js
├── package.json
├── README.md
└── .gitignore
```

## Run locally

ES Modules require an HTTP server; opening `index.html` directly as a `file:` URL is not supported. With Node.js installed, start the included dependency-free local server:

```bash
npm start
```

Then open `http://127.0.0.1:8000`. Alternatively, if Python is installed:

```bash
python -m http.server 8000
```

The archive is saved in this browser under `ministry-impossible-things.archive.v1`; use browser developer tools to clear that key and see the first-visit samples again.

Run the dependency-free archive unit tests with `npm test`.

## JavaScript concepts in the application

- **ES Modules and strict mode:** explicit imports/exports and `"use strict"` across the app modules.
- **Classes of values, conversion, and validation:** form strings are normalized and converted to numbers at the archive boundary; malformed records and out-of-range values are rejected.
- **Closures and immutability:** `createArchiveState` encapsulates records and filters; snapshots are copied, filters are spread into new objects, and category/status dictionaries are frozen.
- **Array methods:** `map`, `filter`, `find`, `findIndex`, `reduce`, `forEach`, and `toSorted` support option labels, record operations, statistics, and sorted views.
- **Sets and optional chaining/nullish coalescing:** Sets guard unique IDs; optional crypto support falls back to a local random token.
- **Regular expressions, Unicode, date/time, and numbers:** whitespace normalization supports Unicode, date labels are explicitly formatted in UTC, and strangeness values are regular integers.
- **Errors and browser APIs:** form validation, guarded Local Storage reads/writes, native dialog controls, and text-node rendering make failure handling and DOM updates explicit.
- **Debouncing:** search filters update after a short pause in typing.

## Standalone concept examples

Run an example using `node js/concepts/generators.js` (or open it in a modern browser console):

- `generators.js`: lazy iteration; the archive uses random unique IDs instead of an unbounded sequence.
- `weak-collections.js`: weak references for object-keyed metadata; the serializable Local Storage model does not benefit from them.
- `bigint-and-weakref.js`: exact large integers and nondeterministic weak references; neither is appropriate for ordinary archive data.
- `this-binding.js`: `call`, `apply`, and `bind`; core event logic uses explicit state and arrow callbacks instead.
- `classes-and-prototypes.js`: shared prototype behavior; archive entries remain plain JSON-friendly records.
- `data-and-collections.js`: explicit coercion, copying, destructuring, `Map`, `Set`, equality, and optional chaining; these extras do not belong in the app's small record flow.
- `iteration-and-timing.js`: manual iteration and throttling; the app already uses a simpler debounced search.

## Suggested Conventional Commits

```text
feat: build impossible things archive interface
feat: add searchable persistent archive records
docs: document archive setup and JavaScript concepts
```
