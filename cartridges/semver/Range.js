'use strict';

var LRU = require('./internal/lrucache.js');
var parseOptions = require('./internal/parse-options.js');
var debug = require('./internal/debug.js');
var SemVer = require('./SemVer.js');
var trimComparatorWhitespace = require('./internal/trim-comparator-whitespace.js');
var reModule = require('./internal/re.js');
var constants = require('./internal/constants.js');

var cache = new LRU();
var re = reModule.safeRe;
var src = reModule.src;
var t = reModule.t;
var tildeTrimReplace = reModule.tildeTrimReplace;
var caretTrimReplace = reModule.caretTrimReplace;
var FLAG_INCLUDE_PRERELEASE = constants.FLAG_INCLUDE_PRERELEASE;
var FLAG_LOOSE = constants.FLAG_LOOSE;
var SPACE_CHARACTERS = /\s+/g;
var BUILDSTRIPRE = new RegExp(src[t.BUILD], 'g');

/**
 * Load Comparator lazily so Range and Comparator can require each other.
 *
 * @returns {Function} Comparator constructor
 */
function getComparator() {
    return require('./Comparator.js');
}

/**
 * @param {Comparator} comparator - comparator to test
 * @returns {boolean} whether the comparator matches no versions
 */
function isNullSet(comparator) {
    return comparator.value === '<0.0.0-0';
}

/**
 * @param {Comparator} comparator - comparator to test
 * @returns {boolean} whether the comparator matches every version
 */
function isAny(comparator) {
    return comparator.value === '';
}

/**
 * @param {*} id - version component
 * @returns {boolean} whether the component is a wildcard
 */
function isX(id) {
    return !id || id.toLowerCase() === 'x' || id === '*';
}

/**
 * @param {*} major - major component
 * @param {*} minor - minor component
 * @param {*} patch - patch component
 * @returns {boolean} whether wildcards are out of order
 */
function invalidXRangeOrder(major, minor, patch) {
    return (isX(major) && !isX(minor)) || (isX(minor) && patch && !isX(patch));
}

/**
 * @param {Comparator} testComparator - comparator to test against
 * @param {Object} options - parse options
 * @returns {Function} predicate used by Array.every
 */
function intersectsWith(testComparator, options) {
    return function (otherComparator) {
        return testComparator.intersects(otherComparator, options);
    };
}

/**
 * @param {Array} comparators - comparator list
 * @param {Object} options - parse options
 * @returns {boolean} whether some version can satisfy the list
 */
function isSatisfiable(comparators, options) {
    var result = true;
    var remainingComparators = comparators.slice();
    var testComparator = remainingComparators.pop();
    while (result && remainingComparators.length) {
        result = remainingComparators.every(intersectsWith(testComparator, options));
        testComparator = remainingComparators.pop();
    }
    return result;
}

/**
 * @param {string} comp - comparator text
 * @param {Object} options - parse options
 * @returns {string} expanded comparator text
 */
function replaceTilde(comp, options) {
    var pattern = options.loose ? re[t.TILDELOOSE] : re[t.TILDE];
    var prereleaseBound = options.includePrerelease ? '-0' : '';
    return comp.replace(pattern, function (ignored, major, minor, patch, prerelease) {
        var ret;
        debug('tilde', comp, ignored, major, minor, patch, prerelease);
        if (isX(major)) {
            ret = '';
        } else if (isX(minor)) {
            ret = '>=' + major + '.0.0' + prereleaseBound + ' <' + (+major + 1) + '.0.0-0';
        } else if (isX(patch)) {
            ret = '>=' + major + '.' + minor + '.0' + prereleaseBound + ' <' + major + '.' + (+minor + 1) + '.0-0';
        } else if (prerelease) {
            debug('replaceTilde pr', prerelease);
            ret = '>=' + major + '.' + minor + '.' + patch + '-' + prerelease + ' <' + major + '.' + (+minor + 1) + '.0-0';
        } else {
            ret = '>=' + major + '.' + minor + '.' + patch + ' <' + major + '.' + (+minor + 1) + '.0-0';
        }
        debug('tilde return', ret);
        return ret;
    });
}

