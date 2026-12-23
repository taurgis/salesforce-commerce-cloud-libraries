'use strict';

var assertString = require('./lib/util/assertString');
var halfWidth = /[\u0020-\u007E\uFF61-\uFF9F\uFFA0-\uFFDC\uFFE8-\uFFEE0-9a-zA-Z]/;
/**
 * isHalfWidth.
 *
 * @param {*} str - str value
 * @returns {*} Result of isHalfWidth
 */
function isHalfWidth(str) {
    assertString(str);
    return halfWidth.test(str);
}
module.exports = isHalfWidth;
module.exports.halfWidth = halfWidth;
