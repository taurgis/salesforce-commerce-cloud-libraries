'use strict';

var Range = require('./Range.js');
var Comparator = require('./Comparator.js');
var satisfies = require('./satisfies.js');
var compare = require('./compare.js');

var ANY = Comparator.ANY;
var minimumVersionWithPreRelease = [new Comparator('>=0.0.0-0')];
var minimumVersion = [new Comparator('>=0.0.0')];

/**
 * @param {Comparator} a - current highest greater-than comparator
 * @param {Comparator} b - candidate comparator
 * @param {Object} options - parse options
 * @returns {Comparator} the higher comparator
 */
function higherGT(a, b, options) {
    var comp;
    if (!a) {
        return b;
    }
    comp = compare(a.semver, b.semver, options);
    if (comp > 0) {
        return a;
    }
    if (comp < 0) {
        return b;
    }
    if (b.operator === '>' && a.operator === '>=') {
        return b;
    }
    return a;
}

/**
 * @param {Comparator} a - current lowest less-than comparator
 * @param {Comparator} b - candidate comparator
 * @param {Object} options - parse options
 * @returns {Comparator} the lower comparator
 */
function lowerLT(a, b, options) {
    var comp;
    if (!a) {
        return b;
    }
    comp = compare(a.semver, b.semver, options);
    if (comp < 0) {
        return a;
    }
    if (comp > 0) {
        return b;
    }
    if (b.operator === '<' && a.operator === '<=') {
        return b;
    }
    return a;
}

/**
 * @param {Array} sub - subset comparators
 * @param {Array} dom - dominant comparators
 * @param {Object} options - parse options
 * @returns {boolean|null} true, false, or null for a null set
 */
function simpleSubset(sub, dom, options) {
    var subComparators = sub;
    var domComparators = dom;
    var eqSet = [];
    var gt;
    var lt;
    var i;
    var c;
    var eq;
    var gtltComp;
    var higher;
    var lower;
    var hasDomLT;
    var hasDomGT;
    var needDomLTPre;
    var needDomGTPre;
    if (subComparators === domComparators) {
        return true;
    }
    if (subComparators.length === 1 && subComparators[0].semver === ANY) {
        if (domComparators.length === 1 && domComparators[0].semver === ANY) {
            return true;
        }
        if (options.includePrerelease) {
            subComparators = minimumVersionWithPreRelease;
        } else {
            subComparators = minimumVersion;
        }
    }
    if (domComparators.length === 1 && domComparators[0].semver === ANY) {
        if (options.includePrerelease) {
            return true;
        }
        domComparators = minimumVersion;
    }
    for (i = 0; i < subComparators.length; i++) {
        c = subComparators[i];
        if (c.operator === '>' || c.operator === '>=') {
            gt = higherGT(gt, c, options);
        } else if (c.operator === '<' || c.operator === '<=') {
            lt = lowerLT(lt, c, options);
        } else if (eqSet.indexOf(c.semver) === -1) {
            eqSet.push(c.semver);
        }
    }
    if (eqSet.length > 1) {
        return null;
    }
    if (gt && lt) {
        gtltComp = compare(gt.semver, lt.semver, options);
        if (gtltComp > 0) {
            return null;
        }
        if (gtltComp === 0 && (gt.operator !== '>=' || lt.operator !== '<=')) {
            return null;
        }
    }
    if (eqSet.length) {
        eq = eqSet[0];
        if (gt && !satisfies(eq, String(gt), options)) {
            return null;
        }
        if (lt && !satisfies(eq, String(lt), options)) {
            return null;
        }
        for (i = 0; i < domComparators.length; i++) {
            if (!satisfies(eq, String(domComparators[i]), options)) {
                return false;
            }
        }
        return true;
    }
    needDomLTPre = lt && !options.includePrerelease && lt.semver.prerelease.length ? lt.semver : false;
    needDomGTPre = gt && !options.includePrerelease && gt.semver.prerelease.length ? gt.semver : false;
    if (needDomLTPre && needDomLTPre.prerelease.length === 1 && lt.operator === '<' && needDomLTPre.prerelease[0] === 0) {
        needDomLTPre = false;
    }
    for (i = 0; i < domComparators.length; i++) {
        c = domComparators[i];
        hasDomGT = hasDomGT || c.operator === '>' || c.operator === '>=';
        hasDomLT = hasDomLT || c.operator === '<' || c.operator === '<=';
        if (gt) {
            if (needDomGTPre) {
                if (c.semver.prerelease && c.semver.prerelease.length && c.semver.major === needDomGTPre.major && c.semver.minor === needDomGTPre.minor && c.semver.patch === needDomGTPre.patch) {
                    needDomGTPre = false;
                }
            }
            if (c.operator === '>' || c.operator === '>=') {
                higher = higherGT(gt, c, options);
                if (higher === c && higher !== gt) {
                    return false;
                }
            } else if (gt.operator === '>=' && !c.test(gt.semver)) {
                return false;
            }
        }
        if (lt) {
            if (needDomLTPre) {
                if (c.semver.prerelease && c.semver.prerelease.length && c.semver.major === needDomLTPre.major && c.semver.minor === needDomLTPre.minor && c.semver.patch === needDomLTPre.patch) {
                    needDomLTPre = false;
                }
            }
            if (c.operator === '<' || c.operator === '<=') {
                lower = lowerLT(lt, c, options);
                if (lower === c && lower !== lt) {
                    return false;
                }
            } else if (lt.operator === '<=' && !c.test(lt.semver)) {
                return false;
            }
        }
        if (!c.operator && (lt || gt) && gtltComp !== 0) {
            return false;
        }
    }
    if (gt && hasDomLT && !lt && gtltComp !== 0) {
        return false;
    }
    if (lt && hasDomGT && !gt && gtltComp !== 0) {
        return false;
    }
    if (needDomGTPre || needDomLTPre) {
        return false;
    }
    return true;
}

/**
 * @param {string|Range} sub - candidate subset range
 * @param {string|Range} dom - dominant range
 * @param {Object} options - parse options
 * @returns {boolean} whether sub is a subset of dom
 */
function subset(sub, dom, options) {
    var parsedOptions = options === undefined ? {} : options;
    var subRange;
    var domRange;
    var sawNonNull = false;
    var i;
    var j;
    var isSub;
    var matched;
    if (sub === dom) {
        return true;
    }
    subRange = new Range(sub, parsedOptions);
    domRange = new Range(dom, parsedOptions);
    for (i = 0; i < subRange.set.length; i++) {
        matched = false;
        for (j = 0; j < domRange.set.length; j++) {
            isSub = simpleSubset(subRange.set[i], domRange.set[j], parsedOptions);
            sawNonNull = sawNonNull || isSub !== null;
            if (isSub) {
                matched = true;
                break;
            }
        }
        if (!matched && sawNonNull) {
            return false;
        }
    }
    return true;
}

module.exports = subset;
