'use strict';

var toString = require('./toString.js');

/**
 * Format this Big for JSON. Alias of toString.
 *
 * @returns {string} decimal form
 */
function toJSON() {
    return toString.call(this);
}

module.exports = toJSON;
