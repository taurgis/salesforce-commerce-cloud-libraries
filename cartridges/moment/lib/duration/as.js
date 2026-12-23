'use strict';

var asMilliseconds;
var asSeconds;
var asMinutes;
var asHours;
var asDays;
var asWeeks;
var asMonths;
var asQuarters;
var asYears;
var valueOf;

var daysToMonths = require('./bubble.js').daysToMonths;

var monthsToDays = require('./bubble.js').monthsToDays;

var normalizeUnits = require('../units/aliases.js').normalizeUnits;

/**
 * as.
 * @param {*} units - units value
 * @returns {*} result
 */
function as(units) {
    var unitsLocal = units;
    if (!this.isValid()) {
        return NaN;
    }
    var days;
    var months;
    var milliseconds = this.uMilliseconds;

    unitsLocal = normalizeUnits(unitsLocal);

    if (unitsLocal === 'month' || unitsLocal === 'quarter' || unitsLocal === 'year') {
        days = this.uDays + milliseconds / 864e5;
        months = this.uMonths + daysToMonths(days);
        switch (unitsLocal) {
            case 'month':
                return months;
            case 'quarter':
                return months / 3;
            case 'year':
                return months / 12;
            default:
                break;
        }
    } else {
        // handle milliseconds separately because of floating point math errors (issue #1867)
        days = this.uDays + Math.round(monthsToDays(this.uMonths));
        switch (unitsLocal) {
            case 'week':
                return days / 7 + milliseconds / 6048e5;
            case 'day':
                return days + milliseconds / 864e5;
            case 'hour':
                return days * 24 + milliseconds / 36e5;
            case 'minute':
                return days * 1440 + milliseconds / 6e4;
            case 'second':
                return days * 86400 + milliseconds / 1000;
            // Math.floor prevents floating point math errors here
            case 'millisecond':
                return Math.floor(days * 864e5) + milliseconds;
            default:
                throw new Error('Unknown unit ' + unitsLocal);
        }
    }
    return undefined;
}

/**
 * makeAs.
 * @param {*} alias - alias value
 * @returns {*} result
 */
function makeAs(alias) {
    return function () {
        return this.as(alias);
    };
}

asMilliseconds = makeAs('ms');

asSeconds = makeAs('s');

asMinutes = makeAs('m');

asHours = makeAs('h');

asDays = makeAs('d');

asWeeks = makeAs('w');

asMonths = makeAs('M');

asQuarters = makeAs('Q');

asYears = makeAs('y');

valueOf = asMilliseconds;

exports.valueOf = valueOf;
exports.as = as;
exports.asMilliseconds = asMilliseconds;
exports.asSeconds = asSeconds;
exports.asMinutes = asMinutes;
exports.asHours = asHours;
exports.asDays = asDays;
exports.asWeeks = asWeeks;
exports.asMonths = asMonths;
exports.asQuarters = asQuarters;
exports.asYears = asYears;
