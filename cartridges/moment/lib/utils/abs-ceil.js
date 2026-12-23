'use strict';

/**
 * absCeil.
 * @param {*} number - number value
 * @returns {*} result
 */
function absCeil(number) {
    if (number < 0) {
        return Math.floor(number);
    }
    return Math.ceil(number);
}

module.exports = absCeil;
