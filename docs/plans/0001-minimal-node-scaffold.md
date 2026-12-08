# 0001: Minimal Node.js scaffold implementation plan

## Goal

Deliver the approved zero-dependency ESM scaffold with an ASCII slug
generator, tests and supporting documentation, while preserving all existing
files.

## Scope

1. Update `package.json` metadata and scripts.
2. Add `src/slugify.js`.
3. Add `tests/slugify.test.js`.
4. Update `README.md`.
5. Add architecture documentation.
6. Add the approved decision record.
7. Add this implementation plan.
8. Add `docs/known-issues.md`.

## Steps

- [x] Keep the package name, `private` and `"type": "module"`; set
  `engines.node` to `>=20.12`.
- [x] Set `test` to `node --test` and add `test:coverage`.
- [x] Keep `start` and the preserved greeting entry point.
- [x] Implement `slugify` with type validation, NFKD normalization,
  combining-mark removal, lowercasing, separator collapsing and trimming.
- [x] Add tests for the specified cases, output shape and idempotence.
- [x] Rewrite the README for the slugify scaffold and actual layout.
- [x] Add system overview, dependency map and data-flow documents.
- [x] Add the approved decision record and this plan.
- [x] Record the ASCII-only output and missing lint/type-check/CI in known
  issues.

## Verification

Run from the repository root:

```sh
npm test
npm run test:coverage
```

Verified on Node.js v26.14.0:

- `node --test` (the `npm test` command): 15 tests, 15 passed, 0 failed.
- `npm run test:coverage`: 15 tests, 15 passed, 0 failed.
- Coverage: `src/slugify.js` 100% lines, branches and functions; all files
  92.16% lines, 77.78% branches and 100% functions. Coverage is reported by
  Node.js and is not enforced by a threshold.

## Constraints and risks

- No dependencies were installed; both commands use the built-in Node.js test
  runner.
- No dependencies may be added to satisfy the tests.
- Existing files must not be deleted or renamed.
- Unicode normalization handles decomposable letters such as `è` and `û`;
  other scripts may slugify to an empty string by design.
