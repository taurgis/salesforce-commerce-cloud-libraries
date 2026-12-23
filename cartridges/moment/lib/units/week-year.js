'use strict';

var addRegexToken = require('../parse/regex.js').addRegexToken;

var match1to2 = require('../parse/regex.js').match1to2;

var match1to4 = require('../parse/regex.js').match1to4;

var match1to6 = require('../parse/regex.js').match1to6;

var match2 = require('../parse/regex.js').match2;

var match4 = require('../parse/regex.js').match4;

var match6 = require('../parse/regex.js').match6;

var matchSigned = require('../parse/regex.js').matchSigned;

var addWeekParseToken = require('../parse/token.js').addWeekParseToken;

var toInt = require('../utils/to-int.js');

var hooks = require('../utils/hooks.js').hooks;

var createUTCDate = require('../create/date-from-array.js').createUTCDate;

var addFormatToken;

var weekOfYear;

var weeksInYear;

var dayOfYearFromWeeks;

/**
 * addWeekYearFormatToken.
 * @param {*} token - token value
 * @param {*} getter - getter value
 */
function addWeekYearFormatToken(token, getter) {
    addFormatToken(0, [token, token.length], 0, getter);
}

// MOMENTS

/**
 * setWeekAll.
 * @param {*} weekYear - weekYear value
 * @param {*} week - week value
 * @param {*} weekday - weekday value
 * @param {*} dow - dow value
 * @param {*} doy - doy value
 * @returns {*} result
 */
function setWeekAll(weekYear, week, weekday, dow, doy) {
    var dayOfYearData = dayOfYearFromWeeks(weekYear, week, weekday, dow, doy);
    var date = createUTCDate(dayOfYearData.year, 0, dayOfYearData.dayOfYear);

    this.year(date.getUTCFullYear());
    this.month(date.getUTCMonth());
    this.date(date.getUTCDate());
    return this;
}

/**
 * getSetWeekYearHelper.
 * @param {*} input - input value
 * @param {*} week - week value
 * @param {*} weekday - weekday value
 * @param {*} dow - dow value
 * @param {*} doy - doy value
 * @returns {*} result
 */
function getSetWeekYearHelper(input, week, weekday, dow, doy) {
    var weekLocal = week;
    var weeksTarget;
    if (input == null) {
        return weekOfYear(this, dow, doy).year;
    }
    weeksTarget = weeksInYear(input, dow, doy);
    if (weekLocal > weeksTarget) {
        weekLocal = weeksTarget;
    }
    return setWeekAll.call(this, input, weekLocal, weekday, dow, doy);
}

/**
 * getSetWeekYear.
 * @param {*} input - input value
 * @returns {*} result
 */
function getSetWeekYear(input) {
    return getSetWeekYearHelper.call(
        this,
        input,
        this.week(),
        this.weekday() + this.localeData().uWeek.dow,
        this.localeData().uWeek.dow,
        this.localeData().uWeek.doy
    );
}

/**
 * getSetISOWeekYear.
 * @param {*} input - input value
 * @returns {*} result
 */
function getSetISOWeekYear(input) {
    return getSetWeekYearHelper.call(
        this,
        input,
        this.isoWeek(),
        this.isoWeekday(),
        1,
        4
    );
}

/**
 * getISOWeeksInYear.
 * @returns {*} result
 */
function getISOWeeksInYear() {
    return weeksInYear(this.year(), 1, 4);
}

/**
 * getISOWeeksInISOWeekYear.
 * @returns {*} result
 */
function getISOWeeksInISOWeekYear() {
    return weeksInYear(this.isoWeekYear(), 1, 4);
}

/**
 * getWeeksInYear.
 * @returns {*} result
 */
function getWeeksInYear() {
    var weekInfo = this.localeData().uWeek;
    return weeksInYear(this.year(), weekInfo.dow, weekInfo.doy);
}

/**
 * getWeeksInWeekYear.
 * @returns {*} result
 */
function getWeeksInWeekYear() {
    var weekInfo = this.localeData().uWeek;
    return weeksInYear(this.weekYear(), weekInfo.dow, weekInfo.doy);
}

exports.getSetWeekYear = getSetWeekYear;
exports.getSetISOWeekYear = getSetISOWeekYear;
exports.getISOWeeksInYear = getISOWeeksInYear;
exports.getISOWeeksInISOWeekYear = getISOWeeksInISOWeekYear;
exports.getWeeksInYear = getWeeksInYear;
exports.getWeeksInWeekYear = getWeeksInWeekYear;

addFormatToken = require('../format/format.js').addFormatToken;

weekOfYear = require('./week-calendar-utils.js').weekOfYear;

weeksInYear = require('./week-calendar-utils.js').weeksInYear;

dayOfYearFromWeeks = require('./week-calendar-utils.js').dayOfYearFromWeeks;

// FORMATTING

addFormatToken(0, ['gg', 2], 0, function () {
    return this.weekYear() % 100;
});

addFormatToken(0, ['GG', 2], 0, function () {
    return this.isoWeekYear() % 100;
});

addWeekYearFormatToken('gggg', 'weekYear');

addWeekYearFormatToken('ggggg', 'weekYear');

addWeekYearFormatToken('GGGG', 'isoWeekYear');

addWeekYearFormatToken('GGGGG', 'isoWeekYear');

// ALIASES

// PARSING

addRegexToken('G', matchSigned);

addRegexToken('g', matchSigned);

addRegexToken('GG', match1to2, match2);

addRegexToken('gg', match1to2, match2);

addRegexToken('GGGG', match1to4, match4);

addRegexToken('gggg', match1to4, match4);

addRegexToken('GGGGG', match1to6, match6);

addRegexToken('ggggg', match1to6, match6);

addWeekParseToken(
    ['gggg', 'ggggg', 'GGGG', 'GGGGG'],
    /**
     * helper.
     * @param {*} input - input value
     * @param {*} week - week value
     * @param {*} config - config value
     * @param {*} token - token value
     */
    function (input, week, config, token) {
        var weekLocal = week;
        weekLocal[token.substr(0, 2)] = toInt(input);
    }
);

addWeekParseToken(['gg', 'GG'], function (input, week, config, token) {
    var weekLocal = week;
    weekLocal[token] = hooks.parseTwoDigitYear(input);
});

exports.getSetWeekYear = getSetWeekYear;
exports.getSetISOWeekYear = getSetISOWeekYear;
exports.getISOWeeksInYear = getISOWeeksInYear;
exports.getISOWeeksInISOWeekYear = getISOWeeksInISOWeekYear;
exports.getWeeksInYear = getWeeksInYear;
exports.getWeeksInWeekYear = getWeeksInWeekYear;
