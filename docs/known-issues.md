# Known issues

## ASCII-only slugs

`slugify` intentionally outputs only ASCII `a-z`, `0-9` and single hyphens.
Letters that decompose under NFKD (for example `é` → `e`) are preserved as
ASCII; other non-ASCII letters and digits are treated as separators or
removed. There is no transliteration for scripts such as Arabic, Cyrillic,
Greek or CJK. Inputs made entirely of such characters produce an empty string.

## No linting

There is no ESLint (or equivalent) configuration and no `lint` script. Style
and correctness checks rely on review and tests.

## No type checking

The code base is plain JavaScript. There is no TypeScript, JSDoc checking or
`tsc --checkJs` step, so type errors are not caught statically.

## No CI

No CI workflow is configured. Tests and coverage are run locally on demand;
nothing enforces them on push or pull request.
