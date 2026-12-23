'use strict';

var defaultLocaleMeridiemParse;
var getSetHour;

var addRegexToken = require('../parse/regex.js').addRegexToken;

var match1to2 = require('../parse/regex.js').match1to2;

var match2 = require('../parse/regex.js').match2;

var match3to4 = require('../parse/regex.js').match3to4;

var match5to6 = require('../parse/regex.js').match5to6;

var match1to2NoLeadingZero = require('../parse/regex.js').match1to2NoLeadingZero;

var match1to2HasZero = require('../parse/regex.js').match1to2HasZero;

var addParseToken = require('../parse/token.js').addParseToken;

var HOUR = require('./constants.js').HOUR;

var MINUTE = require('./constants.js').MINUTE;

var SECOND = require('./constants.js').SECOND;

var toInt = require('../utils/to-int.js');

var zeroFill = require('../utils/zero-fill.js');

var getParsingFlags = require('../create/parsing-flags.js');

var makeGetSet;

var addFormatToken;

// FORMATTING

/**
 * hFormat.
 * @returns {*} result
 */
function hFormat() {
    return this.hours() % 12 || 12;
}

/**
 * kFormat.
 * @returns {*} result
 */
function kFormat() {
    return this.hours() || 24;
}

/**
 * meridiem.
 * @param {*} token - token value
 * @param {*} lowercase - lowercase value
 */
function meridiem(token, lowercase) {
    addFormatToken(token, 0, 0, function () {
        return this.localeData().meridiem(
            this.hours(),
            this.minutes(),
            lowercase
        );
    });
}

// PARSING

/**
 * matchMeridiem.
 * @param {*} isStrict - isStrict value
 * @param {*} locale - locale value
 * @returns {*} result
 */
function matchMeridiem(isStrict, locale) {
    return locale.uMeridiemParse;
}

// LOCALES

/**
 * localeIsPM.
 * @param {*} input - input value
 * @returns {*} result
 */
function localeIsPM(input) {
    // IE8 Quirks Mode & IE7 Standards Mode do not allow accessing strings like arrays
    // Using charAt should be more compatible.
    return (input + '').toLowerCase().charAt(0) === 'p';
}

/**
 * localeMeridiem.
 * @param {*} hours - hours value
 * @param {*} minutes - minutes value
 * @param {*} isLower - isLower value
 * @returns {*} result
 */
function localeMeridiem(hours, minutes, isLower) {
    if (hours > 11) {
        return isLower ? 'pm' : 'PM';
    }
    return isLower ? 'am' : 'AM';
}

exports.localeIsPM = localeIsPM;
exports.localeMeridiem = localeMeridiem;
exports.defaultLocaleMeridiemParse = defaultLocaleMeridiemParse;
exports.getSetHour = getSetHour;

makeGetSet = require('../moment/get-set.js').makeGetSet;

addFormatToken = require('../format/format.js').addFormatToken;

addFormatToken('H', ['HH', 2], 0, 'hour');

addFormatToken('h', ['hh', 2], 0, hFormat);

addFormatToken('k', ['kk', 2], 0, kFormat);

addFormatToken('hmm', 0, 0, function () {
    return '' + hFormat.apply(this) + zeroFill(this.minutes(), 2);
});

addFormatToken('hmmss', 0, 0, function () {
    return (
        ''
        + hFormat.apply(this)
        + zeroFill(this.minutes(), 2)
        + zeroFill(this.seconds(), 2)
    );
});

addFormatToken('Hmm', 0, 0, function () {
    return '' + this.hours() + zeroFill(this.minutes(), 2);
});

addFormatToken('Hmmss', 0, 0, function () {
    return (
        ''
        + this.hours()
        + zeroFill(this.minutes(), 2)
        + zeroFill(this.seconds(), 2)
    );
});

meridiem('a', true);

meridiem('A', false);

addRegexToken('a', matchMeridiem);

addRegexToken('A', matchMeridiem);

addRegexToken('H', match1to2, match1to2HasZero);

addRegexToken('h', match1to2, match1to2NoLeadingZero);

addRegexToken('k', match1to2, match1to2NoLeadingZero);

addRegexToken('HH', match1to2, match2);

addRegexToken('hh', match1to2, match2);

addRegexToken('kk', match1to2, match2);

addRegexToken('hmm', match3to4);

addRegexToken('hmmss', match5to6);

addRegexToken('Hmm', match3to4);

addRegexToken('Hmmss', match5to6);

addParseToken(['H', 'HH'], HOUR);

addParseToken(['k', 'kk'], function (input, array, config) {
    if (config) {
        // Callback keeps the upstream argument list.
    }
    var arrayLocal = array;
    var kInput = toInt(input);
    arrayLocal[HOUR] = kInput === 24 ? 0 : kInput;
});

addParseToken(['a', 'A'], function (input, array, config) {
    var configLocal = config;
    configLocal.uIsPm = configLocal.uLocale.isPM(input);
    configLocal.uMeridiem = input;
});

addParseToken(['h', 'hh'], function (input, array, config) {
    var arrayLocal = array;
    arrayLocal[HOUR] = toInt(input);
    getParsingFlags(config).bigHour = true;
});

addParseToken('hmm', function (input, array, config) {
    var arrayLocal = array;
    var pos = input.length - 2;
    arrayLocal[HOUR] = toInt(input.substr(0, pos));
    arrayLocal[MINUTE] = toInt(input.substr(pos));
    getParsingFlags(config).bigHour = true;
});

addParseToken('hmmss', function (input, array, config) {
    var arrayLocal = array;
    var pos1 = input.length - 4;
    var pos2 = input.length - 2;
    arrayLocal[HOUR] = toInt(input.substr(0, pos1));
    arrayLocal[MINUTE] = toInt(input.substr(pos1, 2));
    arrayLocal[SECOND] = toInt(input.substr(pos2));
    getParsingFlags(config).bigHour = true;
});

addParseToken('Hmm', function (input, array, config) {
    if (config) {
        // Callback keeps the upstream argument list.
    }
    var arrayLocal = array;
    var pos = input.length - 2;
    arrayLocal[HOUR] = toInt(input.substr(0, pos));
    arrayLocal[MINUTE] = toInt(input.substr(pos));
});

addParseToken('Hmmss', function (input, array, config) {
    if (config) {
        // Callback keeps the upstream argument list.
    }
    var arrayLocal = array;
    var pos1 = input.length - 4;
    var pos2 = input.length - 2;
    arrayLocal[HOUR] = toInt(input.substr(0, pos1));
    arrayLocal[MINUTE] = toInt(input.substr(pos1, 2));
    arrayLocal[SECOND] = toInt(input.substr(pos2));
});

defaultLocaleMeridiemParse = /[ap]\.?m?\.?/i;

// Setting the hour should keep the time, because the user explicitly
// specified which hour they want. So trying to maintain the same hour (in
// a new timezone) makes sense. Adding/subtracting hours does not follow
// this rule.
getSetHour = makeGetSet('Hours', true);

exports.localeIsPM = localeIsPM;
exports.localeMeridiem = localeMeridiem;
exports.defaultLocaleMeridiemParse = defaultLocaleMeridiemParse;
exports.getSetHour = getSetHour;
