'use strict';

var createLocal = require('../create/local.js').createLocal;

var cloneWithOffset = require('../units/offset.js').cloneWithOffset;

var isFunction = require('../utils/is-function.js');

var hooks = require('../utils/hooks.js').hooks;

var isMomentInput = require('../utils/is-moment-input.js').isMomentInput;

var isCalendarSpec = require('../utils/is-calendar-spec.js');

/**
 * getCalendarFormat.
 * @param {*} myMoment - myMoment value
 * @param {*} now - now value
 * @returns {*} result
 */
function getCalendarFormat(myMoment, now) {
    var diff = myMoment.diff(now, 'days', true);
    return (function () {
        if (diff < -6) {
            return ('sameElse');
        }
        if (diff < -1) {
            return ('lastWeek');
        }
        if (diff < 0) {
            return ('lastDay');
        }
        if (diff < 1) {
            return ('sameDay');
        }
        if (diff < 2) {
            return ('nextDay');
        }
        if (diff < 7) {
            return ('nextWeek');
        }
        return ('sameElse');
    }.call(this));
}

/**
 * calendar.
 * @param {*} time - time value
 * @param {*} formats - formats value
 * @returns {*} result
 */
function calendar(time, formats) {
    var timeLocal = time;
    var formatsLocal = formats;
    // Support for single parameter, formats only overload to the calendar function
    if (arguments.length === 1) {
        if (!arguments[0]) {
            timeLocal = undefined;
            formatsLocal = undefined;
        } else if (isMomentInput(arguments[0])) {
            timeLocal = arguments[0];
            formatsLocal = undefined;
        } else if (isCalendarSpec(arguments[0])) {
            formatsLocal = arguments[0];
            timeLocal = undefined;
        }
    }
    // We want to compare the start of today, vs this.
    // Getting start-of-today depends on whether we're local/utc/offset or not.
    var now = timeLocal || createLocal();
    var sod = cloneWithOffset(now, this).startOf('day');
    var format = hooks.calendarFormat(this, sod) || 'sameElse';
    var output = formatsLocal
            && (isFunction(formatsLocal[format])
                ? formatsLocal[format].call(this, now)
                : formatsLocal[format]);

    return this.format(
        output || this.localeData().calendar(format, this, createLocal(now))
    );
}

exports.getCalendarFormat = getCalendarFormat;

exports.calendar = calendar;
