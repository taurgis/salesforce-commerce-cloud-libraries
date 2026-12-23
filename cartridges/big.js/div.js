'use strict';

var constants = require('./internal/constants.js');
var round = require('./internal/round.js');

/**
 * Divide this Big by y, rounded to Big.DP decimal places.
 *
 * @param {*} y - divisor
 * @returns {Object} quotient
 */
function div(y) {
    var x = this;
    var Big = x.constructor;
    var a = x.c;
    var divisor = new Big(y);
    var b = divisor.c;
    var k = x.s === divisor.s ? 1 : -1;
    var dp = Big.DP;
    var bl;
    var bt;
    var n;
    var cmp;
    var ri;
    var bz;
    var ai;
    var al;
    var r;
    var rl;
    var q;
    var qc;
    var qi;
    var p;

    if (dp !== ~~dp || dp < 0 || dp > constants.MAX_DP) {
        throw new Error(constants.INVALID_DP);
    }

    if (!b[0]) {
        throw new Error(constants.DIV_BY_ZERO);
    }

    if (!a[0]) {
        divisor.s = k;
        divisor.c = [0];
        divisor.e = 0;
        return divisor;
    }

    bz = b.slice();
    ai = b.length;
    bl = b.length;
    al = a.length;
    r = a.slice(0, bl);
    rl = r.length;
    q = divisor;
    q.c = [];
    qc = q.c;
    qi = 0;
    q.e = x.e - divisor.e;
    p = dp + q.e + 1;

    q.s = k;
    k = p < 0 ? 0 : p;

    bz.unshift(0);

    while (rl < bl) {
        r.push(0);
        rl += 1;
    }

    do {
        for (n = 0; n < 10; n += 1) {
            rl = r.length;
            if (bl !== rl) {
                cmp = bl > rl ? 1 : -1;
            } else {
                cmp = 0;
                for (ri = 0; ri < bl; ri += 1) {
                    if (b[ri] !== r[ri]) {
                        cmp = b[ri] > r[ri] ? 1 : -1;
                        break;
                    }
                }
            }

            if (cmp < 0) {
                bt = rl === bl ? b : bz;
                while (rl) {
                    rl -= 1;
                    if (r[rl] < bt[rl]) {
                        ri = rl;
                        while (ri && !r[ri - 1]) {
                            ri -= 1;
                            r[ri] = 9;
                        }
                        ri -= 1;
                        r[ri] -= 1;
                        r[rl] += 10;
                    }
                    r[rl] -= bt[rl];
                }

                while (!r[0]) {
                    r.shift();
                }
            } else {
                break;
            }
        }

        if (cmp) {
            qc[qi] = n;
        } else {
            n += 1;
            qc[qi] = n;
        }
        qi += 1;

        if (r[0] && cmp) {
            r[rl] = a[ai] || 0;
        } else {
            r = [a[ai]];
        }

        ai += 1;
        k -= 1;
    } while ((ai - 1 < al || r[0] !== undefined) && k + 1);

    if (!qc[0] && qi !== 1) {
        qc.shift();
        q.e -= 1;
        p -= 1;
    }

    if (qi > p) {
        round(q, p, Big.RM, r[0] !== undefined);
    }

    return q;
}

module.exports = div;
