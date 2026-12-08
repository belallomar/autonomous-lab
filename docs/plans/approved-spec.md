# Approved Specification: Minimal Node.js Scaffold

## 1. package.json
- Keep name: autonomous-lab
- private: true
- type: module
- engines.node: >=20.12
- scripts:
  - test: node --test
  - test:coverage: node --test --experimental-test-coverage
- No dependencies or devDependencies.

## 2. src/slugify.js
Export slugify(value).
- Throw TypeError for non-string input.
- Normalize using NFKD.
- Remove combining marks.
- Convert to lowercase.
- Replace runs of non-ASCII-alphanumeric characters with hyphens.
- Trim leading and trailing hyphens.
- Return empty string when no alphanumeric characters remain.

## 3. tests/slugify.test.js
Use node:test and node:assert/strict.
Test:
- Hello World -> hello-world
- Whitespace
- Punctuation
- Crème Brûlée -> creme-brulee
- Node.js 22 -> node-js-22
- a_b -> a-b
- Empty, whitespace, and --- -> empty string
- null, undefined, and 42 throw TypeError
- Nonempty output matches /^[a-z0-9]+(-[a-z0-9]+)*$/
- Idempotence

## 4. README.md
Describe:
- The slugify scaffold
- Node.js >=20.12
- npm test
- npm run test:coverage
- Actual project layout

## 5. Architecture documentation
Create:
- docs/architecture/system-overview.md
- docs/architecture/dependency-map.md
- docs/architecture/data-flow.md

## 6. Decision record
Create:
- docs/decisions/0001-zero-dependency-esm-scaffold.md

## 7. Implementation plan
Create:
- docs/plans/0001-minimal-node-scaffold.md

## 8. Known issues
Create:
- docs/known-issues.md
- Document ASCII-only slug output.
- Document absence of lint, type checking, and CI.

## Strict safety constraints
- Do not modify AGENTS.md, .gitignore, opencode.jsonc, any opencode.jsonc backup, .opencode/, or .playwright-mcp/.
- Do not install dependencies.
- Do not run shell commands.
- Do not delete or rename existing files, including .nvmrc, src/index.js, tests/index.test.js, and docs/decisions/0001-minimal-node-scaffold.md. Preserve them.
- Do not create a git commit or push.
- Do not claim tests passed.
- Report exactly which files were created or updated and any limitations.
