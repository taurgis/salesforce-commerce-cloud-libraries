'use strict';

var assertString = require('./lib/util/assertString');
/**
 * toInt.
 *
 * @param {*} str - str value
 * @param {*} radix - radix value
 * @returns {*} Result of toInt
 */
function toInt(str, radix) {
    assertString(str);
    return parseInt(str, radix || 10);
}
module.exports = toInt;
