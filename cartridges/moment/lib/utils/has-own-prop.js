'use strict';

/**
 * hasOwnProp.
 * @param {*} a - a value
 * @param {*} b - b value
 * @returns {*} result
 */
function hasOwnProp(a, b) {
    return Object.prototype.hasOwnProperty.call(a, b);
}

module.exports = hasOwnProp;
