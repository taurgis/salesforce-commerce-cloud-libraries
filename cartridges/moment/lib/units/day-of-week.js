'use strict';

var defaultLocaleWeekdays;
var defaultLocaleWeekdaysShort;
var defaultLocaleWeekdaysMin;
var defaultWeekdaysRegex;
var defaultWeekdaysShortRegex;
var defaultWeekdaysMinRegex;
var weekdaysParseProperties;

var addRegexToken = require('../parse/regex.js').addRegexToken;

var match1to2 = require('../parse/regex.js').match1to2;

var match5to6 = require('../parse/regex.js').match5to6;

var matchWord = require('../parse/regex.js').matchWord;

var regexEscape = require('../parse/regex.js').regexEscape;

var addWeekParseToken = require('../parse/token.js').addWeekParseToken;

var HOUR = require('./constants.js').HOUR;

var MINUTE = require('./constants.js').MINUTE;

var toInt = require('../utils/to-int.js');

var zeroFill = require('../utils/zero-fill.js');

var isArray = require('../utils/is-array.js');

var indexOf = require('../utils/index-of.js');

var hasOwnProp = require('../utils/has-own-prop.js');

var getParsingFlags = require('../create/parsing-flags.js');

var get;

var addFormatToken;

var createUTC;

// HELPERS

/**
 * parseWeekday.
 * @param {*} input - input value
 * @param {*} locale - locale value
 * @returns {*} result
 */
function parseWeekday(input, locale) {
    var inputLocal = input;
    if (typeof inputLocal !== 'string') {
        return inputLocal;
    }

    if (!isNaN(inputLocal)) {
        return parseInt(inputLocal, 10);
    }

    inputLocal = locale.weekdaysParse(inputLocal);
    if (typeof inputLocal === 'number') {
        return inputLocal;
    }

    return null;
}

/**
 * parseIsoWeekday.
 * @param {*} input - input value
 * @param {*} locale - locale value
 * @returns {*} result
 */
function parseIsoWeekday(input, locale) {
    if (typeof input === 'string') {
        return locale.weekdaysParse(input) % 7 || 7;
    }
    return isNaN(input) ? null : input;
}

// LOCALES
/**
 * shiftWeekdays.
 * @param {*} ws - ws value
 * @param {*} n - n value
 * @returns {*} result
 */
function shiftWeekdays(ws, n) {
    return ws.slice(n, 7).concat(ws.slice(0, n));
}

/**
 * clearWeekdaysParseCache.
 * @param {*} locale - locale value
 * @param {*} config - config value
 */
function clearWeekdaysParseCache(locale, config) {
    var localeLocal = locale;
    var i; var
        prop;
    for (i = 0; i < weekdaysParseProperties.length; i++) {
        prop = weekdaysParseProperties[i];
        if (!hasOwnProp(config, prop)) {
            delete localeLocal['u' + prop.charAt(0).toUpperCase() + prop.slice(1)];
        }
    }
}

/**
 * localeWeekdays.
 * @param {*} m - m value
 * @param {*} format - format value
 * @returns {*} result
 */
function localeWeekdays(m, format) {
    var weekdays = isArray(this.uWeekdays)
        ? this.uWeekdays
        : this.uWeekdays[
            m && m !== true && this.uWeekdays.isFormat.test(format)
                ? 'format'
                : 'standalone'
        ];
    return (function () {
        if (m === true) {
            return (shiftWeekdays(weekdays, this.uWeek.dow));
        }
        if (m) {
            return (weekdays[m.day()]);
        }
        return (weekdays);
    }.call(this));
}

/**
 * localeWeekdaysShort.
 * @param {*} m - m value
 * @returns {*} result
 */
function localeWeekdaysShort(m) {
    return (function () {
        if (m === true) {
            return (shiftWeekdays(this.uWeekdaysShort, this.uWeek.dow));
        }
        if (m) {
            return (this.uWeekdaysShort[m.day()]);
        }
        return (this.uWeekdaysShort);
    }.call(this));
}

/**
 * localeWeekdaysMin.
 * @param {*} m - m value
 * @returns {*} result
 */
