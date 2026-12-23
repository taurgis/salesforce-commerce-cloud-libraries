'use strict';

var startsWith = require('./internal/startsWith');
var debug = require('./internal/debug.js');
var constants = require('./internal/constants.js');
var reModule = require('./internal/re.js');
var parseOptions = require('./internal/parse-options.js');
var identifiers = require('./internal/identifiers.js');

var MAX_LENGTH = constants.MAX_LENGTH;
var MAX_SAFE_INTEGER = constants.MAX_SAFE_INTEGER;
var re = reModule.safeRe;
var t = reModule.t;
var compareIdentifiers = identifiers.compareIdentifiers;

/**
 * @param {Array} prerelease - current prerelease identifiers
 * @param {string} identifier - identifier prefix to match
 * @returns {boolean} whether the prerelease starts with the identifier
 */
function isPrereleaseIdentifier(prerelease, identifier) {
    var parts = identifier.split('.');
    var i;
    if (parts.length > prerelease.length) {
        return false;
    }
    for (i = 0; i < parts.length; i++) {
        if (compareIdentifiers(prerelease[i], parts[i]) !== 0) {
            return false;
        }
    }
    return true;
}

/**
 * Parsed semantic version.
 *
 * @param {string|SemVer} version - version string or SemVer instance
 * @param {Object|boolean} options - parse options, or true for loose mode
 * @returns {SemVer} parsed version
 */
function SemVer(version, options) {
    var parsedOptions = parseOptions(options);
    var input = version;
    var match;
    if (!(this instanceof SemVer)) {
        return new SemVer(version, options);
    }
    if (input instanceof SemVer) {
        if (input.loose === !!parsedOptions.loose && input.includePrerelease === !!parsedOptions.includePrerelease) {
            return input;
        }
        input = input.version;
    } else if (typeof input !== 'string') {
        throw new TypeError('Invalid version. Must be a string. Got type "' + typeof input + '".');
    }
    if (input.length > MAX_LENGTH) {
        throw new TypeError('version is longer than ' + MAX_LENGTH + ' characters');
    }
    debug('SemVer', input, parsedOptions);
    this.options = parsedOptions;
    this.loose = !!parsedOptions.loose;
    // this isn't actually relevant for versions, but keep it so that we
    // don't run into trouble passing this.options around.
    this.includePrerelease = !!parsedOptions.includePrerelease;
    match = input.trim().match(parsedOptions.loose ? re[t.LOOSE] : re[t.FULL]);
    if (!match) {
        throw new TypeError('Invalid Version: ' + input);
    }
    this.raw = input;

    // these are actually numbers
    this.major = +match[1];
    this.minor = +match[2];
    this.patch = +match[3];
    if (this.major > MAX_SAFE_INTEGER || this.major < 0) {
        throw new TypeError('Invalid major version');
    }
    if (this.minor > MAX_SAFE_INTEGER || this.minor < 0) {
        throw new TypeError('Invalid minor version');
    }
    if (this.patch > MAX_SAFE_INTEGER || this.patch < 0) {
        throw new TypeError('Invalid patch version');
    }

    // numberify any prerelease numeric ids
    if (!match[4]) {
        this.prerelease = [];
    } else {
        this.prerelease = match[4].split('.').map(function (id) {
            var num;
            if (/^[0-9]+$/.test(id)) {
                num = +id;
                if (num >= 0 && num < MAX_SAFE_INTEGER) {
                    return num;
                }
            }
            return id;
        });
    }
    this.build = match[5] ? match[5].split('.') : [];
    this.format();
    return this;
}

/**
 * @returns {string} formatted version without build metadata
 */
SemVer.prototype.format = function format() {
    this.version = this.major + '.' + this.minor + '.' + this.patch;
    if (this.prerelease.length) {
        this.version += '-' + this.prerelease.join('.');
    }
    return this.version;
};

/**
 * @returns {string} formatted version
 */
SemVer.prototype.toString = function toString() {
    return this.version;
};

