'use strict';

var SemVer = require('./SemVer.js');
var Range = require('./Range.js');
var gt = require('./gt.js');

/**
 * @param {Array} comparators - comparators in one range set
 * @param {SemVer|null} currentMin - lowest version found so far
 * @returns {SemVer|null} lowest version implied by the comparators
 */
function lowestComparatorVersion(comparators, currentMin) {
    var setMin = currentMin;
    comparators.forEach(function (comparator) {
        var compver = new SemVer(comparator.semver.version);
        switch (comparator.operator) {
            case '>':
                if (compver.prerelease.length === 0) {
                    compver.patch++;
                } else {
                    compver.prerelease.push(0);
                }
                compver.raw = compver.format();
                /* fallthrough */
            case '':
            case '>=':
                if (!setMin || gt(compver, setMin)) {
                    setMin = compver;
                }
                break;
            case '<':
            case '<=':
                break;
            default:
                throw new Error('Unexpected operation: ' + comparator.operator);
        }
    });
    return setMin;
}

/**
 * @param {string|Range} range - range to inspect
 * @param {Object|boolean} loose - parse options, or true for loose mode
 * @returns {SemVer|null} lowest version that satisfies the range
 */
function minVersion(range, loose) {
    var parsedRange = new Range(range, loose);
    var minver = new SemVer('0.0.0');
    var i;
    var comparators;
    var setMin;
    if (parsedRange.test(minver)) {
        return minver;
    }
    minver = new SemVer('0.0.0-0');
    if (parsedRange.test(minver)) {
        return minver;
    }
    minver = null;
    for (i = 0; i < parsedRange.set.length; ++i) {
        comparators = parsedRange.set[i];
        setMin = null;
        setMin = lowestComparatorVersion(comparators, setMin);
        if (setMin && (!minver || gt(minver, setMin))) {
            minver = setMin;
        }
    }
    if (minver && parsedRange.test(minver)) {
        return minver;
    }
    return null;
}

module.exports = minVersion;
