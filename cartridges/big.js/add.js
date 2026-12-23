'use strict';

var plus = require('./plus.js');

/**
 * Add y to this Big. Alias of plus.
 *
 * @param {*} y - addend
 * @returns {Object} sum
 */
function add(y) {
    return plus.call(this, y);
}

module.exports = add;
