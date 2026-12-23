'use strict';

/**
 * Return a new Big whose value is the negation of this Big.
 *
 * @returns {Object} negated value
 */
function neg() {
    var x = new this.constructor(this);
    x.s = -x.s;
    return x;
}

module.exports = neg;
