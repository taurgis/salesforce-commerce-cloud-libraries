'use strict';

var absFloor = require('./abs-floor.js');

/**
 * toInt.
 * @param {*} argumentForCoercion - argumentForCoercion value
 * @returns {*} result
 */
function toInt(argumentForCoercion) {
    var coercedNumber = +argumentForCoercion;
    var value = 0;

    if (coercedNumber !== 0 && isFinite(coercedNumber)) {
        value = absFloor(coercedNumber);
    }

    return value;
}

module.exports = toInt;
