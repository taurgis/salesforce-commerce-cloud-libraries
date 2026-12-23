'use strict';

var startsWith = require('./internal/startsWith');
var includes = require('./internal/includes');
var parse = require('./parse.js');
var constants = require('./internal/constants.js');
var SemVer = require('./SemVer.js');

/**
 * @param {string} type - release type
 * @returns {boolean} whether the type is a prerelease truncation
 */
function isPrerelease(type) {
    return startsWith(type, 'pre');
}

/**
 * @param {string|SemVer} version - version to clone
 * @param {Object|boolean} options - parse options
 * @returns {SemVer|null} parsed clone
 */
function cloneInputVersion(version, options) {
    var versionStringToParse = version instanceof SemVer ? version.version : version;
    return parse(versionStringToParse, options);
}

/**
 * @param {SemVer} version - parsed version, mutated in place
 * @param {string} truncation - release type
 * @returns {string} truncated version
 */
function doTruncation(version, truncation) {
    var parsed = version;
    if (isPrerelease(truncation)) {
        return parsed.version;
    }
    parsed.prerelease = [];
    switch (truncation) {
        case 'major':
            parsed.minor = 0;
            parsed.patch = 0;
            break;
        case 'minor':
            parsed.patch = 0;
            break;
        case 'patch':
        case 'prepatch':
        case 'preminor':
        case 'premajor':
        case 'prerelease':
            break;
        default:
            break;
    }
    return parsed.format();
}

/**
 * Truncate a version to a release type.
 *
 * @param {string|SemVer} version - version to truncate
 * @param {string} truncation - release type
 * @param {Object|boolean} options - parse options, or true for loose mode
 * @returns {string|null} truncated version, or null
 */
function truncate(version, truncation, options) {
    var clonedVersion;
    if (!includes(constants.RELEASE_TYPES, truncation)) {
        return null;
    }
    clonedVersion = cloneInputVersion(version, options);
    return clonedVersion && doTruncation(clonedVersion, truncation);
}

module.exports = truncate;
