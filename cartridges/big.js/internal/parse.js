'use strict';

var constants = require('./constants.js');

/**
 * Parse a number or string into a Big instance.
 *
 * @param {Object} x - Big instance to fill
 * @param {string} n - numeric string
 * @returns {Object} the same Big instance
 */
function parse(x, n) {
    var e;
    var i;
    var nl;
    var target = x;
    var text = n;

    if (!constants.NUMERIC.test(text)) {
        throw new Error(constants.INVALID + 'number');
    }

    if (text.charAt(0) === '-') {
        target.s = -1;
        text = text.slice(1);
    } else {
        target.s = 1;
    }

    e = text.indexOf('.');
    if (e > -1) {
        text = text.replace('.', '');
    }

    i = text.search(/e/i);
    if (i > 0) {
        if (e < 0) {
            e = i;
        }
        e += +text.slice(i + 1);
        text = text.substring(0, i);
    } else if (e < 0) {
        e = text.length;
    }

    nl = text.length;

    for (i = 0; i < nl && text.charAt(i) === '0';) {
        i += 1;
    }

    if (i === nl) {
        target.c = [0];
        target.e = 0;
    } else {
        while (nl > 0 && text.charAt(nl - 1) === '0') {
            nl -= 1;
        }
        nl -= 1;
        target.e = e - i - 1;
        target.c = [];
        e = 0;
        while (i <= nl) {
            target.c[e] = +text.charAt(i);
            e += 1;
            i += 1;
        }
    }

    return target;
}

module.exports = parse;
