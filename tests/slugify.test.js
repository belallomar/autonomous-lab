import assert from "node:assert/strict";
import { test } from "node:test";

import { slugify } from "../src/slugify.js";

test("converts words separated by spaces", () => {
  assert.equal(slugify("Hello World"), "hello-world");
});

test("collapses whitespace", () => {
  assert.equal(slugify("  Hello \t\n World  "), "hello-world");
});

test("replaces punctuation with hyphens", () => {
  assert.equal(slugify("Hello, World!"), "hello-world");
});

test("removes combining marks", () => {
  assert.equal(slugify("Crème Brûlée"), "creme-brulee");
});

test("handles dots and digits", () => {
  assert.equal(slugify("Node.js 22"), "node-js-22");
});

test("treats underscores as separators", () => {
  assert.equal(slugify("a_b"), "a-b");
});

test("returns an empty string when no ASCII alphanumeric characters remain", () => {
  assert.equal(slugify(""), "");
  assert.equal(slugify("   "), "");
  assert.equal(slugify("---"), "");
});

for (const value of [null, undefined, 42]) {
  test(`throws TypeError for ${String(value)}`, () => {
    assert.throws(() => slugify(value), TypeError);
  });
}

test("produces only lowercase ASCII words separated by single hyphens", () => {
  const inputs = [
    "Hello, World!",
    "Crème Brûlée",
    "Node.js 22",
    "a_b",
    "  spaced  out  ",
  ];

  for (const input of inputs) {
    const output = slugify(input);
    assert.notEqual(output, "");
    assert.match(output, /^[a-z0-9]+(-[a-z0-9]+)*$/);
  }
});

test("is idempotent", () => {
  const inputs = [
    "Hello World",
    "Crème Brûlée",
    "Node.js 22",
    "a_b",
    "---",
    "",
  ];

  for (const input of inputs) {
    const once = slugify(input);
    assert.equal(slugify(once), once);
  }
});
