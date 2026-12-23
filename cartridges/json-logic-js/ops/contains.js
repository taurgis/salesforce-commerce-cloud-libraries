'use strict';

/**
 * Substring or array membership.
 * @param {*} a - needle
 * @param {*} b - haystack
 * @returns {boolean} true when found
  */
function contains(a, b) {
    if (!b || typeof b.indexOf === 'undefined') {
        return false;
    }
    return b.indexOf(a) !== -1;
}

module.exports = contains;