function localeWeekdaysMin(m) {
    return (function () {
        if (m === true) {
            return (shiftWeekdays(this.uWeekdaysMin, this.uWeek.dow));
        }
        if (m) {
            return (this.uWeekdaysMin[m.day()]);
        }
        return (this.uWeekdaysMin);
    }.call(this));
}

/**
 * handleStrictParse.
 * @param {*} weekdayName - weekdayName value
 * @param {*} format - format value
 * @param {*} strict - strict value
 * @returns {*} result
 */
function handleStrictParse(weekdayName, format, strict) {
    var i;
    var ii;
    var mom;
    var llc = weekdayName.toLocaleLowerCase();
    if (!this.uWeekdaysParse) {
        this.uWeekdaysParse = [];
        this.uShortWeekdaysParse = [];
        this.uMinWeekdaysParse = [];

        for (i = 0; i < 7; ++i) {
            mom = createUTC([2000, 1]).day(i);
            this.uMinWeekdaysParse[i] = this.weekdaysMin(
                mom,
                ''
            ).toLocaleLowerCase();
            this.uShortWeekdaysParse[i] = this.weekdaysShort(
                mom,
                ''
            ).toLocaleLowerCase();
            this.uWeekdaysParse[i] = this.weekdays(mom, '').toLocaleLowerCase();
        }
    }

    if (strict) {
        if (format === 'dddd') {
            ii = indexOf.call(this.uWeekdaysParse, llc);
            return ii !== -1 ? ii : null;
        } if (format === 'ddd') {
            ii = indexOf.call(this.uShortWeekdaysParse, llc);
            return ii !== -1 ? ii : null;
        }
        ii = indexOf.call(this.uMinWeekdaysParse, llc);
        return ii !== -1 ? ii : null;
    }
    if (format === 'dddd') {
        ii = indexOf.call(this.uWeekdaysParse, llc);
        if (ii !== -1) {
            return ii;
        }
        ii = indexOf.call(this.uShortWeekdaysParse, llc);
        if (ii !== -1) {
            return ii;
        }
        ii = indexOf.call(this.uMinWeekdaysParse, llc);
        return ii !== -1 ? ii : null;
    } if (format === 'ddd') {
        ii = indexOf.call(this.uShortWeekdaysParse, llc);
        if (ii !== -1) {
            return ii;
        }
        ii = indexOf.call(this.uWeekdaysParse, llc);
        if (ii !== -1) {
            return ii;
        }
        ii = indexOf.call(this.uMinWeekdaysParse, llc);
        return ii !== -1 ? ii : null;
    }
    ii = indexOf.call(this.uMinWeekdaysParse, llc);
    if (ii !== -1) {
        return ii;
    }
    ii = indexOf.call(this.uWeekdaysParse, llc);
    if (ii !== -1) {
        return ii;
    }
    ii = indexOf.call(this.uShortWeekdaysParse, llc);
    return ii !== -1 ? ii : null;
}

/**
 * localeWeekdaysParse.
 * @param {*} weekdayName - weekdayName value
 * @param {*} format - format value
 * @param {*} strict - strict value
 * @returns {*} result
 */
