'use strict';

var isInt = require('./isInt');
/**
 * isPort.
 *
 * @param {*} str - str value
 * @returns {*} Result of isPort
 */
function isPort(str) {
    return isInt(str, {
        allow_leading_zeroes: false,
        min: 0,
        max: 65535
    });
}
module.exports = isPort;
