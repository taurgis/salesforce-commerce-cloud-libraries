'use strict';

var defaultLocaleWeek;

var addRegexToken = require('../parse/regex.js').addRegexToken;

var match1to2 = require('../parse/regex.js').match1to2;

var match2 = require('../parse/regex.js').match2;

var match1to2NoLeadingZero = require('../parse/regex.js').match1to2NoLeadingZero;

var addWeekParseToken = require('../parse/token.js').addWeekParseToken;

var toInt = require('../utils/to-int.js');

var addFormatToken;

var weekOfYear;

// HELPERS

// LOCALES

/**
 * localeWeek.
 * @param {*} mom - mom value
 * @returns {*} result
 */
function localeWeek(mom) {
    return weekOfYear(mom, this.uWeek.dow, this.uWeek.doy).week;
}

/**
 * localeFirstDayOfWeek.
 * @returns {*} result
 */
function localeFirstDayOfWeek() {
    return this.uWeek.dow;
}

/**
 * localeFirstDayOfYear.
 * @returns {*} result
 */
function localeFirstDayOfYear() {
    return this.uWeek.doy;
}

// MOMENTS

/**
 * getSetWeek.
 * @param {*} input - input value
 * @returns {*} result
 */
function getSetWeek(input) {
    var week = this.localeData().week(this);
    return input == null ? week : this.add((input - week) * 7, 'd');
}

/**
 * getSetISOWeek.
 * @param {*} input - input value
 * @returns {*} result
 */
function getSetISOWeek(input) {
    var week = weekOfYear(this, 1, 4).week;
    return input == null ? week : this.add((input - week) * 7, 'd');
}

exports.localeWeek = localeWeek;
exports.localeFirstDayOfWeek = localeFirstDayOfWeek;
exports.localeFirstDayOfYear = localeFirstDayOfYear;
exports.getSetWeek = getSetWeek;
exports.getSetISOWeek = getSetISOWeek;
exports.defaultLocaleWeek = defaultLocaleWeek;

addFormatToken = require('../format/format.js').addFormatToken;

weekOfYear = require('./week-calendar-utils.js').weekOfYear;

// FORMATTING

addFormatToken('w', ['ww', 2], 'wo', 'week');

addFormatToken('W', ['WW', 2], 'Wo', 'isoWeek');

// PARSING

addRegexToken('w', match1to2, match1to2NoLeadingZero);

addRegexToken('ww', match1to2, match2);

addRegexToken('W', match1to2, match1to2NoLeadingZero);

addRegexToken('WW', match1to2, match2);

addWeekParseToken(
    ['w', 'ww', 'W', 'WW'],
    /**
     * helper.
     * @param {*} input - input value
     * @param {*} week - week value
     * @param {*} config - config value
     * @param {*} token - token value
     */
    function (input, week, config, token) {
        var weekLocal = week;
        weekLocal[token.substr(0, 1)] = toInt(input);
    }
);

defaultLocaleWeek = {
    dow: 0, // Sunday is the first day of the week.
    doy: 6 // The week that contains Jan 6th is the first week of the year.
};

exports.localeWeek = localeWeek;
exports.localeFirstDayOfWeek = localeFirstDayOfWeek;
exports.localeFirstDayOfYear = localeFirstDayOfYear;
exports.getSetWeek = getSetWeek;
exports.getSetISOWeek = getSetISOWeek;
exports.defaultLocaleWeek = defaultLocaleWeek;
