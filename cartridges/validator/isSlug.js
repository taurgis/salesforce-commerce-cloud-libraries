'use strict';

var assertString = require('./lib/util/assertString');
var charsetRegex = /^[a-z0-9](?!.*[-_]{2,})(?:[a-z0-9_-]*[a-z0-9])?$/;
/**
 * isSlug.
 *
 * @param {*} str - str value
 * @returns {*} Result of isSlug
 */
function isSlug(str) {
    assertString(str);
    return charsetRegex.test(str);
}
module.exports = isSlug;
