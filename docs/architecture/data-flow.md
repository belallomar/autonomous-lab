# Data flow

## Slug generation

```text
input (unknown)
  │
  ├─ typeof value !== "string" ──► TypeError
  │
  ▼
string
  │ normalize("NFKD")
  ▼
compatibility-decomposed string
  │ remove Unicode combining marks (/\p{M}/gu)
  ▼
base characters
  │ toLowerCase()
  ▼
lowercase text
  │ replace runs of [^a-z0-9] with "-"
  ▼
hyphen-separated ASCII words
  │ trim leading and trailing hyphens
  ▼
ASCII slug (possibly "")
```

Example: `"Crème Brûlée"` → NFKD `"Cre\u0300me Bru\u0302le\u0301e"` →
remove marks `"Creme Brulee"` → lowercase `"creme brulee"` → replace
`"creme-brulee"` → trim `"creme-brulee"`.

## Entry point flow

`npm start` runs `src/index.js`. The module compares its own URL with the
resolved path in `process.argv[1]`; when executed directly it prints the
greeting. When imported, it only exports `greeting` and does not print.

## Test flow

`node --test` discovers `tests/*.test.js`. Each test imports the module under
test directly; the entry-point test additionally spawns a child Node.js process
to verify stdout, stderr and exit status. No network or file-system fixtures
are used.
