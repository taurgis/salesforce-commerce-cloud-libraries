'use strict';

var Range = require('./Range.js');

/**
 * @param {string|SemVer} version - version to test
 * @param {string|Range} range - range to test against
 * @param {Object|boolean} options - parse options, or true for loose mode
 * @returns {boolean} whether the version satisfies the range
 */
function satisfies(version, range, options) {
    var parsedRange;
    try {
        parsedRange = new Range(range, options);
    } catch (er) {
        return false;
    }
    return parsedRange.test(version);
}

module.exports = satisfies;
