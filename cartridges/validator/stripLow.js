'use strict';

var assertString = require('./lib/util/assertString');
var blacklist = require('./blacklist');
/**
 * stripLow.
 *
 * @param {*} str - str value
 * @param {*} keepNewLines - keepNewLines value
 * @returns {*} Result of stripLow
 */
function stripLow(str, keepNewLines) {
    assertString(str);
    var chars = keepNewLines ? '\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F' : '\\x00-\\x1F\\x7F';
    return blacklist(str, chars);
}
module.exports = stripLow;
