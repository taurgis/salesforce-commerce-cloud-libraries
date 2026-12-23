'use strict';

var looseEqual = require('../internal/looseEqual.js');

/**
 * Loose inequality.
 * @param {*} a - left value
 * @param {*} b - right value
 * @returns {boolean} comparison result
  */
function notEqual(a, b) {
    return !looseEqual(a, b);
}

module.exports = notEqual;
