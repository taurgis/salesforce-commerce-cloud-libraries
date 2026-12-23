'use strict';

var constants = require('./internal/constants.js');
var roundHelper = require('./internal/round.js');

/**
 * Round this Big to dp decimal places.
 *
 * @param {number} dp - decimal places
 * @param {number} rm - rounding mode
 * @returns {Object} rounded value
 */
function round(dp, rm) {
    var places = dp;
    if (places === undefined) {
        places = 0;
    } else if (places !== ~~places || places < -constants.MAX_DP || places > constants.MAX_DP) {
        throw new Error(constants.INVALID_DP);
    }
    return roundHelper(new this.constructor(this), places + this.e + 1, rm);
}

module.exports = round;
