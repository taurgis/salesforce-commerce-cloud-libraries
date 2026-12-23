'use strict';

/**
 * Smallest argument.
 * @returns {number} minimum
  */
function minimum() {
    return Math.min.apply(null, arguments);
}

module.exports = minimum;
