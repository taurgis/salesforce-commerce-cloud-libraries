'use strict';

var initOptions = require('./lib/initOptions');
var testRange = require('./lib/testRange');
var integer = require('./integer');

var MAX_INT = Number(9007199254740992);

/**
 * Return a random natural value.
 *
 * @param {Object} options - Possible options for natural
 * @returns {number} - A random natural value
 *
 * @example
 *      natural({ min: 1, max: 20 }); // => 20
 */
module.exports = function natural(options) {
    var naturalOptions = initOptions(options, { min: 0, max: MAX_INT });
    if (typeof naturalOptions.numerals === 'number') {
        testRange(naturalOptions.numerals < 1, 'Chance: Numerals cannot be less than one.');
        naturalOptions.min = 10 ** (naturalOptions.numerals - 1);
        naturalOptions.max = (10 ** naturalOptions.numerals) - 1;
    }
    testRange(naturalOptions.min < 0, 'Chance: Min cannot be less than zero.');

    if (naturalOptions.exclude) {
        testRange(!Array.isArray(naturalOptions.exclude), 'Chance: exclude must be an array.');

        naturalOptions.exclude.forEach(function (exclusion) {
            testRange(!Number.isInteger(exclusion), 'Chance: exclude must be numbers.');
        });

        // Numeric sort. The default sort compares the values as strings, so
        // exclude: [9, 18] is ordered 18 then 9 and the shift below lets 9 through.
        var sortedExclusions = naturalOptions.exclude.slice().sort(function (left, right) {
            return left - right;
        });
        var random = naturalOptions.min + natural({
            max: naturalOptions.max - naturalOptions.min - sortedExclusions.length
        });
        var sortedIndex = 0;
        while (sortedIndex < sortedExclusions.length) {
            if (random < sortedExclusions[sortedIndex]) {
                break;
            }
            random += 1;
            sortedIndex += 1;
        }
        return random;
    }
    return integer(naturalOptions);
};