/**
 * @param {string} comp - comparator text
 * @param {Object} options - parse options
 * @returns {string} expanded comparator text
 */
function replaceTildes(comp, options) {
    return comp.trim().split(/\s+/).map(function (part) {
        return replaceTilde(part, options);
    }).join(' ');
}

/**
 * @param {string} comp - comparator text
 * @param {Object} options - parse options
 * @returns {string} expanded comparator text
 */
function replaceCaret(comp, options) {
    var pattern = options.loose ? re[t.CARETLOOSE] : re[t.CARET];
    var prereleaseBound = options.includePrerelease ? '-0' : '';
    debug('caret', comp, options);
    return comp.replace(pattern, function (ignored, major, minor, patch, prerelease) {
        var ret;
        debug('caret', comp, ignored, major, minor, patch, prerelease);
        if (isX(major)) {
            ret = '';
        } else if (isX(minor)) {
            ret = '>=' + major + '.0.0' + prereleaseBound + ' <' + (+major + 1) + '.0.0-0';
        } else if (isX(patch)) {
            if (major === '0') {
                ret = '>=' + major + '.' + minor + '.0' + prereleaseBound + ' <' + major + '.' + (+minor + 1) + '.0-0';
            } else {
                ret = '>=' + major + '.' + minor + '.0' + prereleaseBound + ' <' + (+major + 1) + '.0.0-0';
            }
        } else if (prerelease) {
            debug('replaceCaret pr', prerelease);
            if (major === '0') {
                if (minor === '0') {
                    ret = '>=' + major + '.' + minor + '.' + patch + '-' + prerelease + ' <' + major + '.' + minor + '.' + (+patch + 1) + '-0';
                } else {
                    ret = '>=' + major + '.' + minor + '.' + patch + '-' + prerelease + ' <' + major + '.' + (+minor + 1) + '.0-0';
                }
            } else {
                ret = '>=' + major + '.' + minor + '.' + patch + '-' + prerelease + ' <' + (+major + 1) + '.0.0-0';
            }
        } else {
            debug('no pr');
            if (major === '0') {
                if (minor === '0') {
                    ret = '>=' + major + '.' + minor + '.' + patch + ' <' + major + '.' + minor + '.' + (+patch + 1) + '-0';
                } else {
                    ret = '>=' + major + '.' + minor + '.' + patch + ' <' + major + '.' + (+minor + 1) + '.0-0';
                }
            } else {
                ret = '>=' + major + '.' + minor + '.' + patch + ' <' + (+major + 1) + '.0.0-0';
            }
        }
        debug('caret return', ret);
        return ret;
    });
}

/**
 * @param {string} comp - comparator text
 * @param {Object} options - parse options
 * @returns {string} expanded comparator text
 */
function replaceCarets(comp, options) {
    return comp.trim().split(/\s+/).map(function (part) {
        return replaceCaret(part, options);
    }).join(' ');
}

/**
 * @param {string} comp - comparator text
 * @param {Object} options - parse options
 * @returns {string} expanded comparator text
 */
