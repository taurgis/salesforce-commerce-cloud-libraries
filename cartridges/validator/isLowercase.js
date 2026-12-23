'use strict';

var assertString = require('./lib/util/assertString');
/**
 * isLowercase.
 *
 * @param {*} str - str value
 * @returns {*} Result of isLowercase
 */
function isLowercase(str) {
    assertString(str);
    return str === str.toLowerCase();
}
module.exports = isLowercase;
