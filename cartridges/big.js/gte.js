'use strict';

/**
 * Return true if this Big is greater than or equal to y.
 *
 * @param {*} y - value to compare
 * @returns {boolean} whether this Big is greater or equal
 */
function gte(y) {
    return this.cmp(y) > -1;
}

module.exports = gte;
