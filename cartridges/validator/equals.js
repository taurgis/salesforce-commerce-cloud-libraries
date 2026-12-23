'use strict';

var assertString = require('./lib/util/assertString');
/**
 * equals.
 *
 * @param {*} str - str value
 * @param {*} comparison - comparison value
 * @returns {*} Result of equals
 */
function equals(str, comparison) {
    assertString(str);
    return str === comparison;
}
module.exports = equals;
