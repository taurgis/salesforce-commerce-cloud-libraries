'use strict';

/**
 * isObject.
 * @param {*} input - input value
 * @returns {*} result
 */
function isObject(input) {
    // IE8 will treat undefined and null as object if it wasn't for
    // input != null
    return (
        input != null
        && Object.prototype.toString.call(input) === '[object Object]'
    );
}

module.exports = isObject;
