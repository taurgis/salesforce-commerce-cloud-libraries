'use strict';

var YEAR = require('../units/constants.js').YEAR;

var MONTH = require('../units/constants.js').MONTH;

var DATE = require('../units/constants.js').DATE;

var HOUR = require('../units/constants.js').HOUR;

var MINUTE = require('../units/constants.js').MINUTE;

var SECOND = require('../units/constants.js').SECOND;

var MILLISECOND = require('../units/constants.js').MILLISECOND;

var WEEK = require('../units/constants.js').WEEK;

var WEEKDAY = require('../units/constants.js').WEEKDAY;

var getParsingFlags = require('../create/parsing-flags.js');

var daysInMonth;

/**
 * checkOverflow.
 * @param {*} m - m value
 * @returns {*} result
 */
function checkOverflow(m) {
    var overflow;
    var a = m.uA;

    if (a && getParsingFlags(m).overflow === -2) {
        overflow = (function () {
            if (a[MONTH] < 0 || a[MONTH] > 11) {
                return (MONTH);
            }
            if (a[DATE] < 1 || a[DATE] > daysInMonth(a[YEAR], a[MONTH])) {
                return (DATE);
            }
            if (a[HOUR] < 0
                      || a[HOUR] > 24
                      || (a[HOUR] === 24
                          && (a[MINUTE] !== 0
                              || a[SECOND] !== 0
                              || a[MILLISECOND] !== 0))) {
                return (HOUR);
            }
            if (a[MINUTE] < 0 || a[MINUTE] > 59) {
                return (MINUTE);
            }
            if (a[SECOND] < 0 || a[SECOND] > 59) {
                return (SECOND);
            }
            if (a[MILLISECOND] < 0 || a[MILLISECOND] > 999) {
                return (MILLISECOND);
            }
            return (-1);
        }.call(this));

        if (
            getParsingFlags(m).uOverflowDayOfYear
            && (overflow < YEAR || overflow > DATE)
        ) {
            overflow = DATE;
        }
        if (getParsingFlags(m).uOverflowWeeks && overflow === -1) {
            overflow = WEEK;
        }
        if (getParsingFlags(m).uOverflowWeekday && overflow === -1) {
            overflow = WEEKDAY;
        }

        getParsingFlags(m).overflow = overflow;
    }

    return m;
}

module.exports = checkOverflow;

daysInMonth = require('../units/month.js').daysInMonth;

module.exports = checkOverflow;