function localeWeekdaysParse(weekdayName, format, strict) {
    var i; var mom; var
        regex;

    if (this.uWeekdaysParseExact) {
        return handleStrictParse.call(this, weekdayName, format, strict);
    }

    if (!this.uWeekdaysParse) {
        this.uWeekdaysParse = [];
        this.uMinWeekdaysParse = [];
        this.uShortWeekdaysParse = [];
        this.uFullWeekdaysParse = [];
    }

    for (i = 0; i < 7; i++) {
        // make the regex if we don't have it already

        mom = createUTC([2000, 1]).day(i);
        if (strict && !this.uFullWeekdaysParse[i]) {
            this.uFullWeekdaysParse[i] = new RegExp(
                '^' + this.weekdays(mom, '').replace('.', '\\.?') + '$',
                'i'
            );
            this.uShortWeekdaysParse[i] = new RegExp(
                '^' + this.weekdaysShort(mom, '').replace('.', '\\.?') + '$',
                'i'
            );
            this.uMinWeekdaysParse[i] = new RegExp(
                '^' + this.weekdaysMin(mom, '').replace('.', '\\.?') + '$',
                'i'
            );
        }
        if (!this.uWeekdaysParse[i]) {
            regex = '^'
                + this.weekdays(mom, '')
                + '|^'
                + this.weekdaysShort(mom, '')
                + '|^'
                + this.weekdaysMin(mom, '');
            this.uWeekdaysParse[i] = new RegExp(regex.replace('.', ''), 'i');
        }
        // test the regex
        if (
            strict
            && format === 'dddd'
            && this.uFullWeekdaysParse[i].test(weekdayName)
        ) {
            return i;
        } if (
            strict
            && format === 'ddd'
            && this.uShortWeekdaysParse[i].test(weekdayName)
        ) {
            return i;
        } if (
            strict
            && format === 'dd'
            && this.uMinWeekdaysParse[i].test(weekdayName)
        ) {
            return i;
        } if (!strict && this.uWeekdaysParse[i].test(weekdayName)) {
            return i;
        }
    }
    return undefined;
}

// MOMENTS

/**
 * getSetDayOfWeek.
 * @param {*} input - input value
 * @returns {*} result
 */
function getSetDayOfWeek(input) {
    var inputLocal = input;
    if (!this.isValid()) {
        return inputLocal != null ? this : NaN;
    }

    var day = get(this, 'Day');
    if (inputLocal != null) {
        inputLocal = parseWeekday(inputLocal, this.localeData());
        return this.add(inputLocal - day, 'd');
    }
    return day;
}

/**
 * getSetLocaleDayOfWeek.
 * @param {*} input - input value
 * @returns {*} result
 */
function getSetLocaleDayOfWeek(input) {
    if (!this.isValid()) {
        return input != null ? this : NaN;
    }
    var weekday = (this.day() + 7 - this.localeData().uWeek.dow) % 7;
    return input == null ? weekday : this.add(input - weekday, 'd');
}

/**
 * getSetISODayOfWeek.
 * @param {*} input - input value
 * @returns {*} result
 */
function getSetISODayOfWeek(input) {
    if (!this.isValid()) {
        return input != null ? this : NaN;
    }

    // behaves the same as moment#day except
    // as a getter, returns 7 instead of 0 (1-7 range instead of 0-6)
    // as a setter, sunday should belong to the previous week.

    if (input != null) {
        var weekday = parseIsoWeekday(input, this.localeData());
        return this.day(this.day() % 7 ? weekday : weekday - 7);
    }
    return this.day() || 7;
}

/**
 * computeWeekdaysParse.
 */
function computeWeekdaysParse() {
    /**
     * cmpLenRev.
     * @param {string} a - first value
     * @param {string} b - second value
     * @returns {*} result
     */
    function cmpLenRev(a, b) {
        return b.length - a.length;
    }

    var minPieces = [];
    var shortPieces = [];
    var longPieces = [];
    var mixedPieces = [];
    var i;
    var mom;
    var minp;
    var shortp;
    var longp;
    for (i = 0; i < 7; i++) {
        // make the regex if we don't have it already
        mom = createUTC([2000, 1]).day(i);
        minp = regexEscape(this.weekdaysMin(mom, ''));
        shortp = regexEscape(this.weekdaysShort(mom, ''));
        longp = regexEscape(this.weekdays(mom, ''));
        minPieces.push(minp);
        shortPieces.push(shortp);
        longPieces.push(longp);
        mixedPieces.push(minp);
        mixedPieces.push(shortp);
        mixedPieces.push(longp);
    }
    // Sorting makes sure if one weekday (or abbr) is a prefix of another it
    // will match the longer piece.
    minPieces.sort(cmpLenRev);
    shortPieces.sort(cmpLenRev);
    longPieces.sort(cmpLenRev);
    mixedPieces.sort(cmpLenRev);

    this.uWeekdaysRegex = new RegExp('^(' + mixedPieces.join('|') + ')', 'i');
    this.uWeekdaysShortRegex = this.uWeekdaysRegex;
    this.uWeekdaysMinRegex = this.uWeekdaysRegex;

    this.uWeekdaysStrictRegex = new RegExp(
        '^(' + longPieces.join('|') + ')',
        'i'
    );
    this.uWeekdaysShortStrictRegex = new RegExp(
        '^(' + shortPieces.join('|') + ')',
        'i'
    );
    this.uWeekdaysMinStrictRegex = new RegExp(
        '^(' + minPieces.join('|') + ')',
        'i'
    );
}

