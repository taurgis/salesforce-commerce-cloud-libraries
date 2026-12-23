'use strict';

/**
 * Return true if this Big equals y.
 *
 * @param {*} y - value to compare
 * @returns {boolean} whether the values are equal
 */
function eq(y) {
    return this.cmp(y) === 0;
}

module.exports = eq;
