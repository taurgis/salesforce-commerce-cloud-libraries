'use strict';

/**
 * Substring with PHP-style negative length.
 * @param {*} source - source text
 * @param {number} start - start index
 * @param {number} end - length, or negative trim from the end
 * @returns {string} slice
  */
function substring(source, start, end) {
    var temp;
    if (end < 0) {
        temp = String(source).substr(start);
        return temp.substr(0, temp.length + end);
    }
    return String(source).substr(start, end);
}

module.exports = substring;
