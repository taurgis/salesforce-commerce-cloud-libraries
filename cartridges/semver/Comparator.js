'use strict';

var startsWith = require('./internal/startsWith');
var includes = require('./internal/includes');
var parseOptions = require('./internal/parse-options.js');
var reModule = require('./internal/re.js');
var cmp = require('./cmp.js');
var debug = require('./internal/debug.js');
var SemVer = require('./SemVer.js');

var ANY = {
    semverAny: true
};
var re = reModule.safeRe;
var t = reModule.t;

/**
 * Load Range lazily so Comparator and Range can require each other.
 *
 * @returns {Function} Range constructor
 */
function getRange() {
    return require('./Range.js');
}

/**
 * A single comparator from a semantic version range.
 *
 * @param {string|Comparator} comp - comparator text or Comparator instance
 * @param {Object|boolean} options - parse options, or true for loose mode
 * @returns {Comparator} parsed comparator
 */
function Comparator(comp, options) {
    var parsedOptions = parseOptions(options);
    var input = comp;
    if (!(this instanceof Comparator)) {
        return new Comparator(comp, options);
    }
    if (input instanceof Comparator) {
        if (input.loose === !!parsedOptions.loose) {
            return input;
        }
        input = input.value;
    }
    input = input.trim().split(/\s+/).join(' ');
    debug('comparator', input, parsedOptions);
    this.options = parsedOptions;
    this.loose = !!parsedOptions.loose;
    this.parse(input);
    if (this.semver === ANY) {
        this.value = '';
    } else {
        this.value = this.operator + this.semver.version;
    }
    debug('comp', this);
    return this;
}

Object.defineProperty(Comparator, 'ANY', {
    configurable: true,
    enumerable: true,
    get: function () {
        return ANY;
    }
});

/**
 * @param {string} comp - comparator text
 * @returns {void}
 */
Comparator.prototype.parse = function parse(comp) {
    var pattern = this.options.loose ? re[t.COMPARATORLOOSE] : re[t.COMPARATOR];
    var match = comp.match(pattern);
    if (!match) {
        throw new TypeError('Invalid comparator: ' + comp);
    }
    this.operator = match[1] !== undefined ? match[1] : '';
    if (this.operator === '=') {
        this.operator = '';
    }

    // if it literally is just '>' or '' then allow anything.
    if (!match[2]) {
        this.semver = ANY;
    } else {
        this.semver = new SemVer(match[2], this.options.loose);
    }
};

/**
 * @returns {string} comparator text
 */
Comparator.prototype.toString = function toString() {
    return this.value;
};

/**
 * @param {string|SemVer} version - version to test
 * @returns {boolean} whether the version satisfies this comparator
 */
Comparator.prototype.test = function test(version) {
    var parsed = version;
    debug('Comparator.test', parsed, this.options.loose);
    if (this.semver === ANY || parsed === ANY) {
        return true;
    }
    if (typeof parsed === 'string') {
        try {
            parsed = new SemVer(parsed, this.options);
        } catch (er) {
            return false;
        }
    }
    return cmp(parsed, this.operator, this.semver, this.options);
};

/**
 * @param {Comparator} comp - other comparator
 * @param {Object|boolean} options - parse options
 * @returns {boolean} whether the comparators can both be satisfied
 */
Comparator.prototype.intersects = function intersects(comp, options) {
    var parsedOptions;
    var Range = getRange();
    if (!(comp instanceof Comparator)) {
        throw new TypeError('a Comparator is required');
    }
    if (this.operator === '') {
        if (this.value === '') {
            return true;
        }
        return new Range(comp.value, options).test(this.value);
    }
    if (comp.operator === '') {
        if (comp.value === '') {
            return true;
        }
        return new Range(this.value, options).test(comp.semver);
    }
    parsedOptions = parseOptions(options);

    // Special cases where nothing can possibly be lower
    if (parsedOptions.includePrerelease && (this.value === '<0.0.0-0' || comp.value === '<0.0.0-0')) {
        return false;
    }
    if (!parsedOptions.includePrerelease && (startsWith(this.value, '<0.0.0') || startsWith(comp.value, '<0.0.0'))) {
        return false;
    }

    // Same direction increasing (> or >=)
    if (startsWith(this.operator, '>') && startsWith(comp.operator, '>')) {
        return true;
    }
    // Same direction decreasing (< or <=)
    if (startsWith(this.operator, '<') && startsWith(comp.operator, '<')) {
        return true;
    }
    // same SemVer and both sides are inclusive (<= or >=)
    if (this.semver.version === comp.semver.version && includes(this.operator, '=') && includes(comp.operator, '=')) {
        return true;
    }
    // opposite directions less than
    if (cmp(this.semver, '<', comp.semver, parsedOptions) && startsWith(this.operator, '>') && startsWith(comp.operator, '<')) {
        return true;
    }
    // opposite directions greater than
    if (cmp(this.semver, '>', comp.semver, parsedOptions) && startsWith(this.operator, '<') && startsWith(comp.operator, '>')) {
        return true;
    }
    return false;
};

module.exports = Comparator;
