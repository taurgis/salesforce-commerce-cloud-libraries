'use strict';

var assertString = require('./lib/util/assertString');
var octal = /^(0o)?[0-7]+$/i;
/**
 * isOctal.
 *
 * @param {*} str - str value
 * @returns {*} Result of isOctal
 */
function isOctal(str) {
    assertString(str);
    return octal.test(str);
}
module.exports = isOctal;
