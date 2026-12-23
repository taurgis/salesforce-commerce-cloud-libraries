'use strict';

/**
 * Subtract y from this Big.
 *
 * @param {*} y - subtrahend
 * @returns {Object} difference
 */
function minus(y) {
    var i;
    var j;
    var t;
    var xlty;
    var x = this;
    var Big = x.constructor;
    var a = x.s;
    var other = new Big(y);
    var b = other.s;
    var xc;
    var xe;
    var yc;
    var ye;

    if (a !== b) {
        other.s = -b;
        return x.plus(other);
    }

    xc = x.c.slice();
    xe = x.e;
    yc = other.c;
    ye = other.e;

    if (!xc[0] || !yc[0]) {
        if (yc[0]) {
            other.s = -b;
        } else if (xc[0]) {
            other = new Big(x);
        } else {
            other.s = 1;
        }
        return other;
    }

    a = xe - ye;
    if (a) {
        xlty = a < 0;
        if (xlty) {
            a = -a;
            t = xc;
        } else {
            ye = xe;
            t = yc;
        }

        t.reverse();
        b = a;
        while (b) {
            b -= 1;
            t.push(0);
        }
        t.reverse();
    } else {
        xlty = xc.length < yc.length;
        j = (xlty ? xc : yc).length;

        for (b = 0; b < j; b += 1) {
            if (xc[b] !== yc[b]) {
                xlty = xc[b] < yc[b];
                break;
            }
        }
        a = 0;
    }

    if (xlty) {
        t = xc;
        xc = yc;
        yc = t;
        other.s = -other.s;
    }

    j = yc.length;
    i = xc.length;
    b = j - i;
    if (b > 0) {
        while (b) {
            b -= 1;
            xc[i] = 0;
            i += 1;
        }
    }

    b = i;
    while (j > a) {
        j -= 1;
        if (xc[j] < yc[j]) {
            i = j;
            while (i && !xc[i - 1]) {
                i -= 1;
                xc[i] = 9;
            }
            i -= 1;
            xc[i] -= 1;
            xc[j] += 10;
        }
        xc[j] -= yc[j];
    }

    b -= 1;
    while (xc[b] === 0) {
        xc.pop();
        b -= 1;
    }

    while (xc[0] === 0) {
        xc.shift();
        ye -= 1;
    }

    if (!xc[0]) {
        other.s = 1;
        xc = [0];
        ye = 0;
    }

    other.c = xc;
    other.e = ye;

    return other;
}

module.exports = minus;
