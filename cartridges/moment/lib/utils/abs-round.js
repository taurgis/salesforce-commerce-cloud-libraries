'use strict';

/**
 * absRound.
 * @param {*} number - number value
 * @returns {*} result
 */
function absRound(number) {
    if (number < 0) {
        return Math.round(-1 * number) * -1;
    }
    return Math.round(number);
}

module.exports = absRound;
