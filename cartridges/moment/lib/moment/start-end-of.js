'use strict';

var MS_PER_SECOND;
var MS_PER_MINUTE;
var MS_PER_HOUR;
var MS_PER_400_YEARS;

var normalizeUnits = require('../units/aliases.js').normalizeUnits;

var hooks = require('../utils/hooks.js').hooks;

// actual modulo - handles negative numbers (for dates before 1970):
/**
 * mod.
 * @param {*} dividend - dividend value
 * @param {*} divisor - divisor value
 * @returns {*} result
 */
function mod(dividend, divisor) {
    return ((dividend % divisor) + divisor) % divisor;
}

/**
 * localStartOfDate.
 * @param {*} y - y value
 * @param {*} m - m value
 * @param {*} d - d value
 * @returns {*} result
 */
function localStartOfDate(y, m, d) {
    // the date constructor remaps years 0-99 to 1900-1999
    if (y < 100 && y >= 0) {
        // preserve leap years using a full 400 year cycle, then reset
        return new Date(y + 400, m, d) - MS_PER_400_YEARS;
    }
    return new Date(y, m, d).valueOf();
}

/**
 * utcStartOfDate.
 * @param {*} y - y value
 * @param {*} m - m value
 * @param {*} d - d value
 * @returns {*} result
 */
function utcStartOfDate(y, m, d) {
    // Date.UTC remaps years 0-99 to 1900-1999
    if (y < 100 && y >= 0) {
        // preserve leap years using a full 400 year cycle, then reset
        return Date.UTC(y + 400, m, d) - MS_PER_400_YEARS;
    }
    return Date.UTC(y, m, d);
}

/**
 * startOf.
 * @param {*} units - units value
 * @returns {*} result
 */
function startOf(units) {
    var unitsLocal = units;
    var time; var
        startOfDate;
    unitsLocal = normalizeUnits(unitsLocal);
    if (unitsLocal === undefined || unitsLocal === 'millisecond' || !this.isValid()) {
        return this;
    }

    startOfDate = this.uIsUTC ? utcStartOfDate : localStartOfDate;

    switch (unitsLocal) {
        case 'year':
            time = startOfDate(this.year(), 0, 1);
            break;
        case 'quarter':
            time = startOfDate(
                this.year(),
                this.month() - (this.month() % 3),
                1
            );
            break;
        case 'month':
            time = startOfDate(this.year(), this.month(), 1);
            break;
        case 'week':
            time = startOfDate(
                this.year(),
                this.month(),
                this.date() - this.weekday()
            );
            break;
        case 'isoWeek':
            time = startOfDate(
                this.year(),
                this.month(),
                this.date() - (this.isoWeekday() - 1)
            );
            break;
        case 'day':
        case 'date':
            time = startOfDate(this.year(), this.month(), this.date());
            break;
        case 'hour':
            time = this.uD.valueOf();
            time -= mod(
                time + (this.uIsUTC ? 0 : this.utcOffset() * MS_PER_MINUTE),
                MS_PER_HOUR
            );
            break;
        case 'minute':
            time = this.uD.valueOf();
            time -= mod(time, MS_PER_MINUTE);
            break;
        case 'second':
            time = this.uD.valueOf();
            time -= mod(time, MS_PER_SECOND);
            break;
        default:
            break;
    }

    this.uD.setTime(time);
    hooks.updateOffset(this, true);
    return this;
}

/**
 * endOf.
 * @param {*} units - units value
 * @returns {*} result
 */
function endOf(units) {
    var unitsLocal = units;
    var time; var
        startOfDate;
    unitsLocal = normalizeUnits(unitsLocal);
    if (unitsLocal === undefined || unitsLocal === 'millisecond' || !this.isValid()) {
        return this;
    }

    startOfDate = this.uIsUTC ? utcStartOfDate : localStartOfDate;

    switch (unitsLocal) {
        case 'year':
            time = startOfDate(this.year() + 1, 0, 1) - 1;
            break;
        case 'quarter':
            time = startOfDate(
                this.year(),
                this.month() - (this.month() % 3) + 3,
                1
            ) - 1;
            break;
        case 'month':
            time = startOfDate(this.year(), this.month() + 1, 1) - 1;
            break;
        case 'week':
            time = startOfDate(
                this.year(),
                this.month(),
                this.date() - this.weekday() + 7
            ) - 1;
            break;
        case 'isoWeek':
            time = startOfDate(
                this.year(),
                this.month(),
                this.date() - (this.isoWeekday() - 1) + 7
            ) - 1;
            break;
        case 'day':
        case 'date':
            time = startOfDate(this.year(), this.month(), this.date() + 1) - 1;
            break;
        case 'hour':
            time = this.uD.valueOf();
            time
                += MS_PER_HOUR
                - mod(
                    time + (this.uIsUTC ? 0 : this.utcOffset() * MS_PER_MINUTE),
                    MS_PER_HOUR
                )
                - 1;
            break;
        case 'minute':
            time = this.uD.valueOf();
            time += MS_PER_MINUTE - mod(time, MS_PER_MINUTE) - 1;
            break;
        case 'second':
            time = this.uD.valueOf();
            time += MS_PER_SECOND - mod(time, MS_PER_SECOND) - 1;
            break;
        default:
            break;
    }

    this.uD.setTime(time);
    hooks.updateOffset(this, true);
    return this;
}

MS_PER_SECOND = 1000;

MS_PER_MINUTE = 60 * MS_PER_SECOND;

MS_PER_HOUR = 60 * MS_PER_MINUTE;

MS_PER_400_YEARS = (365 * 400 + 97) * 24 * MS_PER_HOUR;

exports.startOf = startOf;
exports.endOf = endOf;
