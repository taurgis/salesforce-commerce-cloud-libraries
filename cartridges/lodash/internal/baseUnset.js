'use strict';

var castPath = require('./castPath');
var last = require('../last');
var parent = require('./parent');
var toKey = require('./toKey');

/** Used for built-in method references. */
var objectProto = Object.prototype;

/** Used to check objects for own properties. */
var hasOwnProperty = objectProto.hasOwnProperty;

/**
 * The base implementation of `_.unset`.
 *
 * @private
 * @param {Object} object The object to modify.
 * @param {Array|string} path The property path to unset.
 * @returns {boolean} Returns `true` if the property is deleted, else `false`.
 */
function baseUnset(object, path) {
    path = castPath(path, object);

    // Block prototype pollution through string paths and array-wrapped
    // segments (CVE-2025-13465, GHSA-f23m-r3pf-42rh). `toKey` collapses
    // `['__proto__']` to the string `__proto__`, which is the bypass of a
    // check that only compared raw path segments.
    var index = -1;
    var length = path.length;

    if (!length) {
        return true;
    }

    while (++index < length) {
        var key = toKey(path[index]);

        if (key === '__proto__' && !hasOwnProperty.call(object, '__proto__')) {
            return false;
        }
        if ((key === 'constructor' || key === 'prototype') && index < length - 1) {
            return false;
        }
    }

    var obj = parent(object, path);
    try {
        return obj == null || delete obj[toKey(last(path))];
    } catch (e) {
        // DO NOTHING
    }

    return false;
}

module.exports = baseUnset;
