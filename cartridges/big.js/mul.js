'use strict';

var times = require('./times.js');

/**
 * Multiply this Big by y. Alias of times.
 *
 * @param {*} y - multiplier
 * @returns {Object} product
 */
function mul(y) {
    return times.call(this, y);
}

module.exports = mul;
