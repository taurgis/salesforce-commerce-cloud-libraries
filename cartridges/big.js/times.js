'use strict';

/**
 * Multiply this Big by y.
 *
 * @param {*} y - multiplier
 * @returns {Object} product
 */
function times(y) {
    var c;
    var x = this;
    var Big = x.constructor;
    var xc = x.c;
    var other = new Big(y);
    var yc = other.c;
    var a = xc.length;
    var b = yc.length;
    var i = x.e;
    var j = other.e;
    var left = xc;
    var right = yc;

    other.s = x.s === other.s ? 1 : -1;

    if (!left[0] || !right[0]) {
        other.c = [0];
        other.e = 0;
        return other;
    }

    other.e = i + j;

    if (a < b) {
        c = left;
        left = right;
        right = c;
        j = a;
        a = b;
        b = j;
    }

    j = a + b;
    c = new Array(j);
    while (j) {
        j -= 1;
        c[j] = 0;
    }

    i = b;
    while (i) {
        i -= 1;
        b = 0;
        j = a + i;
        while (j > i) {
            b = c[j] + right[i] * left[j - i - 1] + b;
            c[j] = b % 10;
            j -= 1;
            b = b / 10 | 0;
        }
        c[j] = b;
    }

    if (b) {
        other.e += 1;
    } else {
        c.shift();
    }

    i = c.length;
    i -= 1;
    while (!c[i]) {
        c.pop();
        i -= 1;
    }
    other.c = c;

    return other;
}

module.exports = times;
