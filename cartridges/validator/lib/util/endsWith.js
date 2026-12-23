'use strict';

/**
 * endsWith.
 *
 * @param {*} str - str value
 * @param {*} suffix - suffix value
 * @returns {*} Result of endsWith
 */
function endsWith(str, suffix) {
    var value = String(str);
    var end = String(suffix);
    if (end.length > value.length) return false;
    return value.slice(value.length - end.length) === end;
}
module.exports = endsWith;
