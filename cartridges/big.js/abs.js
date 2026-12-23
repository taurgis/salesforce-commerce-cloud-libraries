'use strict';

/**
 * Return a new Big whose value is the absolute value of this Big.
 *
 * @returns {Object} absolute value
 */
function abs() {
    var x = new this.constructor(this);
    x.s = 1;
    return x;
}

module.exports = abs;
