/**
 * Sanitizes input strings against XSS injection.
 * Strips out angle brackets (<, >) and escapes special characters if necessary,
 * preventing any HTML or script injection from being stored in the state.
 *
 * @param {string} value - The input value to sanitize.
 * @returns {string} The sanitized value.
 */
export const sanitizeInput = (value) => {
  if (typeof value !== 'string') {
    return value;
  }
  // Standard XSS escaping
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

/**
 * Reverts sanitized string back to human readable format for presentation in inputs,
 * ensuring the user doesn't see raw HTML entities while typing.
 *
 * @param {string} value - The sanitized value.
 * @returns {string} The original display value.
 */
export const desanitizeInput = (value) => {
  if (typeof value !== 'string') {
    return value;
  }
  return value
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#x2F;/g, '/')
    .replace(/&amp;/g, '&');
};
