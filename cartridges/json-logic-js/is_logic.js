'use strict';

var isArray = require('./internal/isArray.js');

/**
 * Return true when the value is a JsonLogic rule object.
 *
 * @param {*} logic - value to test
 * @returns {boolean} true for a single-key rule object
 */
function isLogic(logic) {
    return typeof logic === 'object'
        && logic !== null
        && !isArray(logic)
        && Object.keys(logic).length === 1;
}

module.exports = isLogic;
