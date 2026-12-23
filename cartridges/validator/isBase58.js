'use strict';

var assertString = require('./lib/util/assertString');

// Accepted chars - 123456789ABCDEFGH JKLMN PQRSTUVWXYZabcdefghijk mnopqrstuvwxyz
var base58Reg = /^[A-HJ-NP-Za-km-z1-9]*$/;
/**
 * isBase58.
 *
 * @param {*} str - str value
 * @returns {*} Result of isBase58
 */
function isBase58(str) {
    assertString(str);
    return base58Reg.test(str);
}
module.exports = isBase58;
