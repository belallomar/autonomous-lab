import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { greeting } from "../src/index.js";

test("greeting greets the world by default", () => {
  assert.equal(greeting(), "Hello, world!");
});

test("greeting includes the provided name", () => {
  assert.equal(greeting("Ada"), "Hello, Ada!");
});

test("entry point prints a greeting", () => {
  const entryPoint = fileURLToPath(new URL("../src/index.js", import.meta.url));
  const result = spawnSync(process.execPath, [entryPoint], { encoding: "utf8" });

  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), "Hello, world!");
  assert.equal(result.stderr, "");
});
