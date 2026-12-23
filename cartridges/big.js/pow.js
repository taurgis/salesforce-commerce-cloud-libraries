'use strict';

var constants = require('./internal/constants.js');

/**
 * Raise this Big to the integer power n.
 *
 * @param {number} n - exponent
 * @returns {Object} power
 */
function pow(n) {
    var x = this;
    var one = new x.constructor('1');
    var y = one;
    var exponent = n;
    var isneg = exponent < 0;
    var base = x;

    if (exponent !== ~~exponent || exponent < -constants.MAX_POWER || exponent > constants.MAX_POWER) {
        throw new Error(constants.INVALID + 'exponent');
    }

    if (isneg) {
        exponent = -exponent;
    }

    for (;;) {
        if (exponent & 1) {
            y = y.times(base);
        }
        exponent >>= 1;
        if (!exponent) {
            break;
        }
        base = base.times(base);
    }

    return isneg ? one.div(y) : y;
}

module.exports = pow;
