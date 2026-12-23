'use strict';

var assertString = require('./lib/util/assertString');
var md5 = /^[a-f0-9]{32}$/;
/**
 * isMD5.
 *
 * @param {*} str - str value
 * @returns {*} Result of isMD5
 */
function isMD5(str) {
    assertString(str);
    return md5.test(str);
}
module.exports = isMD5;
