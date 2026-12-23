'use strict';

var isArray = require('../internal/isArray.js');

/**
 * Return the keys whose values are missing, null, or empty.
 *
 * @param {*} data - current data
 * @returns {Array} missing keys
 */
function missing(data) {
    var apply = require('../apply.js');
    var missingKeys = [];
    var keys = isArray(arguments[1]) ? arguments[1] : Array.prototype.slice.call(arguments, 1);
    var i;
    var key;
    var value;
    for (i = 0; i < keys.length; i += 1) {
        key = keys[i];
        value = apply({ var: key }, data);
        if (value === null || value === '') {
            missingKeys.push(key);
        }
    }
    return missingKeys;
}

module.exports = missing;
