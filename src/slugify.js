/**
 * Convert a string into an ASCII-only, URL-friendly slug.
 *
 * @param {string} value Input string to slugify.
 * @returns {string} Lowercase ASCII slug, or an empty string when the input
 *   contains no ASCII alphanumeric characters.
 * @throws {TypeError} When `value` is not a string.
 */
export function slugify(value) {
  if (typeof value !== "string") {
    throw new TypeError("slugify expects a string");
  }

  return value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
