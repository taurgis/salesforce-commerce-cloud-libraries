'use strict';

/**
 * Sum the arguments after parseFloat.
 * @returns {number} sum
  */
function add() {
    var total = 0;
    var i;
    for (i = 0; i < arguments.length; i += 1) {
        total += parseFloat(arguments[i], 10);
    }
    return total;
}

module.exports = add;
