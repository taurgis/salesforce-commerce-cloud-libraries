'use strict';

var normalizeUnits = require('../units/aliases.js').normalizeUnits;

var normalizeObjectUnits = require('../units/aliases.js').normalizeObjectUnits;

var getPrioritizedUnits = require('../units/priorities.js').getPrioritizedUnits;

var hooks = require('../utils/hooks.js').hooks;

var isFunction = require('../utils/is-function.js');

var isLeapYear;

var ensureUnit;

/**
 * get.
 * @param {*} mom - mom value
 * @param {*} unit - unit value
 * @returns {*} result
 */
function get(mom, unit) {
    if (!mom.isValid()) {
        return NaN;
    }

    var d = mom.uD;
    var isUTC = mom.uIsUTC;

    switch (unit) {
        case 'Milliseconds':
            return isUTC ? d.getUTCMilliseconds() : d.getMilliseconds();
        case 'Seconds':
            return isUTC ? d.getUTCSeconds() : d.getSeconds();
        case 'Minutes':
            return isUTC ? d.getUTCMinutes() : d.getMinutes();
        case 'Hours':
            return isUTC ? d.getUTCHours() : d.getHours();
        case 'Date':
            return isUTC ? d.getUTCDate() : d.getDate();
        case 'Day':
            return isUTC ? d.getUTCDay() : d.getDay();
        case 'Month':
            return isUTC ? d.getUTCMonth() : d.getMonth();
        case 'FullYear':
            return isUTC ? d.getUTCFullYear() : d.getFullYear();
        default:
            return NaN; // Just in case
    }
}

/**
 * set.
 * @param {*} mom - mom value
 * @param {*} unit - unit value
 * @param {*} value - value value
 * @returns {*} result
 */
function set(mom, unit, value) {
    var d; var isUTC; var year; var month; var
        date;

    if (!mom.isValid() || isNaN(value)) {
        return undefined;
    }

    d = mom.uD;
    isUTC = mom.uIsUTC;

    switch (unit) {
        case 'Milliseconds':
            if (isUTC) {
                d.setUTCMilliseconds(value);
            } else {
                d.setMilliseconds(value);
            }
            return undefined;
        case 'Seconds':
            if (isUTC) {
                d.setUTCSeconds(value);
            } else {
                d.setSeconds(value);
            }
            return undefined;
        case 'Minutes':
            if (isUTC) {
                d.setUTCMinutes(value);
            } else {
                d.setMinutes(value);
            }
            return undefined;
        case 'Hours':
            if (isUTC) {
                d.setUTCHours(value);
            } else {
                d.setHours(value);
            }
            return undefined;
        case 'Date':
            if (isUTC) {
                d.setUTCDate(value);
            } else {
                d.setDate(value);
            }
            return undefined;
        // case 'Day': // Not real
        //    return void (isUTC ? d.setUTCDay(value) : d.setDay(value));
        // case 'Month': // Not used because we need to pass two variables
        //     return void (isUTC ? d.setUTCMonth(value) : d.setMonth(value));
        case 'FullYear':
            break; // See below ...
        default:
            return undefined; // Just in case
    }

    year = value;
    month = mom.month();
    date = mom.date();
    date = date === 29 && month === 1 && !isLeapYear(year) ? 28 : date;
    if (isUTC) {
        d.setUTCFullYear(year, month, date);
    } else {
        d.setFullYear(year, month, date);
    }
    return undefined;
}

/**
 * makeGetSet.
 * @param {*} unit - unit value
 * @param {*} keepTime - keepTime value
 * @returns {*} result
 */
function makeGetSet(unit, keepTime) {
    return function (value) {
        if (value != null) {
            set(this, unit, value);
            hooks.updateOffset(this, keepTime);
            return this;
        }
        return get(this, unit);
    };
}

// MOMENTS

/**
 * stringGet.
 * @param {*} units - units value
 * @returns {*} result
 */
function stringGet(units) {
    var unitsLocal = units;
    ensureUnit(unitsLocal);
    unitsLocal = normalizeUnits(unitsLocal);
    if (isFunction(this[unitsLocal])) {
        return this[unitsLocal]();
    }
    return this;
}

/**
 * stringSet.
 * @param {*} units - units value
 * @param {*} value - value value
 * @returns {*} result
 */
function stringSet(units, value) {
    var unitsLocal = units;
    ensureUnit(unitsLocal);
    if (typeof unitsLocal === 'object') {
        unitsLocal = normalizeObjectUnits(unitsLocal);
        var prioritized = getPrioritizedUnits(unitsLocal);
        var i;
        var prioritizedLen = prioritized.length;
        for (i = 0; i < prioritizedLen; i++) {
            this[prioritized[i].unit](unitsLocal[prioritized[i].unit]);
        }
    } else {
        unitsLocal = normalizeUnits(unitsLocal);
        if (isFunction(this[unitsLocal])) {
            return this[unitsLocal](value);
        }
    }
    return this;
}

exports.makeGetSet = makeGetSet;
exports.get = get;
exports.set = set;
exports.stringGet = stringGet;
exports.stringSet = stringSet;

isLeapYear = require('../units/year.js').isLeapYear;

ensureUnit = require('../optional.js').ensureUnit;

exports.makeGetSet = makeGetSet;
exports.get = get;
exports.set = set;
exports.stringGet = stringGet;
exports.stringSet = stringSet;