function replaceXRange(comp, options) {
    var input = comp.trim();
    var pattern = options.loose ? re[t.XRANGELOOSE] : re[t.XRANGE];
    return input.replace(pattern, function (ret, gtlt, major, minor, patch, prerelease) {
        var operator = gtlt;
        var majorValue = major;
        var minorValue = minor;
        var patchValue = patch;
        var prereleaseValue = prerelease;
        var result = ret;
        var xMajor;
        var xMinor;
        var xPatch;
        debug('xRange', input, ret, gtlt, major, minor, patch, prerelease);
        if (invalidXRangeOrder(majorValue, minorValue, patchValue)) {
            return input;
        }
        xMajor = isX(majorValue);
        xMinor = xMajor || isX(minorValue);
        xPatch = xMinor || isX(patchValue);
        if (operator === '=' && xPatch) {
            operator = '';
        }
        prereleaseValue = options.includePrerelease ? '-0' : '';
        if (xMajor) {
            if (operator === '>' || operator === '<') {
                result = '<0.0.0-0';
            } else {
                result = '*';
            }
        } else if (operator && xPatch) {
            if (xMinor) {
                minorValue = 0;
            }
            patchValue = 0;
            if (operator === '>') {
                operator = '>=';
                if (xMinor) {
                    majorValue = +majorValue + 1;
                    minorValue = 0;
                    patchValue = 0;
                } else {
                    minorValue = +minorValue + 1;
                    patchValue = 0;
                }
            } else if (operator === '<=') {
                operator = '<';
                if (xMinor) {
                    majorValue = +majorValue + 1;
                } else {
                    minorValue = +minorValue + 1;
                }
            }
            if (operator === '<') {
                prereleaseValue = '-0';
            }
            result = String(operator) + majorValue + '.' + minorValue + '.' + patchValue + prereleaseValue;
        } else if (xMinor) {
            result = '>=' + majorValue + '.0.0' + prereleaseValue + ' <' + (+majorValue + 1) + '.0.0-0';
        } else if (xPatch) {
            result = '>=' + majorValue + '.' + minorValue + '.0' + prereleaseValue + ' <' + majorValue + '.' + (+minorValue + 1) + '.0-0';
        }
        debug('xRange return', result);
        return result;
    });
}

/**
 * @param {string} comp - comparator text
 * @param {Object} options - parse options
 * @returns {string} expanded comparator text
 */
function replaceXRanges(comp, options) {
    debug('replaceXRanges', comp, options);
    return comp.split(/\s+/).map(function (part) {
        return replaceXRange(part, options);
    }).join(' ');
}

/**
 * @param {string} comp - comparator text
 * @param {Object} options - parse options
 * @returns {string} comparator text without stars
 */
function replaceStars(comp, options) {
    debug('replaceStars', comp, options);
    return comp.trim().replace(re[t.STAR], '');
}

/**
 * @param {string} comp - comparator text
 * @param {Object} options - parse options
 * @returns {string} comparator text
 */
function replaceGTE0(comp, options) {
    debug('replaceGTE0', comp, options);
    return comp.trim().replace(re[options.includePrerelease ? t.GTE0PRE : t.GTE0], '');
}

/**
 * @param {string} comp - comparator text
 * @param {Object} options - parse options
 * @returns {string} expanded comparator text
 */
function parseComparator(comp, options) {
    var expanded = comp.replace(re[t.BUILD], '');
    debug('comp', expanded, options);
    expanded = replaceCarets(expanded, options);
    debug('caret', expanded);
    expanded = replaceTildes(expanded, options);
    debug('tildes', expanded);
    expanded = replaceXRanges(expanded, options);
    debug('xrange', expanded);
    expanded = replaceStars(expanded, options);
    debug('stars', expanded);
    return expanded;
}

/**
 * @param {boolean} includePrerelease - whether prereleases are included
 * @returns {Function} hyphen range replacer
 */
function hyphenReplace(includePrerelease) {
    return function (ignored, from, fromMajor, fromMinor, fromPatch, fromPrerelease, fromBuild, to, toMajor, toMinor, toPatch, toPrerelease) {
        var fromText = from;
        var toText = to;
        if (isX(fromMajor)) {
            fromText = '';
        } else if (isX(fromMinor)) {
            fromText = '>=' + fromMajor + '.0.0' + (includePrerelease ? '-0' : '');
        } else if (isX(fromPatch)) {
            fromText = '>=' + fromMajor + '.' + fromMinor + '.0' + (includePrerelease ? '-0' : '');
        } else if (fromPrerelease) {
            fromText = '>=' + fromText;
        } else {
            fromText = '>=' + fromText + (includePrerelease ? '-0' : '');
        }
        if (isX(toMajor)) {
            toText = '';
        } else if (isX(toMinor)) {
            toText = '<' + (+toMajor + 1) + '.0.0-0';
        } else if (isX(toPatch)) {
            toText = '<' + toMajor + '.' + (+toMinor + 1) + '.0-0';
        } else if (toPrerelease) {
            toText = '<=' + toMajor + '.' + toMinor + '.' + toPatch + '-' + toPrerelease;
        } else if (includePrerelease) {
            toText = '<' + toMajor + '.' + toMinor + '.' + (+toPatch + 1) + '-0';
        } else {
            toText = '<=' + toText;
        }
        return (fromText + ' ' + toText).trim();
    };
}

