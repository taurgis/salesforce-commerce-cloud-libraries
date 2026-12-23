'use strict';

var createUTCDate = require('../create/date-from-array.js').createUTCDate;

var daysInYear;

// start-of-first-week - start-of-year
/**
 * firstWeekOffset.
 * @param {*} year - year value
 * @param {*} dow - dow value
 * @param {*} doy - doy value
 * @returns {*} result
 */
function firstWeekOffset(year, dow, doy) {
    var // first-week day -- which january is always in the first week (4 for iso, 1 for other)
        fwd = 7 + dow - doy;
        // first-week day local weekday -- which local weekday is fwd
    var fwdlw = (7 + createUTCDate(year, 0, fwd).getUTCDay() - dow) % 7;

    return -fwdlw + fwd - 1;
}

// https://en.wikipedia.org/wiki/ISO_week_date#Calculating_a_date_given_the_year.2C_week_number_and_weekday
/**
 * dayOfYearFromWeeks.
 * @param {*} year - year value
 * @param {*} week - week value
 * @param {*} weekday - weekday value
 * @param {*} dow - dow value
 * @param {*} doy - doy value
 * @returns {*} result
 */
function dayOfYearFromWeeks(year, week, weekday, dow, doy) {
    var localWeekday = (7 + weekday - dow) % 7;
    var weekOffset = firstWeekOffset(year, dow, doy);
    var dayOfYear = 1 + 7 * (week - 1) + localWeekday + weekOffset;
    var resYear;
    var resDayOfYear;

    if (dayOfYear <= 0) {
        resYear = year - 1;
        resDayOfYear = daysInYear(resYear) + dayOfYear;
    } else if (dayOfYear > daysInYear(year)) {
        resYear = year + 1;
        resDayOfYear = dayOfYear - daysInYear(year);
    } else {
        resYear = year;
        resDayOfYear = dayOfYear;
    }

    return {
        year: resYear,
        dayOfYear: resDayOfYear
    };
}

/**
 * weeksInYear.
 * @param {*} year - year value
 * @param {*} dow - dow value
 * @param {*} doy - doy value
 * @returns {*} result
 */
function weeksInYear(year, dow, doy) {
    var weekOffset = firstWeekOffset(year, dow, doy);
    var weekOffsetNext = firstWeekOffset(year + 1, dow, doy);
    return (daysInYear(year) - weekOffset + weekOffsetNext) / 7;
}

/**
 * weekOfYearFromDayOfYear.
 * @param {*} year - year value
 * @param {*} dayOfYear - dayOfYear value
 * @param {*} dow - dow value
 * @param {*} doy - doy value
 * @returns {*} result
 */
function weekOfYearFromDayOfYear(year, dayOfYear, dow, doy) {
    var weekOffset = firstWeekOffset(year, dow, doy);
    var week = Math.floor((dayOfYear - weekOffset - 1) / 7) + 1;
    var resWeek;
    var resYear;

    if (week < 1) {
        resYear = year - 1;
        resWeek = week + weeksInYear(resYear, dow, doy);
    } else if (week > weeksInYear(year, dow, doy)) {
        resWeek = week - weeksInYear(year, dow, doy);
        resYear = year + 1;
    } else {
        resYear = year;
        resWeek = week;
    }

    return {
        week: resWeek,
        year: resYear
    };
}

/**
 * weekOfYear.
 * @param {*} mom - mom value
 * @param {*} dow - dow value
 * @param {*} doy - doy value
 * @returns {*} result
 */
function weekOfYear(mom, dow, doy) {
    return weekOfYearFromDayOfYear(mom.year(), mom.dayOfYear(), dow, doy);
}

/**
 * weekOfYearFromDate.
 * @param {*} year - year value
 * @param {*} month - month value
 * @param {*} date - date value
 * @param {*} dow - dow value
 * @param {*} doy - doy value
 * @returns {*} result
 */
function weekOfYearFromDate(year, month, date, dow, doy) {
    var dayOfYear = Math.round(
        (createUTCDate(year, month, date) - createUTCDate(year, 0, 1))
                / 864e5
    ) + 1;

    return weekOfYearFromDayOfYear(year, dayOfYear, dow, doy);
}

exports.dayOfYearFromWeeks = dayOfYearFromWeeks;
exports.weekOfYear = weekOfYear;
exports.weekOfYearFromDate = weekOfYearFromDate;
exports.weeksInYear = weeksInYear;

daysInYear = require('./year.js').daysInYear;

exports.dayOfYearFromWeeks = dayOfYearFromWeeks;
exports.weekOfYear = weekOfYear;
exports.weekOfYearFromDate = weekOfYearFromDate;
exports.weeksInYear = weeksInYear;
