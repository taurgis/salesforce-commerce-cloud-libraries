'use strict';

var constants = require('./internal/constants.js');
var round = require('./internal/round.js');
var stringify = require('./internal/stringify.js');

/**
 * Format this Big to sd significant digits.
 *
 * @param {number} sd - significant digits
 * @param {number} rm - rounding mode
 * @returns {string} formatted value
 */
function toPrecision(sd, rm) {
    var x = this;
    var Big = x.constructor;
    var n = x.c[0];
    var digits = sd;

    if (digits !== undefined) {
        if (digits !== ~~digits || digits < 1 || digits > constants.MAX_DP) {
            throw new Error(constants.INVALID + 'precision');
        }
        x = round(new Big(x), digits, rm);
        while (x.c.length < digits) {
            x.c.push(0);
        }
    }

    return stringify(x, digits <= x.e || x.e <= Big.NE || x.e >= Big.PE, !!n);
}

module.exports = toPrecision;
