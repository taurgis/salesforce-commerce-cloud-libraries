'use strict';

/**
 * Return true if this Big is less than y.
 *
 * @param {*} y - value to compare
 * @returns {boolean} whether this Big is less
 */
function lt(y) {
    return this.cmp(y) < 0;
}

module.exports = lt;
