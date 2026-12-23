'use strict';

var assertString = require('./lib/util/assertString');

// see http://isrc.ifpi.org/en/isrc-standard/code-syntax
var isrc = /^[A-Z]{2}[0-9A-Z]{3}\d{2}\d{5}$/;
/**
 * isISRC.
 *
 * @param {*} str - str value
 * @returns {*} Result of isISRC
 */
function isISRC(str) {
    assertString(str);
    return isrc.test(str);
}
module.exports = isISRC;