/**
 * @param {string|SemVer} other - version to compare
 * @returns {number} 1, 0, or -1
 */
SemVer.prototype.compare = function compare(other) {
    var otherVersion = other;
    debug('SemVer.compare', this.version, this.options, otherVersion);
    if (!(otherVersion instanceof SemVer)) {
        if (typeof otherVersion === 'string' && otherVersion === this.version) {
            return 0;
        }
        otherVersion = new SemVer(otherVersion, this.options);
    }
    if (otherVersion.version === this.version) {
        return 0;
    }
    return this.compareMain(otherVersion) || this.comparePre(otherVersion);
};

/**
 * @param {string|SemVer} other - version to compare
 * @returns {number} 1, 0, or -1
 */
SemVer.prototype.compareMain = function compareMain(other) {
    var otherVersion = other;
    if (!(otherVersion instanceof SemVer)) {
        otherVersion = new SemVer(otherVersion, this.options);
    }
    if (this.major < otherVersion.major) {
        return -1;
    }
    if (this.major > otherVersion.major) {
        return 1;
    }
    if (this.minor < otherVersion.minor) {
        return -1;
    }
    if (this.minor > otherVersion.minor) {
        return 1;
    }
    if (this.patch < otherVersion.patch) {
        return -1;
    }
    if (this.patch > otherVersion.patch) {
        return 1;
    }
    return 0;
};

/**
 * @param {string|SemVer} other - version to compare
 * @returns {number} 1, 0, or -1
 */
SemVer.prototype.comparePre = function comparePre(other) {
    var otherVersion = other;
    var i = 0;
    var a;
    var b;
    if (!(otherVersion instanceof SemVer)) {
        otherVersion = new SemVer(otherVersion, this.options);
    }

    // NOT having a prerelease is > having one
    if (this.prerelease.length && !otherVersion.prerelease.length) {
        return -1;
    }
    if (!this.prerelease.length && otherVersion.prerelease.length) {
        return 1;
    }
    if (!this.prerelease.length && !otherVersion.prerelease.length) {
        return 0;
    }
    do {
        a = this.prerelease[i];
        b = otherVersion.prerelease[i];
        debug('prerelease compare', i, a, b);
        if (a === undefined && b === undefined) {
            return 0;
        }
        if (b === undefined) {
            return 1;
        }
        if (a === undefined) {
            return -1;
        }
        if (a !== b) {
            return compareIdentifiers(a, b);
        }
        i++;
    } while (i > 0);
    return 0;
};

/**
 * @param {string|SemVer} other - version to compare
 * @returns {number} 1, 0, or -1
 */
SemVer.prototype.compareBuild = function compareBuild(other) {
    var otherVersion = other;
    var i = 0;
    var a;
    var b;
    if (!(otherVersion instanceof SemVer)) {
        otherVersion = new SemVer(otherVersion, this.options);
    }
    do {
        a = this.build[i];
        b = otherVersion.build[i];
        debug('build compare', i, a, b);
        if (a === undefined && b === undefined) {
            return 0;
        }
        if (b === undefined) {
            return 1;
        }
        if (a === undefined) {
            return -1;
        }
        if (a !== b) {
            return compareIdentifiers(a, b);
        }
        i++;
    } while (i > 0);
    return 0;
};

// preminor will bump the version up to the next minor release, and immediately
// down to pre-release. premajor and prepatch work the same way.
/**
 * @param {string} release - release type
 * @param {string} identifier - prerelease identifier
 * @param {*} identifierBase - prerelease base
 * @returns {SemVer} this version
 */
