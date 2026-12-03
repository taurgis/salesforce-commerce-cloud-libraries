'use strict';

let nameStartChar = ':A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD';
let nameChar = nameStartChar + '\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040';
let nameRegexp = '[' + nameStartChar + '][' + nameChar + ']*';
let regexName = new RegExp('^' + nameRegexp + '$');

let getAllMatches = function (string, regex) {
    let matches = [];
    let match = regex.exec(string);
    while (match) {
        let allmatches = [];
        allmatches.startIndex = regex.lastIndex - match[0].length;
        let len = match.length;
        for (let index = 0; index < len; index++) {
            allmatches.push(match[index]);
        }
        matches.push(allmatches);
        match = regex.exec(string);
    }
    return matches;
};

let isName = function (string) {
    let match = regexName.exec(string);
    return !(match === null || typeof match === 'undefined');
};

exports.isExist = function (v) {
    return typeof v !== 'undefined';
};

exports.isEmptyObject = function (obj) {
    return Object.keys(obj).length === 0;
};

/**
 * Copy all the properties of a into b.
 * @param {*} target
 * @param {*} a
 */
/**
 * Property names that assign through Object.prototype instead of the object.
 * Renaming keeps the value and blocks prototype pollution (CVE-2023-26920).
 * @param {string} name - Tag or attribute name about to be used as a key.
 * @returns {string} A key that does not invoke the `__proto__` setter.
 */
exports.safeKey = function (name) {
    if (name === '__proto__') {
        return '#__proto__';
    }
    return name;
};

exports.merge = function (target, a, arrayMode) {
    if (a) {
        let keys = Object.keys(a); // will return an array of own properties
        let len = keys.length; // don't make it inline
        for (let i = 0; i < len; i++) {
            if (arrayMode === 'strict') {
                target[exports.safeKey(keys[i])] = [a[keys[i]]];
            } else {
                target[exports.safeKey(keys[i])] = a[keys[i]];
            }
        }
    }
};
/* exports.merge =function (b,a){
  return Object.assign(b,a);
} */

exports.getValue = function (v) {
    if (exports.isExist(v)) {
        return v;
    }
    return '';
};

// let fakeCall = function(a) {return a;};
// let fakeCallNoReturn = function() {};

exports.buildOptions = function (options, defaultOptions, props) {
    let newOptions = {};
    if (!options) {
        return defaultOptions; // if there are not options
    }

    for (let i = 0; i < props.length; i++) {
        if (options[props[i]] !== undefined) {
            newOptions[props[i]] = options[props[i]];
        } else {
            newOptions[props[i]] = defaultOptions[props[i]];
        }
    }
    return newOptions;
};

/**
 * Check if a tag name should be treated as array
 *
 * @param tagName the node tagname
 * @param arrayMode the array mode option
 * @param parentTagName the parent tag name
 * @returns {boolean} true if node should be parsed as array
 */
exports.isTagNameInArrayMode = function (tagName, arrayMode, parentTagName) {
    if (arrayMode === false) {
        return false;
    } if (arrayMode instanceof RegExp) {
        return arrayMode.test(tagName);
    } if (typeof arrayMode === 'function') {
        return !!arrayMode(tagName, parentTagName);
    }

    return arrayMode === 'strict';
};

exports.isName = isName;
exports.getAllMatches = getAllMatches;
exports.nameRegexp = nameRegexp;
