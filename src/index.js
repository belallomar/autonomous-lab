import { realpathSync } from "node:fs";
import { pathToFileURL } from "node:url";

/**
 * Minimal application entry point.
 *
 * Replace this with the real application logic. It exists to keep the
 * scaffold runnable and testable without adding dependencies.
 *
 * @param {string} [name] Name to greet.
 * @returns {string} Greeting for the given name.
 */
export function greeting(name = "world") {
  return `Hello, ${name}!`;
}

function isEntryPoint() {
  if (process.argv[1] === undefined) {
    return false;
  }

  try {
    return import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href;
  } catch {
    return false;
  }
}

if (isEntryPoint()) {
  console.log(greeting());
}
