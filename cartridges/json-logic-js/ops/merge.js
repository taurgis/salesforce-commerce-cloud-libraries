'use strict';

/**
 * Concatenate arrays and wrap scalars.
 * @returns {Array} merged values
  */
function merge() {
    var merged = [];
    var i;
    for (i = 0; i < arguments.length; i += 1) {
        merged = merged.concat(arguments[i]);
    }
    return merged;
}

module.exports = merge;
