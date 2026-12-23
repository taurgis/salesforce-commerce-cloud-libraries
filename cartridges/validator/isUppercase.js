'use strict';

var assertString = require('./lib/util/assertString');
/**
 * isUppercase.
 *
 * @param {*} str - str value
 * @returns {*} Result of isUppercase
 */
function isUppercase(str) {
    assertString(str);
    return str === str.toUpperCase();
}
module.exports = isUppercase;
