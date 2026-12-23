'use strict';

/**
 * Return the operator name of a rule.
 *
 * @param {Object} logic - rule object
 * @returns {string} operator
 */
function getOperator(logic) {
    return Object.keys(logic)[0];
}

module.exports = getOperator;
