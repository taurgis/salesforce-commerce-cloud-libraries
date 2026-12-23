'use strict';

var assertString = require('./lib/util/assertString');
var fullWidth = /[^\u0020-\u007E\uFF61-\uFF9F\uFFA0-\uFFDC\uFFE8-\uFFEE0-9a-zA-Z]/;
/**
 * isFullWidth.
 *
 * @param {*} str - str value
 * @returns {*} Result of isFullWidth
 */
function isFullWidth(str) {
    assertString(str);
    return fullWidth.test(str);
}
module.exports = isFullWidth;
module.exports.fullWidth = fullWidth;
