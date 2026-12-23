'use strict';

var truthy = require('../truthy.js');

/**
 * Negated JsonLogic truthiness.
 * @param {*} a - value to test
 * @returns {boolean} negated truthiness
  */
function negation(a) {
    return !truthy(a);
}

module.exports = negation;
