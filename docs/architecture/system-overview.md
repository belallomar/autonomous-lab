# System overview

## Purpose

`autonomous-lab` is a zero-dependency ECMAScript module (ESM) Node.js
scaffold. Its functional core is `slugify`, a pure function that converts a
string into an ASCII-only slug suitable for URLs and identifiers.

## Runtime and packaging

- Node.js 20.12 or newer.
- `"type": "module"`; all source files use ESM `import`/`export`.
- No runtime or development dependencies.
- No build step: Node.js executes the source directly.

## Components

| Component | Responsibility |
| --- | --- |
| `src/slugify.js` | Validates input and performs the normalization pipeline. |
| `src/index.js` | Preserved greeting entry point (`npm start`); not part of slug generation. |
| `tests/slugify.test.js` | Behavioural tests for `slugify` using `node:test`. |
| `tests/index.test.js` | Tests for the preserved greeting entry point. |
| `docs/` | Architecture, decisions, plans and known issues. |

## Boundaries

`slugify` has no I/O and no external dependencies, so it can be imported by
the entry point, tests or future consumers without changing its behaviour.
The entry point is intentionally isolated from slug logic.

## Operational constraints

- Tests run with the built-in `node:test` runner.
- Coverage uses Node.js's experimental test coverage flag.
- There is no lint, type-checking or CI configuration (see
  `docs/known-issues.md`).
