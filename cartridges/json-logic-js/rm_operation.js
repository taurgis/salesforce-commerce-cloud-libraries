'use strict';

var operations = require('./internal/operations.js');

/**
 * Remove a registered operation.
 *
 * @param {string} name - operator name
 * @returns {void}
 */
function rmOperation(name) {
    delete operations[name];
}

module.exports = rmOperation;
