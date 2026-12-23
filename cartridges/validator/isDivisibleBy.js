'use strict';

var assertString = require('./lib/util/assertString');
var toFloat = require('./toFloat');
/**
 * isDivisibleBy.
 *
 * @param {*} str - str value
 * @param {*} num - num value
 * @returns {*} Result of isDivisibleBy
 */
function isDivisibleBy(str, num) {
    assertString(str);
    return (toFloat(str) % parseInt(num, 10)) === 0;
}
module.exports = isDivisibleBy;