SemVer.prototype.inc = function inc(release, identifier, identifierBase) {
    var match;
    var base;
    var i;
    var prerelease;
    var prereleaseBase;
    if (startsWith(release, 'pre')) {
        if (!identifier && identifierBase === false) {
            throw new Error('invalid increment argument: identifier is empty');
        }
        // Avoid an invalid semver results
        if (identifier) {
            match = ('-' + identifier).match(this.options.loose ? re[t.PRERELEASELOOSE] : re[t.PRERELEASE]);
            if (!match || match[1] !== identifier) {
                throw new Error('invalid identifier: ' + identifier);
            }
        }
    }
    switch (release) {
        case 'premajor':
            this.prerelease.length = 0;
            this.patch = 0;
            this.minor = 0;
            this.major++;
            this.inc('pre', identifier, identifierBase);
            break;
        case 'preminor':
            this.prerelease.length = 0;
            this.patch = 0;
            this.minor++;
            this.inc('pre', identifier, identifierBase);
            break;
        case 'prepatch':
            // If this is already a prerelease, it will bump to the next version
            // drop any prereleases that might already exist, since they are not
            // relevant at this point.
            this.prerelease.length = 0;
            this.inc('patch', identifier, identifierBase);
            this.inc('pre', identifier, identifierBase);
            break;
        // If the input is a non-prerelease version, this acts the same as
        // prepatch.
        case 'prerelease':
            if (this.prerelease.length === 0) {
                this.inc('patch', identifier, identifierBase);
            }
            this.inc('pre', identifier, identifierBase);
            break;
        case 'release':
            if (this.prerelease.length === 0) {
                throw new Error('version ' + this.raw + ' is not a prerelease');
            }
            this.prerelease.length = 0;
            break;
        case 'major':
            // If this is a pre-major version, bump up to the same major version.
            // Otherwise increment major.
            // 1.0.0-5 bumps to 1.0.0
            // 1.1.0 bumps to 2.0.0
            if (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) {
                this.major++;
            }
            this.minor = 0;
            this.patch = 0;
            this.prerelease = [];
            break;
        case 'minor':
            // If this is a pre-minor version, bump up to the same minor version.
            // Otherwise increment minor.
            // 1.2.0-5 bumps to 1.2.0
            // 1.2.1 bumps to 1.3.0
            if (this.patch !== 0 || this.prerelease.length === 0) {
                this.minor++;
            }
            this.patch = 0;
            this.prerelease = [];
            break;
        case 'patch':
            // If this is not a pre-release version, it will increment the patch.
            // If it is a pre-release it will bump up to the same patch version.
            // 1.2.0-5 patches to 1.2.0
            // 1.2.0 patches to 1.2.1
            if (this.prerelease.length === 0) {
                this.patch++;
            }
            this.prerelease = [];
            break;
        // This probably shouldn't be used publicly.
        // 1.0.0 'pre' would become 1.0.0-0 which is the wrong direction.
        case 'pre':
            base = Number(identifierBase) ? 1 : 0;
            if (this.prerelease.length === 0) {
                this.prerelease = [base];
            } else {
                i = this.prerelease.length;
                while (--i >= 0) {
                    if (typeof this.prerelease[i] === 'number') {
                        this.prerelease[i]++;
                        i = -2;
                    }
                }
                if (i === -1) {
                    // didn't increment anything
                    if (identifier === this.prerelease.join('.') && identifierBase === false) {
                        throw new Error('invalid increment argument: identifier already exists');
                    }
                    this.prerelease.push(base);
                }
            }
            if (identifier) {
                // 1.2.0-beta.1 bumps to 1.2.0-beta.2,
                // 1.2.0-beta.fooblz or 1.2.0-beta bumps to 1.2.0-beta.0
                prerelease = [identifier, base];
                if (identifierBase === false) {
                    prerelease = [identifier];
                }
                if (isPrereleaseIdentifier(this.prerelease, identifier)) {
                    prereleaseBase = this.prerelease[identifier.split('.').length];
                    if (isNaN(prereleaseBase)) {
                        this.prerelease = prerelease;
                    }
                } else {
                    this.prerelease = prerelease;
                }
            }
            break;
        default:
            throw new Error('invalid increment argument: ' + release);
    }
    this.raw = this.format();
    if (this.build.length) {
        this.raw += '+' + this.build.join('.');
    }
    return this;
};

module.exports = SemVer;
