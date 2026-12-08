# 0001: Minimal Node.js scaffold

## Status

Proposed. Implemented provisionally because the original approved
specification was not available; confirm or revise this record once it is
available.

## Context

The repository had no Node.js project metadata, and `src/` and `tests/`
contained no files. The project needs a runnable baseline that requires no
external dependencies and no build step.

## Decision

Use Node.js 20 or newer with ECMAScript modules and the built-in
`node:test` runner:

- `package.json` defines the package, engine requirement and scripts.
- `src/index.js` is the executable entry point.
- `tests/index.test.js` covers the entry point with `node:test` and
  `node:assert/strict`.
- Runtime and development dependencies are intentionally omitted.

## Consequences

- `npm start` runs the application and `npm test` runs the test suite.
- Node.js 20+ is required because the scaffold relies on the stable
  built-in test runner.
- Additional tooling (linting, types, bundling) should be introduced only
  when the project needs it.
