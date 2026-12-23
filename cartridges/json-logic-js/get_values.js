'use strict';

var getOperator = require('./get_operator.js');

/**
 * Return the values of a rule.
 *
 * @param {Object} logic - rule object
 * @returns {*} operator values
 */
function getValues(logic) {
    return logic[getOperator(logic)];
}

module.exports = getValues;
