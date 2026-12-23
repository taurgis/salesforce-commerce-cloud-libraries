'use strict';

var constants = require('./internal/constants.js');

/**
 * Return this Big modulo y.
 *
 * @param {*} y - divisor
 * @returns {Object} remainder
 */
function mod(y) {
    var ygtx;
    var x = this;
    var Big = x.constructor;
    var a = x.s;
    var other = new Big(y);
    var b = other.s;
    var dp;
    var rm;
    var quotient;

    if (!other.c[0]) {
        throw new Error(constants.DIV_BY_ZERO);
    }

    x.s = 1;
    other.s = 1;
    ygtx = other.cmp(x) === 1;
    x.s = a;
    other.s = b;

    if (ygtx) {
        return new Big(x);
    }

    dp = Big.DP;
    rm = Big.RM;
    Big.DP = 0;
    Big.RM = 0;
    quotient = x.div(other);
    Big.DP = dp;
    Big.RM = rm;

    return this.minus(quotient.times(other));
}

module.exports = mod;
