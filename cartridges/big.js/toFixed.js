'use strict';

var constants = require('./internal/constants.js');
var round = require('./internal/round.js');
var stringify = require('./internal/stringify.js');

/**
 * Format this Big with a fixed number of decimal places.
 *
 * @param {number} dp - decimal places
 * @param {number} rm - rounding mode
 * @returns {string} fixed form
 */
function toFixed(dp, rm) {
    var x = this;
    var n = x.c[0];
    var places = dp;

    if (places !== undefined) {
        if (places !== ~~places || places < 0 || places > constants.MAX_DP) {
            throw new Error(constants.INVALID_DP);
        }
        x = round(new x.constructor(x), places + x.e + 1, rm);
        places = places + x.e + 1;
        while (x.c.length < places) {
            x.c.push(0);
        }
    }

    return stringify(x, false, !!n);
}

module.exports = toFixed;
