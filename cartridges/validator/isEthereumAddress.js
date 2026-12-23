'use strict';

var assertString = require('./lib/util/assertString');
var eth = /^(0x)[0-9a-f]{40}$/i;
/**
 * isEthereumAddress.
 *
 * @param {*} str - str value
 * @returns {*} Result of isEthereumAddress
 */
function isEthereumAddress(str) {
    assertString(str);
    return eth.test(str);
}
module.exports = isEthereumAddress;
