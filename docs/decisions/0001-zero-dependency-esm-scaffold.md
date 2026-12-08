# 0001: Zero-dependency ESM scaffold

## Status

Accepted.

## Context

The repository needs a small, runnable Node.js baseline approved by the
project specification. The earlier provisional record in
`0001-minimal-node-scaffold.md` was written while the approved specification
was unavailable; that file is preserved for history.

## Decision

Adopt a zero-dependency ECMAScript module scaffold:

- Require Node.js 20.12 or newer.
- Keep `"type": "module"`.
- Provide `src/slugify.js` with a pure `slugify(value)` function.
- Test with the built-in `node:test` runner and `node:assert/strict`.
- Use `node --test` and `node --test --experimental-test-coverage` as the test
  commands.
- Do not add runtime or development dependencies, a bundler or a build step.
- Preserve the existing greeting entry point in `src/index.js`.

## Consequences

- The project runs directly on Node.js with no install step.
- Slug generation is portable and easy to test in isolation.
- ASCII-only output is a deliberate limitation: non-ASCII letters that do not
  decompose to ASCII are replaced or removed.
- Linting, type checking and CI remain out of scope for this scaffold.
