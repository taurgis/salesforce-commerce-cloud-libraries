'use strict';

/**
 * absFloor.
 * @param {*} number - number value
 * @returns {*} result
 */
function absFloor(number) {
    if (number < 0) {
        // -0 -> 0
        return Math.ceil(number) || 0;
    }
    return Math.floor(number);
}

module.exports = absFloor;
