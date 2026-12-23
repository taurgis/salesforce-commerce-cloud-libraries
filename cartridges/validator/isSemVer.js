'use strict';

var assertString = require('./lib/util/assertString');
var multilineRegexp = require('./lib/util/multilineRegex');

/**
 * Regular Expression to match
 * semantic versioning (SemVer)
 * built from multi-line, multi-parts regexp
 * Reference: https://semver.org/
 */
var semanticVersioningRegex = multilineRegexp(['^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)', '(?:-((?:0|[1-9]\\d*|\\d*[a-z-][0-9a-z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[a-z-][0-9a-z-]*))*))', '?(?:\\+([0-9a-z-]+(?:\\.[0-9a-z-]+)*))?$'], 'i');
/**
 * isSemVer.
 *
 * @param {*} str - str value
 * @returns {*} Result of isSemVer
 */
function isSemVer(str) {
    assertString(str);
    return semanticVersioningRegex.test(str);
}
module.exports = isSemVer;
