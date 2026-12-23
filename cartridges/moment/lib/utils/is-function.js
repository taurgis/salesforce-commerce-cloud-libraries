'use strict';

/**
 * isFunction.
 * @param {*} input - input value
 * @returns {*} result
 */
function isFunction(input) {
    return (
        (typeof Function !== 'undefined' && input instanceof Function)
        || Object.prototype.toString.call(input) === '[object Function]'
    );
}

module.exports = isFunction;