/**
 * @param {Array} set - comparators
 * @param {SemVer} version - version to test
 * @param {Object} options - parse options
 * @returns {boolean} whether the version satisfies the set
 */
function testSet(set, version, options) {
    var i;
    var allowed;
    var Comparator = getComparator();
    for (i = 0; i < set.length; i++) {
        if (!set[i].test(version)) {
            return false;
        }
    }
    if (version.prerelease.length && !options.includePrerelease) {
        for (i = 0; i < set.length; i++) {
            debug(set[i].semver);
            if (set[i].semver !== Comparator.ANY && set[i].semver.prerelease.length > 0) {
                allowed = set[i].semver;
                if (allowed.major === version.major && allowed.minor === version.minor && allowed.patch === version.patch) {
                    return true;
                }
            }
        }
        return false;
    }
    return true;
}

/**
 * A semantic version range.
 *
 * @param {string|Range|Comparator} range - range text or range object
 * @param {Object|boolean} options - parse options, or true for loose mode
 * @returns {Range} parsed range
 */
function Range(range, options) {
    var parsedOptions = parseOptions(options);
    var Comparator = getComparator();
    var first;
    var i;
    var comparators;
    if (!(this instanceof Range)) {
        return new Range(range, options);
    }
    if (range instanceof Range) {
        if (range.loose === !!parsedOptions.loose && range.includePrerelease === !!parsedOptions.includePrerelease) {
            return range;
        }
        return new Range(range.raw, parsedOptions);
    }
    if (range instanceof Comparator) {
        this.raw = range.value;
        this.set = [[range]];
        this.formatted = undefined;
        return this;
    }
    this.options = parsedOptions;
    this.loose = !!parsedOptions.loose;
    this.includePrerelease = !!parsedOptions.includePrerelease;
    this.raw = range.trim().replace(SPACE_CHARACTERS, ' ');
    this.set = this.raw.split('||').map(function (part) {
        return this.parseRange(part.trim());
    }, this).filter(function (part) {
        return part.length;
    });
    if (!this.set.length) {
        throw new TypeError('Invalid SemVer Range: ' + this.raw);
    }
    if (this.set.length > 1) {
        first = this.set[0];
        this.set = this.set.filter(function (part) {
            return !isNullSet(part[0]);
        });
        if (this.set.length === 0) {
            this.set = [first];
        } else if (this.set.length > 1) {
            for (i = 0; i < this.set.length; i++) {
                comparators = this.set[i];
                if (comparators.length === 1 && isAny(comparators[0])) {
                    this.set = [comparators];
                    break;
                }
            }
        }
    }
    this.formatted = undefined;
    return this;
}

Object.defineProperty(Range.prototype, 'range', {
    configurable: true,
    enumerable: true,
    get: function () {
        var i;
        var k;
        var comparators;
        if (this.formatted === undefined) {
            this.formatted = '';
            for (i = 0; i < this.set.length; i++) {
                if (i > 0) {
                    this.formatted += '||';
                }
                comparators = this.set[i];
                for (k = 0; k < comparators.length; k++) {
                    if (k > 0) {
                        this.formatted += ' ';
                    }
                    this.formatted += comparators[k].toString().trim();
                }
            }
        }
        return this.formatted;
    }
});

