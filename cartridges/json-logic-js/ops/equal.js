'use strict';

var looseEqual = require('../internal/looseEqual.js');

/**
 * Loose equality.
 * @param {*} a - left value
 * @param {*} b - right value
 * @returns {boolean} comparison result
  */
function equal(a, b) {
    return looseEqual(a, b);
}

module.exports = equal;
