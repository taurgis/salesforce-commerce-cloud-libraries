'use strict';

var hooks = require('../utils/hooks.js').hooks;

var createDate = require('./date-from-array.js').createDate;

var createUTCDate = require('./date-from-array.js').createUTCDate;

var YEAR = require('../units/constants.js').YEAR;

var MONTH = require('../units/constants.js').MONTH;

var DATE = require('../units/constants.js').DATE;

var HOUR = require('../units/constants.js').HOUR;

var MINUTE = require('../units/constants.js').MINUTE;

var SECOND = require('../units/constants.js').SECOND;

var MILLISECOND = require('../units/constants.js').MILLISECOND;

var defaults = require('../utils/defaults.js');

var getParsingFlags = require('./parsing-flags.js');

var daysInYear;

var loadWeek;

var createLocal;

/**
 * currentDateArray.
 * @param {*} config - config value
 * @param {*} now - now value
 * @param {*} forWeek - forWeek value
 * @returns {*} result
 */
function currentDateArray(config, now, forWeek) {
    var configLocal = config;
    var hadWeekContext = Object.prototype.hasOwnProperty.call(
        configLocal,
        'uIsDefaultDatePartsForWeek'
    );
    var weekContext = configLocal.uIsDefaultDatePartsForWeek;

    // hooks is actually the exported moment object
    configLocal.uIsDefaultDatePartsForWeek = !!forWeek;
    try {
        return hooks.uGetDefaultDateParts.call(hooks, configLocal, now, forWeek);
    } finally {
        if (hadWeekContext) {
            configLocal.uIsDefaultDatePartsForWeek = weekContext;
        } else {
            delete configLocal.uIsDefaultDatePartsForWeek;
        }
    }
}

/**
 * currentDateNow.
 * @param {*} config - config value
 * @returns {*} result
 */
function currentDateNow(config) {
    var now = config.uDefaultDatePartsNow;

    if (!now) {
        return hooks.now();
    }
    if (!now.hasValue) {
        now.value = hooks.now();
        now.hasValue = true;
    }
    return now.value;
}

// Internal hook for extensions that supply omitted calendar fields.
/**
 * getDefaultDateParts.
 * @param {*} config - config value
 * @param {*} now - now value
 * @param {*} forWeek - forWeek value
 * @returns {*} result
 */
function getDefaultDateParts(config, now, forWeek) {
    var useWeekDefaults = forWeek || config.uIsDefaultDatePartsForWeek;
    var nowValue = useWeekDefaults ? createLocal(now) : new Date(now);
    if (useWeekDefaults) {
        return [nowValue.year(), nowValue.month(), nowValue.date()];
    }
    if (config.uUseUTC) {
        return [
            nowValue.getUTCFullYear(),
            nowValue.getUTCMonth(),
            nowValue.getUTCDate()
        ];
    }
    return [nowValue.getFullYear(), nowValue.getMonth(), nowValue.getDate()];
}

// convert an array to a date.
// the array should mirror the parameters below
// note: all values past the year are optional and will default to the lowest possible value.
// [year, month, day , hour, minute, second, millisecond]
/**
 * dayOfYearFromWeekInfo.
 * @param {*} config - config value
 * @param {*} currentDate - currentDate value
 */
function dayOfYearFromWeekInfo(config, currentDate) {
    var configLocal = config;
    var w; var weekYear; var week; var weekday; var dow; var doy; var temp; var weekdayOverflow; var
        curWeek;

    var weekOfYearFromDate;
    var weeksInYear;
    var dayOfYearFromWeeks;
    loadWeek();
    weekOfYearFromDate = require('../units/week-calendar-utils.js').weekOfYearFromDate;
    weeksInYear = require('../units/week-calendar-utils.js').weeksInYear;
    dayOfYearFromWeeks = require('../units/week-calendar-utils.js').dayOfYearFromWeeks;

    w = configLocal.uW;
    if (w.GG != null || w.W != null || w.E != null) {
        dow = 1;
        doy = 4;

        // TODO: We need to take the current isoWeekYear, but that depends on
        // how we interpret now (local, utc, fixed offset). So create
        // a now version of current config (take local/utc/offset flags, and
        // create now).
        weekYear = defaults(
            w.GG,
            configLocal.uA[YEAR],
            weekOfYearFromDate(
                currentDate[YEAR],
                currentDate[MONTH],
                currentDate[DATE],
                1,
                4
            ).year
        );
        week = defaults(w.W, 1);
        weekday = defaults(w.E, 1);
        if (weekday < 1 || weekday > 7) {
            weekdayOverflow = true;
        }
    } else {
        dow = configLocal.uLocale.uWeek.dow;
        doy = configLocal.uLocale.uWeek.doy;

        curWeek = weekOfYearFromDate(
            currentDate[YEAR],
            currentDate[MONTH],
            currentDate[DATE],
            dow,
            doy
        );

        weekYear = defaults(w.gg, configLocal.uA[YEAR], curWeek.year);

        // Default to current week.
        week = defaults(w.w, curWeek.week);

        if (w.d != null) {
            // weekday -- low day numbers are considered next week
            weekday = w.d;
            if (weekday < 0 || weekday > 6) {
                weekdayOverflow = true;
            }
        } else if (w.e != null) {
            // local weekday -- counting starts from beginning of week
            weekday = w.e + dow;
            if (w.e < 0 || w.e > 6) {
                weekdayOverflow = true;
            }
        } else {
            // default to beginning of week
            weekday = dow;
        }
    }
    if (week < 1 || week > weeksInYear(weekYear, dow, doy)) {
        getParsingFlags(configLocal).uOverflowWeeks = true;
    } else if (weekdayOverflow != null) {
        getParsingFlags(configLocal).uOverflowWeekday = true;
    } else {
        temp = dayOfYearFromWeeks(weekYear, week, weekday, dow, doy);
        configLocal.uA[YEAR] = temp.year;
        configLocal.uDayOfYear = temp.dayOfYear;
    }
}

