'use strict';

var constants = require('./constants.js');

/**
 * Round Big x to a maximum of sd significant digits using rounding mode rm.
 *
 * @param {Object} x - Big instance
 * @param {number} sd - significant digits
 * @param {number} rm - rounding mode
 * @param {boolean} more - whether a remainder exists
 * @returns {Object} the rounded Big instance
 */
function round(x, sd, rm, more) {
    var target = x;
    var xc = target.c;
    var mode = rm;
    var extra = more;
    var digits = sd;

    if (mode === undefined) {
        mode = target.constructor.RM;
    }
    if (mode !== 0 && mode !== 1 && mode !== 2 && mode !== 3) {
        throw new Error(constants.INVALID_RM);
    }

    if (digits < 1) {
        extra = (mode === 3 && (extra || !!xc[0])) || (digits === 0 && (
            (mode === 1 && xc[0] >= 5)
            || (mode === 2 && (xc[0] > 5 || (xc[0] === 5 && (extra || xc[1] !== undefined))))
        ));

        xc.length = 1;

        if (extra) {
            target.e = target.e - digits + 1;
            xc[0] = 1;
        } else {
            xc[0] = 0;
            target.e = 0;
        }
    } else if (digits < xc.length) {
        extra = (mode === 1 && xc[digits] >= 5)
            || (mode === 2 && (xc[digits] > 5 || (xc[digits] === 5
                && (extra || xc[digits + 1] !== undefined || xc[digits - 1] & 1))))
            || (mode === 3 && (extra || !!xc[0]));

        xc.length = digits;

        if (extra) {
            digits -= 1;
            xc[digits] += 1;
            while (xc[digits] > 9) {
                xc[digits] = 0;
                if (digits === 0) {
                    target.e += 1;
                    xc.unshift(1);
                    break;
                }
                digits -= 1;
                xc[digits] += 1;
            }
        }

        digits = xc.length;
        digits -= 1;
        while (!xc[digits]) {
            xc.pop();
            digits -= 1;
        }
    }

    return target;
}

module.exports = round;
