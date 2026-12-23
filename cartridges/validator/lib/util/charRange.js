'use strict';

/**
 * Build a string of characters from one code point through another.
 * Used so regular expressions can include control characters without
 * writing those characters, or their \\x escapes, in source.
 *
 * @param {number} from - first character code
 * @param {number} to - last character code
 * @returns {string} characters from from through to
 */
function charRange(from, to) {
    var out = '';
    var code;
    for (code = from; code <= to; code += 1) {
        out += String.fromCharCode(code);
    }
    return out;
}

/**
 * Escape characters that are special inside a regular-expression class.
 *
 * @param {string} value - raw characters
 * @returns {string} escaped characters
 */
function escapeClass(value) {
    return value.replace(/[\\\]^-]/g, '\\$&');
}
charRange.escapeClass = escapeClass;
module.exports = charRange;