/**
 * configFromArray.
 * @param {*} config - config value
 */
function configFromArray(config) {
    var configLocal = config;
    var i;
    var date;
    var input = [];
    var now;
    var currentDate;
    var expectedWeekday;
    var yearToUse;
    var dateIsDefaulted;

    if (configLocal.uD) {
        return;
    }

    if (
        configLocal.uA[YEAR] == null
        || configLocal.uA[MONTH] == null
        || configLocal.uA[DATE] == null
    ) {
        now = currentDateNow(configLocal);
        currentDate = currentDateArray(configLocal, now);
    }

    // compute day of the year from weeks and weekdays
    if (configLocal.uW && configLocal.uA[DATE] == null && configLocal.uA[MONTH] == null) {
        dayOfYearFromWeekInfo(configLocal, currentDateArray(configLocal, now, true));
    }

    // if the day of the year is set, figure out what it is
    if (configLocal.uDayOfYear != null) {
        yearToUse = configLocal.uA[YEAR] != null ? configLocal.uA[YEAR] : currentDate[YEAR];

        if (
            configLocal.uDayOfYear > daysInYear(yearToUse)
            || configLocal.uDayOfYear === 0
        ) {
            getParsingFlags(configLocal).uOverflowDayOfYear = true;
        }

        date = createUTCDate(yearToUse, 0, configLocal.uDayOfYear);
        configLocal.uA[MONTH] = date.getUTCMonth();
        configLocal.uA[DATE] = date.getUTCDate();
    }

    dateIsDefaulted = configLocal.uA[YEAR] == null
        || configLocal.uA[MONTH] == null
        || configLocal.uA[DATE] == null;

    // Default to current date.
    // * if no year, month, day of month are given, default to today
    // * if day of month is given, default month and year
    // * if month is given, default only year
    // * if year is given, don't default anything
    for (i = 0; i < 3 && configLocal.uA[i] == null; ++i) {
        configLocal.uA[i] = input[i] = currentDate[i];
    }

    // Zero out whatever was not defaulted, including time
    for (; i < 7; i++) {
        if (configLocal.uA[i] == null) {
            configLocal.uA[i] = i === 2 ? 1 : 0;
        }
        input[i] = configLocal.uA[i];
    }

    // Check for 24:00:00.000
    if (
        configLocal.uA[HOUR] === 24
        && configLocal.uA[MINUTE] === 0
        && configLocal.uA[SECOND] === 0
        && configLocal.uA[MILLISECOND] === 0
    ) {
        configLocal.uNextDay = true;
        configLocal.uA[HOUR] = 0;
    }

    configLocal.uD = (configLocal.uUseUTC ? createUTCDate : createDate).apply(
        null,
        input
    );
    expectedWeekday = configLocal.uUseUTC
        ? configLocal.uD.getUTCDay()
        : configLocal.uD.getDay();

    // Apply timezone offset from input. The actual utcOffset can be changed
    // with parseZone.
    if (configLocal.uTzm != null) {
        configLocal.uD.setUTCMinutes(configLocal.uD.getUTCMinutes() - configLocal.uTzm);
    }

    if (configLocal.uNextDay) {
        configLocal.uA[HOUR] = 24;
    }

    // check for mismatching day of week
    if (
        configLocal.uW
        && typeof configLocal.uW.d !== 'undefined'
        && !dateIsDefaulted
        && configLocal.uW.d !== expectedWeekday
    ) {
        getParsingFlags(configLocal).weekdayMismatch = true;
    }
}

daysInYear = require('../units/year.js').daysInYear;

loadWeek = require('../optional.js').loadWeek;

createLocal = require('./local.js').createLocal;

hooks.uGetDefaultDateParts = getDefaultDateParts;

exports.configFromArray = configFromArray;
