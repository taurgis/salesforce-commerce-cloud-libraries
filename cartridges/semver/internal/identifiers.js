'use strict';

var numeric = /^[0-9]+$/;

/**
 * Compare two prerelease or build identifiers.
 *
 * @param {string|number} a - left identifier
 * @param {string|number} b - right identifier
 * @returns {number} 1, 0, or -1
 */
function compareIdentifiers(a, b) {
    var left = a;
    var right = b;
    var leftNumeric;
    var rightNumeric;
    if (typeof left === 'number' && typeof right === 'number') {
        if (left === right) {
            return 0;
        }
        return left < right ? -1 : 1;
    }
    leftNumeric = numeric.test(left);
    rightNumeric = numeric.test(right);
    if (leftNumeric && rightNumeric) {
        left = +left;
        right = +right;
    }
    if (left === right) {
        return 0;
    }
    if (leftNumeric && !rightNumeric) {
        return -1;
    }
    if (rightNumeric && !leftNumeric) {
        return 1;
    }
    return left < right ? -1 : 1;
}

/**
 * Compare identifiers in reverse order.
 *
 * @param {string|number} a - left identifier
 * @param {string|number} b - right identifier
 * @returns {number} 1, 0, or -1
 */
function rcompareIdentifiers(a, b) {
    return compareIdentifiers(b, a);
}

module.exports = {
    compareIdentifiers: compareIdentifiers,
    rcompareIdentifiers: rcompareIdentifiers
};
