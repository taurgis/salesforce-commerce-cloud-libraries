'use strict';

/**
 * isDate.
 * @param {*} input - input value
 * @returns {*} result
 */
function isDate(input) {
    return (
        input instanceof Date
        || Object.prototype.toString.call(input) === '[object Date]'
    );
}

module.exports = isDate;
