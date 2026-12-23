'use strict';

/**
 * Unary negation or subtraction.
 * @param {number} a - left value
 * @param {number} b - optional right value
 * @returns {number} difference
  */
function subtract(a, b) {
    if (b === undefined) {
        return -a;
    }
    return a - b;
}

module.exports = subtract;
