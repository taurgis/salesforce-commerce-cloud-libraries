'use strict';

/**
 * isArray.
 * @param {*} input - input value
 * @returns {*} result
 */
function isArray(input) {
    return (
        input instanceof Array
        || Object.prototype.toString.call(input) === '[object Array]'
    );
}

module.exports = isArray;
