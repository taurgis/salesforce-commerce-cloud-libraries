'use strict';

/**
 * mod.
 * @param {*} n - n value
 * @param {*} x - x value
 * @returns {*} result
 */
function mod(n, x) {
    return ((n % x) + x) % x;
}

module.exports = mod;