/**
 * @returns {string} formatted range
 */
Range.prototype.format = function format() {
    return this.range;
};

/**
 * @returns {string} formatted range
 */
Range.prototype.toString = function toString() {
    return this.range;
};

/**
 * @param {string} range - one comparator set
 * @returns {Array} parsed comparators
 */
Range.prototype.parseRange = function parseRange(range) {
    var input = range.replace(BUILDSTRIPRE, '');
    var memoOpts = (this.options.includePrerelease && FLAG_INCLUDE_PRERELEASE) | (this.options.loose && FLAG_LOOSE);
    var memoKey = memoOpts + ':' + input;
    var cached = cache.get(memoKey);
    var loose = this.options.loose;
    var hyphenPattern = loose ? re[t.HYPHENRANGELOOSE] : re[t.HYPHENRANGE];
    var rangeList;
    var rangeMap = {};
    var rangeOrder = [];
    var comparators;
    var Comparator = getComparator();
    var i;
    var comp;
    var result;
    if (cached) {
        return cached;
    }
    input = input.replace(hyphenPattern, hyphenReplace(this.options.includePrerelease));
    debug('hyphen replace', input);
    input = trimComparatorWhitespace(input);
    debug('comparator trim', input);
    input = input.replace(re[t.TILDETRIM], tildeTrimReplace);
    debug('tilde trim', input);
    input = input.replace(re[t.CARETTRIM], caretTrimReplace);
    debug('caret trim', input);
    rangeList = input.split(' ').map(function (part) {
        return parseComparator(part, this.options);
    }, this).join(' ').split(/\s+/)
        .map(function (part) {
            return replaceGTE0(part, this.options);
        }, this);
    if (loose) {
        rangeList = rangeList.filter(function (part) {
            debug('loose invalid filter', part, this.options);
            return !!part.match(re[t.COMPARATORLOOSE]);
        }, this);
    }
    debug('range list', rangeList);
    comparators = rangeList.map(function (part) {
        return new Comparator(part, this.options);
    }, this);
    for (i = 0; i < comparators.length; i++) {
        comp = comparators[i];
        if (isNullSet(comp)) {
            return [comp];
        }
        if (!Object.prototype.hasOwnProperty.call(rangeMap, comp.value)) {
            rangeOrder.push(comp.value);
        }
        rangeMap[comp.value] = comp;
    }
    if (rangeOrder.length > 1 && Object.prototype.hasOwnProperty.call(rangeMap, '')) {
        delete rangeMap[''];
        rangeOrder.splice(rangeOrder.indexOf(''), 1);
    }
    result = rangeOrder.map(function (key) {
        return rangeMap[key];
    });
    cache.set(memoKey, result);
    return result;
};

/**
 * @param {Range} range - other range
 * @param {Object} options - parse options
 * @returns {boolean} whether the ranges intersect
 */
Range.prototype.intersects = function intersects(range, options) {
    if (!(range instanceof Range)) {
        throw new TypeError('a Range is required');
    }
    return this.set.some(function (thisComparators) {
        return isSatisfiable(thisComparators, options) && range.set.some(function (rangeComparators) {
            return isSatisfiable(rangeComparators, options) && thisComparators.every(function (thisComparator) {
                return rangeComparators.every(function (rangeComparator) {
                    return thisComparator.intersects(rangeComparator, options);
                });
            });
        });
    });
};

/**
 * @param {string|SemVer} version - version to test
 * @returns {boolean} whether the version satisfies the range
 */
Range.prototype.test = function test(version) {
    var parsed = version;
    var i;
    if (!parsed) {
        return false;
    }
    if (typeof parsed === 'string') {
        try {
            parsed = new SemVer(parsed, this.options);
        } catch (er) {
            return false;
        }
    }
    for (i = 0; i < this.set.length; i++) {
        if (testSet(this.set[i], parsed, this.options)) {
            return true;
        }
    }
    return false;
};

module.exports = Range;
