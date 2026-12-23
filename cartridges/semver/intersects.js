'use strict';

var Range = require('./Range.js');

/**
 * @param {string|Range} r1 - first range
 * @param {string|Range} r2 - second range
 * @param {Object|boolean} options - parse options, or true for loose mode
 * @returns {boolean} whether the ranges intersect
 */
function intersects(r1, r2, options) {
    var left = new Range(r1, options);
    var right = new Range(r2, options);
    return left.intersects(right, options);
}

module.exports = intersects;
