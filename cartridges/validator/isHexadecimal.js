'use strict';

var assertString = require('./lib/util/assertString');
var hexadecimal = /^(0x|0h)?[0-9A-F]+$/i;
/**
 * isHexadecimal.
 *
 * @param {*} str - str value
 * @returns {*} Result of isHexadecimal
 */
function isHexadecimal(str) {
    assertString(str);
    return hexadecimal.test(str);
}
module.exports = isHexadecimal;