/**
 * weekdaysRegex.
 * @param {*} isStrict - isStrict value
 * @returns {*} result
 */
function weekdaysRegex(isStrict) {
    if (this.uWeekdaysParseExact) {
        if (!hasOwnProp(this, 'uWeekdaysRegex')) {
            computeWeekdaysParse.call(this);
        }
        if (isStrict) {
            return this.uWeekdaysStrictRegex;
        }
        return this.uWeekdaysRegex;
    }
    if (!hasOwnProp(this, 'uWeekdaysRegex')) {
        this.uWeekdaysRegex = defaultWeekdaysRegex;
    }
    return this.uWeekdaysStrictRegex && isStrict
        ? this.uWeekdaysStrictRegex
        : this.uWeekdaysRegex;
}

/**
 * weekdaysShortRegex.
 * @param {*} isStrict - isStrict value
 * @returns {*} result
 */
function weekdaysShortRegex(isStrict) {
    if (this.uWeekdaysParseExact) {
        if (!hasOwnProp(this, 'uWeekdaysRegex')) {
            computeWeekdaysParse.call(this);
        }
        if (isStrict) {
            return this.uWeekdaysShortStrictRegex;
        }
        return this.uWeekdaysShortRegex;
    }
    if (!hasOwnProp(this, 'uWeekdaysShortRegex')) {
        this.uWeekdaysShortRegex = defaultWeekdaysShortRegex;
    }
    return this.uWeekdaysShortStrictRegex && isStrict
        ? this.uWeekdaysShortStrictRegex
        : this.uWeekdaysShortRegex;
}

/**
 * weekdaysMinRegex.
 * @param {*} isStrict - isStrict value
 * @returns {*} result
 */
function weekdaysMinRegex(isStrict) {
    if (this.uWeekdaysParseExact) {
        if (!hasOwnProp(this, 'uWeekdaysRegex')) {
            computeWeekdaysParse.call(this);
        }
        if (isStrict) {
            return this.uWeekdaysMinStrictRegex;
        }
        return this.uWeekdaysMinRegex;
    }
    if (!hasOwnProp(this, 'uWeekdaysMinRegex')) {
        this.uWeekdaysMinRegex = defaultWeekdaysMinRegex;
    }
    return this.uWeekdaysMinStrictRegex && isStrict
        ? this.uWeekdaysMinStrictRegex
        : this.uWeekdaysMinRegex;
}

exports.clearWeekdaysParseCache = clearWeekdaysParseCache;
exports.localeWeekdays = localeWeekdays;
exports.localeWeekdaysShort = localeWeekdaysShort;
exports.localeWeekdaysMin = localeWeekdaysMin;
exports.localeWeekdaysParse = localeWeekdaysParse;
exports.getSetDayOfWeek = getSetDayOfWeek;
exports.getSetLocaleDayOfWeek = getSetLocaleDayOfWeek;
exports.getSetISODayOfWeek = getSetISODayOfWeek;
exports.weekdaysRegex = weekdaysRegex;
exports.weekdaysShortRegex = weekdaysShortRegex;
exports.weekdaysMinRegex = weekdaysMinRegex;
exports.defaultLocaleWeekdays = defaultLocaleWeekdays;
exports.defaultLocaleWeekdaysShort = defaultLocaleWeekdaysShort;
exports.defaultLocaleWeekdaysMin = defaultLocaleWeekdaysMin;

get = require('../moment/get-set.js').get;

addFormatToken = require('../format/format.js').addFormatToken;

createUTC = require('../create/utc.js').createUTC;

