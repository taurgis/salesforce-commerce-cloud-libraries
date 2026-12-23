'use strict';

var operations = require('./internal/operations.js');

/**
 * Register an operation, or a nested operation object.
 *
 * @param {string} name - operator name
 * @param {Function|Object} code - implementation
 * @returns {void}
 */
function addOperation(name, code) {
    operations[name] = code;
}

module.exports = addOperation;
