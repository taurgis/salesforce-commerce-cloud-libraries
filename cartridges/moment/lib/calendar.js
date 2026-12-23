'use strict';

var moment = require('../moment');

var I = moment.momentInternals;

var cloneWithOffset = I.cloneWithOffset;

var createLocal = I.createLocal;

var hooks = I.hooks;

var isCalendarSpec = I.isCalendarSpec;

var isFunction = I.isFunction;

var isMomentInput = I.isMomentInput;

/* moment/calendar.js */

/**
 * getCalendarFormat.
 * @param {*} myMoment - value
 * @param {*} now - value
 * @returns {*} result
 */
function getCalendarFormat(myMoment, now) {
    var diff = myMoment.diff(now, 'days', true);
    return (function () {
        if (diff < -6) {
            return ('sameElse');
        }
        return ((function () {
            if (diff < -1) {
                return ('lastWeek');
            }
            return ((function () {
                if (diff < 0) {
                    return ('lastDay');
                }
                return ((function () {
                    if (diff < 1) {
                        return ('sameDay');
                    }
                    return ((function () {
                        if (diff < 2) {
                            return ('nextDay');
                        }
                        return (diff < 7
                            ? 'nextWeek'
                            : 'sameElse');
                    }.call(this)));
                }.call(this)));
            }.call(this)));
        }.call(this)));
    }.call(this));
}

/**
 * calendar.
 * @param {*} time - value
 * @param {*} formats - value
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
    var formatInner = hooks.calendarFormat(this, sod) || 'sameElse';
    var output = formatsLocal
            && (isFunction(formatsLocal[formatInner])
                ? formatsLocal[formatInner].call(this, now)
                : formatsLocal[formatInner]);

    return this.format(
        output || this.localeData().calendar(formatInner, this, createLocal(now))
    );
}

module.exports = {
    calendar: calendar,
    getCalendarFormat: getCalendarFormat
};
