'use strict';

var assertString = require('./lib/util/assertString');
/**
 * unescape.
 *
 * @param {*} str - str value
 * @returns {*} Result of unescape
 */
function unescape(str) {
    assertString(str);
    return str.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
        .replace(/&#x2F;/g, '/')
        .replace(/&#x5C;/g, '\\')
        .replace(/&#96;/g, '\x60')
        .replace(/&amp;/g, '&');
    // &amp; replacement has to be the last one to prevent
    // bugs with intermediate strings containing escape sequences
    // See: https://github.com/validatorjs/validator.js/issues/1827
}
module.exports = unescape;
