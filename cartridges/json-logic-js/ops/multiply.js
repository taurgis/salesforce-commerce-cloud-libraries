'use strict';

/**
 * Product of the arguments after parseFloat.
 * @returns {number} product
  */
function multiply() {
    var total;
    var i;
    if (arguments.length === 0) {
        return undefined;
    }
    total = parseFloat(arguments[0], 10);
    for (i = 1; i < arguments.length; i += 1) {
        total *= parseFloat(arguments[i], 10);
    }
    return total;
}

module.exports = multiply;
