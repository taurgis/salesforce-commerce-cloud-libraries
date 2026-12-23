'use strict';

/**
 * Return true when the value is an array.
 * @param {*} value - value to test
 * @returns {boolean} true for arrays
  */
function isArray(value) {
    return Object.prototype.toString.call(value) === '[object Array]';
}

module.exports = isArray;
