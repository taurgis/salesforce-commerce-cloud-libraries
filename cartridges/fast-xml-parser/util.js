'use strict';

var getAllMatches = function (string, regex) {
    var matches = [];
    let match = regex.exec(string);
    while (match) {
        var allmatches = [];
        var len = match.length;
        for (let index = 0; index < len; index++) {
            allmatches.push(match[index]);
        }
        matches.push(allmatches);
        match = regex.exec(string);
    }
    return matches;
};

var doesMatch = function (string, regex) {
    var match = regex.exec(string);
    return !(match === null || typeof match === 'undefined');
};

var doesNotMatch = function (string, regex) {
    return !doesMatch(string, regex);
};

exports.isExist = function (v) {
    return typeof v !== 'undefined';
};

exports.isEmptyObject = function (obj) {
    return Object.keys(obj).length === 0;
};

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

/**
 * Copy all the properties of a into b.
 * @param {*} target
 * @param {*} a
 */
exports.merge = function (target, a) {
    if (a) {
        var keys = Object.keys(a); // will return an array of own properties
        var len = keys.length; // don't make it inline
        for (let i = 0; i < len; i++) {
            target[exports.safeKey(keys[i])] = a[keys[i]];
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

// var fakeCall = function(a) {return a;};
// var fakeCallNoReturn = function() {};

exports.buildOptions = function (options, defaultOptions, props) {
    var newOptions = {};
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

exports.doesMatch = doesMatch;
exports.doesNotMatch = doesNotMatch;
exports.getAllMatches = getAllMatches;
