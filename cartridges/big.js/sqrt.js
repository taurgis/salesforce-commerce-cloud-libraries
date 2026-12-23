'use strict';

var constants = require('./internal/constants.js');
var round = require('./internal/round.js');
var stringify = require('./internal/stringify.js');

/**
 * Return the square root of this Big.
 *
 * @returns {Object} square root
 */
function sqrt() {
    var r;
    var c;
    var t;
    var x = this;
    var Big = x.constructor;
    var s = x.s;
    var e = x.e;
    var half = new Big('0.5');
    var estimate;

    if (!x.c[0]) {
        return new Big(x);
    }

    if (s < 0) {
        throw new Error(constants.NAME + 'No square root');
    }

    estimate = Math.sqrt(+stringify(x, true, true));

    if (estimate === 0 || estimate === 1 / 0) {
        c = x.c.join('');
        if (!((c.length + e) & 1)) {
            c += '0';
        }
        estimate = Math.sqrt(c);
        e = (((e + 1) / 2) | 0) - (e < 0 || e & 1);
        if (estimate === 1 / 0) {
            r = new Big('5e' + e);
        } else {
            estimate = estimate.toExponential();
            r = new Big(estimate.slice(0, estimate.indexOf('e') + 1) + e);
        }
    } else {
        r = new Big(estimate + '');
    }

    e = r.e + (Big.DP + 4);
    Big.DP += 4;

    do {
        t = r;
        r = half.times(t.plus(x.div(t)));
    } while (t.c.slice(0, e).join('') !== r.c.slice(0, e).join(''));

    Big.DP -= 4;
    return round(r, Big.DP + r.e + 1, Big.RM);
}

module.exports = sqrt;
