'use strict';

var truthy = require('../truthy.js');

/**
 * JsonLogic truthiness.
 * @param {*} a - value to test
 * @returns {boolean} truthiness
  */
function doubleNegation(a) {
    return truthy(a);
}

module.exports = doubleNegation;
