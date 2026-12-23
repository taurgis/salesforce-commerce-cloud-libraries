'use strict';

var assertString = require('./lib/util/assertString');
var charRange = require('./lib/util/charRange');
var multibyte = new RegExp('[^' + charRange.escapeClass(charRange(0, 127)) + ']');
/**
 * isMultibyte.
 *
 * @param {*} str - str value
 * @returns {*} Result of isMultibyte
 */
function isMultibyte(str) {
    assertString(str);
    return multibyte.test(str);
}
module.exports = isMultibyte;
