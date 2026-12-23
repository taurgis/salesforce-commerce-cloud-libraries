'use strict';

/**
 * Less-than comparison, including the between form.
 * @param {*} a - left value
 * @param {*} b - middle or right value
 * @param {*} c - optional right bound
 * @returns {boolean} comparison result
  */
function less(a, b, c) {
    if (c === undefined) {
        return a < b;
    }
    return (a < b) && (b < c);
}

module.exports = less;
