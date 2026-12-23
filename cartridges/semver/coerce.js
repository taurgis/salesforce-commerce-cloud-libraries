'use strict';

var SemVer = require('./SemVer.js');
var parse = require('./parse.js');
var reModule = require('./internal/re.js');

var re = reModule.safeRe;
var t = reModule.t;

/**
 * Coerce a string into a semantic version.
 *
 * @param {string|number|SemVer} version - value to coerce
 * @param {Object} options - coerce options
 * @returns {SemVer|null} coerced version, or null
 */
function coerce(version, options) {
    var input = version;
    var parsedOptions = options || {};
    var match = null;
    var coerceRtlRegex;
    var next;
    var major;
    var minor;
    var patch;
    var prerelease;
    var build;
    if (input instanceof SemVer) {
        return input;
    }
    if (typeof input === 'number') {
        input = String(input);
    }
    if (typeof input !== 'string') {
        return null;
    }
    if (!parsedOptions.rtl) {
        match = input.match(parsedOptions.includePrerelease ? re[t.COERCEFULL] : re[t.COERCE]);
    } else {
        coerceRtlRegex = parsedOptions.includePrerelease ? re[t.COERCERTLFULL] : re[t.COERCERTL];
        next = coerceRtlRegex.exec(input);
        while (next && (!match || match.index + match[0].length !== input.length)) {
            if (!match || next.index + next[0].length !== match.index + match[0].length) {
                match = next;
            }
            coerceRtlRegex.lastIndex = next.index + next[1].length + next[2].length;
            next = coerceRtlRegex.exec(input);
        }
        coerceRtlRegex.lastIndex = -1;
    }
    if (match === null) {
        return null;
    }
    major = match[2];
    minor = match[3] || '0';
    patch = match[4] || '0';
    prerelease = parsedOptions.includePrerelease && match[5] ? '-' + match[5] : '';
    build = parsedOptions.includePrerelease && match[6] ? '+' + match[6] : '';
    return parse(major + '.' + minor + '.' + patch + prerelease + build, parsedOptions);
}

module.exports = coerce;
