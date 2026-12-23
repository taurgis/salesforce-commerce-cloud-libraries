'use strict';

/**
 * isNumber.
 * @param {*} input - input value
 * @returns {*} result
 */
function isNumber(input) {
    return (
        typeof input === 'number'
        || Object.prototype.toString.call(input) === '[object Number]'
    );
}

module.exports = isNumber;
