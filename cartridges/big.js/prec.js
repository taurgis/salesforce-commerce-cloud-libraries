'use strict';

var constants = require('./internal/constants.js');
var round = require('./internal/round.js');

/**
 * Round this Big to sd significant digits.
 *
 * @param {number} sd - significant digits
 * @param {number} rm - rounding mode
 * @returns {Object} rounded value
 */
function prec(sd, rm) {
    if (sd !== ~~sd || sd < 1 || sd > constants.MAX_DP) {
        throw new Error(constants.INVALID + 'precision');
    }
    return round(new this.constructor(this), sd, rm);
}

module.exports = prec;
