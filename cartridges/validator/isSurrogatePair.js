'use strict';

var assertString = require('./lib/util/assertString');
var surrogatePair = /[\uD800-\uDBFF][\uDC00-\uDFFF]/;
/**
 * isSurrogatePair.
 *
 * @param {*} str - str value
 * @returns {*} Result of isSurrogatePair
 */
function isSurrogatePair(str) {
    assertString(str);
    return surrogatePair.test(str);
}
module.exports = isSurrogatePair;
