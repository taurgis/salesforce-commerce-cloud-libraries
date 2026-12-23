'use strict';

var assertString = require('./lib/util/assertString');
var isHexadecimal = require('./isHexadecimal');
/**
 * isMongoId.
 *
 * @param {*} str - str value
 * @returns {*} Result of isMongoId
 */
function isMongoId(str) {
    assertString(str);
    return isHexadecimal(str) && (str.length === 24);
}
module.exports = isMongoId;
