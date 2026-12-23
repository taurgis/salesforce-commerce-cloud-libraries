'use strict';

var charMap = require('./charMap.js');

/**
 * Add or override characters in the shared slugify charMap.
 *
 * @param {Object} customMap - characters to merge into the charMap
 * @returns {void}
 */
function extend(customMap) {
    var keys;
    var i;
    if (customMap === null || customMap === undefined) {
        throw new TypeError('Cannot convert undefined or null to object');
    }
    keys = Object.keys(customMap);
    for (i = 0; i < keys.length; i += 1) {
        charMap[keys[i]] = customMap[keys[i]];
    }
}

module.exports = extend;
