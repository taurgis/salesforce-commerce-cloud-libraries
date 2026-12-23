'use strict';

/**
 * Read a dotted path from a data value.
 * Missing paths return the fallback, or null.
 *
 * @param {*} data - current data
 * @param {*} a - path
 * @param {*} b - fallback
 * @returns {*} the resolved value
 */
function getVar(data, a, b) {
    var notFound = (b === undefined) ? null : b;
    var current = data;
    var parts;
    var i;
    if (typeof a === 'undefined' || a === '' || a === null) {
        return current;
    }
    parts = String(a).split('.');
    for (i = 0; i < parts.length; i += 1) {
        if (current === null || current === undefined) {
            return notFound;
        }
        current = current[parts[i]];
        if (current === undefined) {
            return notFound;
        }
    }
    return current;
}

module.exports = getVar;
