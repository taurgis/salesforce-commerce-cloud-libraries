'use strict';

var assertString = require('./lib/util/assertString');
/**
 * escape.
 *
 * @param {*} str - str value
 * @returns {*} Result of escape
 */
function escape(str) {
    assertString(str);
    return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;').replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\//g, '&#x2F;')
        .replace(/\\/g, '&#x5C;')
        .replace(/\x60/g, '&#96;');
}
module.exports = escape;
