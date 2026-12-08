# Dependency map

## External dependencies

None. `package.json` intentionally has no `dependencies` or `devDependencies`
entries. Installing packages is not required to run or test the project.

## Internal module graph

```text
src/index.js
  ├── node:fs
  └── node:url

src/slugify.js
  └── (no imports)

tests/index.test.js
  ├── node:assert/strict
  ├── node:child_process
  ├── node:test
  ├── node:url
  └── ../src/index.js

tests/slugify.test.js
  ├── node:assert/strict
  ├── node:test
  └── ../src/slugify.js
```

## Node.js built-ins

| Module | Used by | Purpose |
| --- | --- | --- |
| `node:fs` | `src/index.js` | Resolve the real path of the entry script. |
| `node:url` | `src/index.js`, `tests/index.test.js` | Compare and convert file URLs. |
| `node:child_process` | `tests/index.test.js` | Run the entry point in a subprocess. |
| `node:test` | tests | Test runner. |
| `node:assert/strict` | tests | Assertions. |

## Direction of dependencies

Documentation and tests may depend on source modules; source modules must not
depend on tests. `src/slugify.js` is a leaf module with no imports, which keeps
it portable and easy to test.