// FORMATTING

addFormatToken('d', 0, 'do', 'day');

addFormatToken('dd', 0, 0, function (format) {
    return this.localeData().weekdaysMin(this, format);
});

addFormatToken('ddd', 0, 0, function (format) {
    return this.localeData().weekdaysShort(this, format);
});

addFormatToken('dddd', 0, 0, function (format) {
    return this.localeData().weekdays(this, format);
});

addFormatToken('e', 0, 0, 'weekday');

addFormatToken('E', 0, 0, 'isoWeekday');

addFormatToken('eHHmm', 0, 0, function () {
    return (
        ''
        + this.weekday()
        + zeroFill(this.hours(), 2)
        + zeroFill(this.minutes(), 2)
    );
});

// PARSING

addRegexToken('d', match1to2);

addRegexToken('e', match1to2);

addRegexToken('E', match1to2);

addRegexToken('eHHmm', match5to6);

addRegexToken('dd', function (isStrict, locale) {
    return locale.weekdaysMinRegex(isStrict);
});

addRegexToken('ddd', function (isStrict, locale) {
    return locale.weekdaysShortRegex(isStrict);
});

addRegexToken('dddd', function (isStrict, locale) {
    return locale.weekdaysRegex(isStrict);
});

addWeekParseToken(['dd', 'ddd', 'dddd'], function (input, week, config, token) {
    var weekLocal = week;
    var weekday = config.uLocale.weekdaysParse(input, token, config.uStrict);
    // if we didn't get a weekday name, mark the date as invalid
    if (weekday != null) {
        weekLocal.d = weekday;
    } else {
        getParsingFlags(config).invalidWeekday = input;
    }
});

addWeekParseToken(['d', 'e', 'E'], function (input, week, config, token) {
    var weekLocal = week;
    weekLocal[token] = toInt(input);
});

addWeekParseToken('eHHmm', function (input, week, config) {
    var weekLocal = week;
    var configLocal = config;
    var weekdayEnd = input.length - 4;

    weekLocal.e = toInt(input.substr(0, weekdayEnd));
    configLocal.uA[HOUR] = toInt(input.substr(weekdayEnd, 2));
    configLocal.uA[MINUTE] = toInt(input.substr(weekdayEnd + 2));
});

defaultLocaleWeekdays = 'Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday'.split('_');

defaultLocaleWeekdaysShort = 'Sun_Mon_Tue_Wed_Thu_Fri_Sat'.split('_');

defaultLocaleWeekdaysMin = 'Su_Mo_Tu_We_Th_Fr_Sa'.split('_');

defaultWeekdaysRegex = matchWord;

defaultWeekdaysShortRegex = matchWord;

defaultWeekdaysMinRegex = matchWord;

weekdaysParseProperties = [
    'weekdaysParse',
    'fullWeekdaysParse',
    'shortWeekdaysParse',
    'minWeekdaysParse',
    'weekdaysRegex',
    'weekdaysShortRegex',
    'weekdaysMinRegex',
    'weekdaysStrictRegex',
    'weekdaysShortStrictRegex',
    'weekdaysMinStrictRegex'
];

exports.clearWeekdaysParseCache = clearWeekdaysParseCache;
exports.localeWeekdays = localeWeekdays;
exports.localeWeekdaysShort = localeWeekdaysShort;
exports.localeWeekdaysMin = localeWeekdaysMin;
exports.localeWeekdaysParse = localeWeekdaysParse;
exports.getSetDayOfWeek = getSetDayOfWeek;
exports.getSetLocaleDayOfWeek = getSetLocaleDayOfWeek;
exports.getSetISODayOfWeek = getSetISODayOfWeek;
exports.weekdaysRegex = weekdaysRegex;
exports.weekdaysShortRegex = weekdaysShortRegex;
exports.weekdaysMinRegex = weekdaysMinRegex;
exports.defaultLocaleWeekdays = defaultLocaleWeekdays;
exports.defaultLocaleWeekdaysShort = defaultLocaleWeekdaysShort;
exports.defaultLocaleWeekdaysMin = defaultLocaleWeekdaysMin;
