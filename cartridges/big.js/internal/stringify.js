'use strict';

/**
 * Return a string for Big x in normal or exponential notation.
 *
 * @param {Object} x - Big instance
 * @param {boolean} doExponential - whether to use exponential notation
 * @param {boolean} isNonzero - whether to keep a minus sign
 * @returns {string} formatted value
 */
function stringify(x, doExponential, isNonzero) {
    var e = x.e;
    var s = x.c.join('');
    var n = s.length;

    if (doExponential) {
        s = s.charAt(0) + (n > 1 ? '.' + s.slice(1) : '') + (e < 0 ? 'e' : 'e+') + e;
    } else if (e < 0) {
        e += 1;
        while (e) {
            s = '0' + s;
            e += 1;
        }
        s = '0.' + s;
    } else if (e > 0) {
        e += 1;
        if (e > n) {
            e -= n;
            while (e) {
                s += '0';
                e -= 1;
            }
        } else if (e < n) {
            s = s.slice(0, e) + '.' + s.slice(e);
        }
    } else if (n > 1) {
        s = s.charAt(0) + '.' + s.slice(1);
    }

    return x.s < 0 && isNonzero ? '-' + s : s;
}

module.exports = stringify;
