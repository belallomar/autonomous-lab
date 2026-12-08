# autonomous-lab

Zero-dependency Node.js scaffold for turning text into ASCII URL-friendly
slugs.

## Requirements

- Node.js 20.12 or newer

## Usage

```js
import { slugify } from "./src/slugify.js";

slugify("Hello World");  // "hello-world"
slugify("Crème Brûlée"); // "creme-brulee"
slugify("Node.js 22");   // "node-js-22"
slugify("---");          // ""
```

`slugify` throws a `TypeError` when the input is not a string.

## Commands

```sh
npm test
npm run test:coverage
```

`npm test` runs the `node:test` suite. `npm run test:coverage` runs the same
suite with Node.js's experimental coverage reporter. No install step or
dependencies are required.

`npm start` still runs the preserved greeting entry point in `src/index.js`.

## Layout

```text
src/index.js                       preserved greeting entry point
src/slugify.js                     slugify implementation
tests/index.test.js                tests for the greeting entry point
tests/slugify.test.js              tests for slugify
docs/architecture/                 system, dependency and data-flow notes
docs/decisions/                    architecture decision records
docs/plans/                        implementation plans and approved spec
docs/known-issues.md               current limitations
```
