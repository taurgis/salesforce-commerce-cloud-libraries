'use strict';

/**
 * Add y to this Big.
 *
 * @param {*} y - addend
 * @returns {Object} sum
 */
function plus(y) {
    var e;
    var k;
    var t;
    var x = this;
    var Big = x.constructor;
    var other = new Big(y);
    var xe;
    var xc;
    var ye;
    var yc;

    if (x.s !== other.s) {
        other.s = -other.s;
        return x.minus(other);
    }

    xe = x.e;
    xc = x.c;
    ye = other.e;
    yc = other.c;

    if (!xc[0] || !yc[0]) {
        if (!yc[0]) {
            if (xc[0]) {
                other = new Big(x);
            } else {
                other.s = x.s;
            }
        }
        return other;
    }

    xc = xc.slice();

    e = xe - ye;
    if (e) {
        if (e > 0) {
            ye = xe;
            t = yc;
        } else {
            e = -e;
            t = xc;
        }

        t.reverse();
        while (e) {
            e -= 1;
            t.push(0);
        }
        t.reverse();
    }

    if (xc.length - yc.length < 0) {
        t = yc;
        yc = xc;
        xc = t;
    }

    e = yc.length;
    k = 0;

    while (e) {
        e -= 1;
        xc[e] = xc[e] + yc[e] + k;
        k = xc[e] / 10 | 0;
        xc[e] %= 10;
    }

    if (k) {
        xc.unshift(k);
        ye += 1;
    }

    e = xc.length;
    e -= 1;
    while (xc[e] === 0) {
        xc.pop();
        e -= 1;
    }

    other.c = xc;
    other.e = ye;

    return other;
}

module.exports = plus;
