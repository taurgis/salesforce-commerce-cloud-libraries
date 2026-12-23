'use strict';

// Pick the first defined of two or three arguments.
/**
 * defaults.
 * @param {*} a - a value
 * @param {*} b - b value
 * @param {*} c - c value
 * @returns {*} result
 */
function defaults(a, b, c) {
    if (a != null) {
        return a;
    }
    if (b != null) {
        return b;
    }
    return c;
}

module.exports = defaults;
