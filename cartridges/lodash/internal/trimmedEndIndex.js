'use strict';

/** Used to match a single whitespace character. */
var reWhitespace = /\s/;

/**
 * Used by `trim` and `trimEnd` to get the index of the last non-whitespace
 * character of `string`.
 *
 * Avoids the `/^\s+|\s+$/g` alternation, which is quadratic on long
 * whitespace strings (CVE-2020-28500).
 *
 * @private
 * @param {string} string The string to inspect.
 * @returns {number} Returns the index of the last non-whitespace character.
 */
function trimmedEndIndex(string) {
    var index = string.length;

    while (index--) {
        if (!reWhitespace.test(string.charAt(index))) {
            return index;
        }
    }
    return index;
}

module.exports = trimmedEndIndex;
