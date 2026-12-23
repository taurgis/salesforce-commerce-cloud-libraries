'use strict';

var SemVer = require('./SemVer.js');

/**
 * Increment a version.
 *
 * @param {string|SemVer} version - version to increment
 * @param {string} release - release type
 * @param {Object|boolean|string} options - parse options, or the identifier
 * @param {string} identifier - prerelease identifier
 * @param {*} identifierBase - prerelease base
 * @returns {string|null} incremented version, or null
 */
function inc(version, release, options, identifier, identifierBase) {
    var parsedOptions = options;
    var parsedIdentifier = identifier;
    var parsedBase = identifierBase;
    var input = version instanceof SemVer ? version.version : version;
    if (typeof parsedOptions === 'string') {
        parsedBase = parsedIdentifier;
        parsedIdentifier = parsedOptions;
        parsedOptions = undefined;
    }
    try {
        return new SemVer(input, parsedOptions).inc(release, parsedIdentifier, parsedBase).version;
    } catch (er) {
        return null;
    }
}

module.exports = inc;
