'use strict';

/**
 * typeOf.
 *
 * @param {*} input - input value
 * @returns {*} Result of typeOf
 */
function typeOf(input) {
    var rawObject = Object.prototype.toString.call(input).toLowerCase();
    var typeOfRegex = /\[object (.*)]/g;
    var type = typeOfRegex.exec(rawObject)[1];
    return type;
}
module.exports = typeOf;
