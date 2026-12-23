'use strict';

var isFloat = require('./isFloat');
/**
 * toFloat.
 *
 * @param {*} str - str value
 * @returns {*} Result of toFloat
 */
function toFloat(str) {
    if (!isFloat(str)) return NaN;
    return parseFloat(str);
}
module.exports = toFloat;
