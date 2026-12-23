'use strict';

var stringify = require('./internal/stringify.js');

/**
 * Format this Big, using exponential notation outside Big.NE and Big.PE.
 *
 * @returns {string} decimal form
 */
function toString() {
    var x = this;
    var Big = x.constructor;
    return stringify(x, x.e <= Big.NE || x.e >= Big.PE, !!x.c[0]);
}

module.exports = toString;
