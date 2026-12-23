'use strict';

/**
 * Return true if this Big is less than or equal to y.
 *
 * @param {*} y - value to compare
 * @returns {boolean} whether this Big is less or equal
 */
function lte(y) {
    return this.cmp(y) < 1;
}

module.exports = lte;
