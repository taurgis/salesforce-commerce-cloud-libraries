'use strict';

var assertString = require('./lib/util/assertString');
/**
 * whitelist.
 *
 * @param {*} str - str value
 * @param {*} chars - chars value
 * @returns {*} Result of whitelist
 */
function whitelist(str, chars) {
    assertString(str);
    return str.replace(new RegExp(('[^' + (chars) + (']+')), 'g'), '');
}
module.exports = whitelist;
