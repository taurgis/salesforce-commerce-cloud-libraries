'use strict';

var assertString = require('./lib/util/assertString');
var charRange = require('./lib/util/charRange');
var ascii = new RegExp('^[' + charRange.escapeClass(charRange(0, 127)) + ']+$');
/**
 * isAscii.
 *
 * @param {*} str - str value
 * @returns {*} Result of isAscii
 */
function isAscii(str) {
    assertString(str);
    return ascii.test(str);
}
module.exports = isAscii;
