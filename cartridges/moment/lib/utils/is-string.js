'use strict';

/**
 * isString.
 * @param {*} input - input value
 * @returns {*} result
 */
function isString(input) {
    return typeof input === 'string' || input instanceof String;
}

module.exports = isString;
