'use strict';

var assertString = require('./lib/util/assertString');
/**
 * isWhitelisted.
 *
 * @param {*} str - str value
 * @param {*} chars - chars value
 * @returns {*} Result of isWhitelisted
 */
function isWhitelisted(str, chars) {
    assertString(str);
    for (var i = str.length - 1; i >= 0; i--) {
        if (chars.indexOf(str[i]) === -1) {
            return false;
        }
    }
    return true;
}
module.exports = isWhitelisted;
