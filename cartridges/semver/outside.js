'use strict';

var SemVer = require('./SemVer.js');
var Comparator = require('./Comparator.js');
var Range = require('./Range.js');
var satisfies = require('./satisfies.js');
var gt = require('./gt.js');
var lt = require('./lt.js');
var lte = require('./lte.js');
var gte = require('./gte.js');

var ANY = Comparator.ANY;

/**
 * @param {Array} comparators - comparators in one range set
 * @param {Function} gtfn - greater-than comparison
 * @param {Function} ltfn - less-than comparison
 * @param {Object|boolean} options - parse options
 * @returns {Object} highest and lowest comparators
 */
function findBounds(comparators, gtfn, ltfn, options) {
    var high = null;
    var low = null;
    comparators.forEach(function (comparator) {
        var current = comparator;
        if (current.semver === ANY) {
            current = new Comparator('>=0.0.0');
        }
        high = high || current;
        low = low || current;
        if (gtfn(current.semver, high.semver, options)) {
            high = current;
        } else if (ltfn(current.semver, low.semver, options)) {
            low = current;
        }
    });
    return {
        high: high,
        low: low
    };
}

/**
 * @param {string|SemVer} version - version to test
 * @param {string|Range} range - range to test against
 * @param {string} hilo - '>' or '<'
 * @param {Object|boolean} options - parse options, or true for loose mode
 * @returns {boolean} whether the version is outside the range
 */
function outside(version, range, hilo, options) {
    var parsedVersion = new SemVer(version, options);
    var parsedRange = new Range(range, options);
    var gtfn;
    var ltefn;
    var ltfn;
    var comp;
    var ecomp;
    var i;
    var high;
    var low;
    var bounds;
    switch (hilo) {
        case '>':
            gtfn = gt;
            ltefn = lte;
            ltfn = lt;
            comp = '>';
            ecomp = '>=';
            break;
        case '<':
            gtfn = lt;
            ltefn = gte;
            ltfn = gt;
            comp = '<';
            ecomp = '<=';
            break;
        default:
            throw new TypeError('Must provide a hilo val of "<" or ">"');
    }
    if (satisfies(parsedVersion, parsedRange, options)) {
        return false;
    }
    for (i = 0; i < parsedRange.set.length; ++i) {
        bounds = findBounds(parsedRange.set[i], gtfn, ltfn, options);
        high = bounds.high;
        low = bounds.low;
        if (high.operator === comp || high.operator === ecomp) {
            return false;
        }
        if ((!low.operator || low.operator === comp) && ltefn(parsedVersion, low.semver)) {
            return false;
        }
        if (low.operator === ecomp && ltfn(parsedVersion, low.semver)) {
            return false;
        }
    }
    return true;
}

module.exports = outside;
