'use strict';

var satisfies = require('./satisfies.js');
var compare = require('./compare.js');

/**
 * Simplify a range against a list of versions.
 *
 * @param {Array} versions - versions to consider
 * @param {string|Range} range - range to simplify
 * @param {Object|boolean} options - parse options, or true for loose mode
 * @returns {string|Range} simplified range, or the original range
 */
function simplifyRange(versions, range, options) {
    var set = [];
    var first = null;
    var prev = null;
    var sorted = versions.sort(function (a, b) {
        return compare(a, b, options);
    });
    var i;
    var version;
    var included;
    var ranges = [];
    var min;
    var max;
    var simplified;
    var original;
    for (i = 0; i < sorted.length; i++) {
        version = sorted[i];
        included = satisfies(version, range, options);
        if (included) {
            prev = version;
            if (!first) {
                first = version;
            }
        } else {
            if (prev) {
                set.push([first, prev]);
            }
            prev = null;
            first = null;
        }
    }
    if (first) {
        set.push([first, null]);
    }
    for (i = 0; i < set.length; i++) {
        min = set[i][0];
        max = set[i][1];
        if (min === max) {
            ranges.push(min);
        } else if (!max && min === sorted[0]) {
            ranges.push('*');
        } else if (!max) {
            ranges.push('>=' + min);
        } else if (min === sorted[0]) {
            ranges.push('<=' + max);
        } else {
            ranges.push(min + ' - ' + max);
        }
    }
    simplified = ranges.join(' || ');
    original = typeof range.raw === 'string' ? range.raw : String(range);
    return simplified.length < original.length ? simplified : range;
}

module.exports = simplifyRange;
