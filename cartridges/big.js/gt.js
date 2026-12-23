'use strict';

/**
 * Return true if this Big is greater than y.
 *
 * @param {*} y - value to compare
 * @returns {boolean} whether this Big is greater
 */
function gt(y) {
    return this.cmp(y) > 0;
}

module.exports = gt;
