'use strict';

/**
 * Largest argument.
 * @returns {number} maximum
  */
function maximum() {
    return Math.max.apply(null, arguments);
}

module.exports = maximum;
