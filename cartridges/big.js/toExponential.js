'use strict';

var constants = require('./internal/constants.js');
var round = require('./internal/round.js');
var stringify = require('./internal/stringify.js');

/**
 * Format this Big in exponential notation.
 *
 * @param {number} dp - decimal places
 * @param {number} rm - rounding mode
 * @returns {string} exponential form
 */
function toExponential(dp, rm) {
    var x = this;
    var n = x.c[0];
    var places = dp;

    if (places !== undefined) {
        if (places !== ~~places || places < 0 || places > constants.MAX_DP) {
            throw new Error(constants.INVALID_DP);
        }
        places += 1;
        x = round(new x.constructor(x), places, rm);
        while (x.c.length < places) {
            x.c.push(0);
        }
    }

    return stringify(x, true, !!n);
}

module.exports = toExponential;
