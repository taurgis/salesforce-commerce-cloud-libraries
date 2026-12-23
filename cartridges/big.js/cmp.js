'use strict';

/**
 * Compare this Big with y.
 *
 * @param {*} y - value to compare
 * @returns {number} 1, -1, or 0
 */
function cmp(y) {
    var isneg;
    var x = this;
    var xc = x.c;
    var other = new x.constructor(y);
    var yc = other.c;
    var i = x.s;
    var j = other.s;
    var k = x.e;
    var l = other.e;

    if (!xc[0] || !yc[0]) {
        if (!xc[0]) {
            return !yc[0] ? 0 : -j;
        }
        return i;
    }

    if (i !== j) {
        return i;
    }

    isneg = i < 0;

    if (k !== l) {
        return ((k > l) !== isneg) ? 1 : -1;
    }

    k = xc.length;
    l = yc.length;
    j = k < l ? k : l;

    for (i = 0; i < j; i += 1) {
        if (xc[i] !== yc[i]) {
            return ((xc[i] > yc[i]) !== isneg) ? 1 : -1;
        }
    }

    if (k === l) {
        return 0;
    }
    return ((k > l) !== isneg) ? 1 : -1;
}

module.exports = cmp;
