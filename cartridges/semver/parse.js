'use strict';

var SemVer = require('./SemVer.js');

/**
 * Parse a version, returning null when it is invalid.
 *
 * @param {string|SemVer} version - version to parse
 * @param {Object|boolean} options - parse options, or true for loose mode
 * @param {boolean} throwErrors - throw instead of returning null
 * @returns {SemVer|null} parsed version, or null
 */
function parse(version, options, throwErrors) {
    var shouldThrow = throwErrors === undefined ? false : throwErrors;
    if (version instanceof SemVer) {
        return version;
    }
    try {
        return new SemVer(version, options);
    } catch (er) {
        if (!shouldThrow) {
            return null;
        }
        throw er;
    }
}

module.exports = parse;
