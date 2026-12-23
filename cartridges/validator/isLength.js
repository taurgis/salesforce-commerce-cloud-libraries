'use strict';

var assertString = require('./lib/util/assertString');

/**
 * isLength.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isLength
 */
function isLength(str, options) {
    assertString(str);
    var min;
    var max;
    if (typeof options === 'object') {
        min = options.min || 0;
        max = options.max;
    } else {
    // backwards compatibility: isLength(str, min [, max])
        min = arguments[1] || 0;
        max = arguments[2];
    }
    var presentationSequences = str.match(/[^\uFE0F\uFE0E][\uFE0F\uFE0E]/g) || [];
    var surrogatePairs = str.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g) || [];
    var len = str.length - presentationSequences.length - surrogatePairs.length;
    var isInsideRange = len >= min && (typeof max === 'undefined' || len <= max);
    if (isInsideRange && Array.isArray(options == null ? undefined : options.discreteLengths)) {
        return options.discreteLengths.some(function (discreteLen) { return discreteLen === len; });
    }
    return isInsideRange;
}
module.exports = isLength;
