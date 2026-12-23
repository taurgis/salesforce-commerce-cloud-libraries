'use strict';

var isArray = require('./internal/isArray.js');

/**
 * JsonLogic truthiness. Empty arrays are falsy.
 *
 * @param {*} value - value to test
 * @returns {boolean} truthiness
 */
function truthy(value) {
    if (isArray(value) && value.length === 0) {
        return false;
    }
    return !!value;
}

module.exports = truthy;
