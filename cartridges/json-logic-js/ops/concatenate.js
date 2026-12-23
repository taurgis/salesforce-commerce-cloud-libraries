'use strict';

/**
 * Join arguments into one string.
 * @returns {string} concatenated text
  */
function concatenate() {
    return Array.prototype.join.call(arguments, '');
}

module.exports = concatenate;
