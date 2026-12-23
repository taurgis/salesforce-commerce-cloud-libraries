'use strict';

var defaultLocaleMonths;
var defaultLocaleMonthsShort;
var MONTHS_IN_FORMAT;
var defaultMonthsShortRegex;
var defaultMonthsRegex;
var monthsParseProperties;

var hasOwnProp = require('../utils/has-own-prop.js');

var addRegexToken = require('../parse/regex.js').addRegexToken;

var match1to2 = require('../parse/regex.js').match1to2;

var match2 = require('../parse/regex.js').match2;

var matchWord = require('../parse/regex.js').matchWord;

var regexEscape = require('../parse/regex.js').regexEscape;

var match1to2NoLeadingZero = require('../parse/regex.js').match1to2NoLeadingZero;

var addParseToken = require('../parse/token.js').addParseToken;

var hooks = require('../utils/hooks.js').hooks;

var MONTH = require('./constants.js').MONTH;

var toInt = require('../utils/to-int.js');

var isArray = require('../utils/is-array.js');

var isNumber = require('../utils/is-number.js');

var mod = require('../utils/mod.js');

var indexOf = require('../utils/index-of.js');

var getParsingFlags = require('../create/parsing-flags.js');

var isLeapYear = require('../utils/is-leap-year.js').isLeapYear;

var get;

var addFormatToken;

var createUTC;

/**
 * daysInMonth.
 * @param {*} year - year value
 * @param {*} month - month value
 * @returns {*} result
 */
function daysInMonth(year, month) {
    var yearLocal = year;
    if (isNaN(yearLocal) || isNaN(month)) {
        return NaN;
    }
    var modMonth = mod(month, 12);
    yearLocal += (month - modMonth) / 12;
    return (function () {
        if (modMonth === 1) {
            return (isLeapYear(yearLocal)
                ? 29
                : 28);
        }
        return (31 - ((modMonth % 7) % 2));
    }.call(this));
}

/**
 * clearMonthsParseCache.
 * @param {*} locale - locale value
 * @param {*} config - config value
 */
function clearMonthsParseCache(locale, config) {
    var localeLocal = locale;
    var i; var
        prop;
    for (i = 0; i < monthsParseProperties.length; i++) {
        prop = monthsParseProperties[i];
        if (!hasOwnProp(config, prop)) {
            delete localeLocal['u' + prop.charAt(0).toUpperCase() + prop.slice(1)];
        }
    }
}

/**
 * localeMonths.
 * @param {*} m - m value
 * @param {*} format - format value
 * @returns {*} result
 */
function localeMonths(m, format) {
    if (!m) {
        return isArray(this.uMonths)
            ? this.uMonths
            : this.uMonths.standalone;
    }
    return isArray(this.uMonths)
        ? this.uMonths[m.month()]
        : this.uMonths[
            (this.uMonths.isFormat || MONTHS_IN_FORMAT).test(format)
                ? 'format'
                : 'standalone'
        ][m.month()];
}

/**
 * localeMonthsShort.
 * @param {*} m - m value
 * @param {*} format - format value
 * @returns {*} result
 */
function localeMonthsShort(m, format) {
    if (!m) {
        return isArray(this.uMonthsShort)
            ? this.uMonthsShort
            : this.uMonthsShort.standalone;
    }
    return isArray(this.uMonthsShort)
        ? this.uMonthsShort[m.month()]
        : this.uMonthsShort[
            MONTHS_IN_FORMAT.test(format) ? 'format' : 'standalone'
        ][m.month()];
}

/**
 * handleStrictParse.
 * @param {*} monthName - monthName value
 * @param {*} format - format value
 * @param {*} strict - strict value
 * @returns {*} result
 */
function handleStrictParse(monthName, format, strict) {
    var i;
    var ii;
    var mom;
    var llc = monthName.toLocaleLowerCase();
    if (!this.uMonthsParse) {
        // this is not used
        this.uMonthsParse = [];
        this.uLongMonthsParse = [];
        this.uShortMonthsParse = [];
        for (i = 0; i < 12; ++i) {
            mom = createUTC([2000, i]);
            this.uShortMonthsParse[i] = this.monthsShort(
                mom,
                ''
            ).toLocaleLowerCase();
            this.uLongMonthsParse[i] = this.months(mom, '').toLocaleLowerCase();
        }
    }

    if (strict) {
        if (format === 'MMM') {
            ii = indexOf.call(this.uShortMonthsParse, llc);
            return ii !== -1 ? ii : null;
        }
        ii = indexOf.call(this.uLongMonthsParse, llc);
        return ii !== -1 ? ii : null;
    }
    if (format === 'MMM') {
        ii = indexOf.call(this.uShortMonthsParse, llc);
        if (ii !== -1) {
            return ii;
        }
        ii = indexOf.call(this.uLongMonthsParse, llc);
        return ii !== -1 ? ii : null;
    }
    ii = indexOf.call(this.uLongMonthsParse, llc);
    if (ii !== -1) {
        return ii;
    }
    ii = indexOf.call(this.uShortMonthsParse, llc);
    return ii !== -1 ? ii : null;
}

/**
 * localeMonthsParse.
 * @param {*} monthName - monthName value
 * @param {*} format - format value
 * @param {*} strict - strict value
 * @returns {*} result
 */
function localeMonthsParse(monthName, format, strict) {
    var i; var mom; var
        regex;

    if (this.uMonthsParseExact) {
        return handleStrictParse.call(this, monthName, format, strict);
    }

    if (!this.uMonthsParse) {
        this.uMonthsParse = [];
        this.uLongMonthsParse = [];
        this.uShortMonthsParse = [];
    }

    // TODO: add sorting
    // Sorting makes sure if one month (or abbr) is a prefix of another
    // see sorting in computeMonthsParse
    for (i = 0; i < 12; i++) {
        // make the regex if we don't have it already
        mom = createUTC([2000, i]);
        if (strict && !this.uLongMonthsParse[i]) {
            this.uLongMonthsParse[i] = new RegExp(
                '^' + this.months(mom, '').replace('.', '') + '$',
                'i'
            );
            this.uShortMonthsParse[i] = new RegExp(
                '^' + this.monthsShort(mom, '').replace('.', '') + '$',
                'i'
            );
        }
        if (!strict && !this.uMonthsParse[i]) {
            regex = '^' + this.months(mom, '') + '|^' + this.monthsShort(mom, '');
            this.uMonthsParse[i] = new RegExp(regex.replace('.', ''), 'i');
        }
        // test the regex
        if (
            strict
            && format === 'MMMM'
            && this.uLongMonthsParse[i].test(monthName)
        ) {
            return i;
        } if (
            strict
            && format === 'MMM'
            && this.uShortMonthsParse[i].test(monthName)
        ) {
            return i;
        } if (!strict && this.uMonthsParse[i].test(monthName)) {
            return i;
        }
    }
    return undefined;
}

// MOMENTS

/**
 * setMonth.
 * @param {*} mom - mom value
 * @param {*} value - value value
 * @returns {*} result
 */
function setMonth(mom, value) {
    var valueLocal = value;
    if (!mom.isValid()) {
        // No op
        return mom;
    }

    if (typeof valueLocal === 'string') {
        if (/^\d+$/.test(valueLocal)) {
            valueLocal = toInt(valueLocal);
        } else {
            valueLocal = mom.localeData().monthsParse(valueLocal);
            // TODO: Another silent failure?
            if (!isNumber(valueLocal)) {
                return mom;
            }
        }
    }

    var month = valueLocal;
    var date = mom.date();

    date = date < 29 ? date : Math.min(date, daysInMonth(mom.year(), month));
    if (mom.uIsUTC) {
        mom.uD.setUTCMonth(month, date);
    } else {
        mom.uD.setMonth(month, date);
    }
    return mom;
}

/**
 * getSetMonth.
 * @param {*} value - value value
 * @returns {*} result
 */
function getSetMonth(value) {
    if (value != null) {
        setMonth(this, value);
        hooks.updateOffset(this, true);
        return this;
    }
    return get(this, 'Month');
}

/**
 * getDaysInMonth.
 * @returns {*} result
 */
function getDaysInMonth() {
    return daysInMonth(this.year(), this.month());
}

/**
 * computeMonthsParse.
 */
function computeMonthsParse() {
    /**
     * cmpLenRev.
     * @param {string} a - first value
     * @param {string} b - second value
     * @returns {*} result
     */
    function cmpLenRev(a, b) {
        return b.length - a.length;
    }

    var shortPieces = [];
    var longPieces = [];
    var mixedPieces = [];
    var i;
    var mom;
    var shortP;
    var longP;
    for (i = 0; i < 12; i++) {
        // make the regex if we don't have it already
        mom = createUTC([2000, i]);
        shortP = regexEscape(this.monthsShort(mom, ''));
        longP = regexEscape(this.months(mom, ''));
        shortPieces.push(shortP);
        longPieces.push(longP);
        mixedPieces.push(longP);
        mixedPieces.push(shortP);
    }
    // Sorting makes sure if one month (or abbr) is a prefix of another it
    // will match the longer piece.
    shortPieces.sort(cmpLenRev);
    longPieces.sort(cmpLenRev);
    mixedPieces.sort(cmpLenRev);

    this.uMonthsRegex = new RegExp('^(' + mixedPieces.join('|') + ')', 'i');
    this.uMonthsShortRegex = this.uMonthsRegex;
    this.uMonthsStrictRegex = new RegExp(
        '^(' + longPieces.join('|') + ')',
        'i'
    );
    this.uMonthsShortStrictRegex = new RegExp(
        '^(' + shortPieces.join('|') + ')',
        'i'
    );
}

/**
 * monthsShortRegex.
 * @param {*} isStrict - isStrict value
 * @returns {*} result
 */
function monthsShortRegex(isStrict) {
    if (this.uMonthsParseExact) {
        if (!hasOwnProp(this, 'uMonthsRegex')) {
            computeMonthsParse.call(this);
        }
        if (isStrict) {
            return this.uMonthsShortStrictRegex;
        }
        return this.uMonthsShortRegex;
    }
    if (!hasOwnProp(this, 'uMonthsShortRegex')) {
        this.uMonthsShortRegex = defaultMonthsShortRegex;
    }
    return this.uMonthsShortStrictRegex && isStrict
        ? this.uMonthsShortStrictRegex
        : this.uMonthsShortRegex;
}

/**
 * monthsRegex.
 * @param {*} isStrict - isStrict value
 * @returns {*} result
 */
function monthsRegex(isStrict) {
    if (this.uMonthsParseExact) {
        if (!hasOwnProp(this, 'uMonthsRegex')) {
            computeMonthsParse.call(this);
        }
        if (isStrict) {
            return this.uMonthsStrictRegex;
        }
        return this.uMonthsRegex;
    }
    if (!hasOwnProp(this, 'uMonthsRegex')) {
        this.uMonthsRegex = defaultMonthsRegex;
    }
    return this.uMonthsStrictRegex && isStrict
        ? this.uMonthsStrictRegex
        : this.uMonthsRegex;
}

exports.daysInMonth = daysInMonth;
exports.clearMonthsParseCache = clearMonthsParseCache;
exports.localeMonths = localeMonths;
exports.localeMonthsShort = localeMonthsShort;
exports.localeMonthsParse = localeMonthsParse;
exports.setMonth = setMonth;
exports.getSetMonth = getSetMonth;
exports.getDaysInMonth = getDaysInMonth;
exports.monthsShortRegex = monthsShortRegex;
exports.monthsRegex = monthsRegex;
exports.defaultLocaleMonths = defaultLocaleMonths;
exports.defaultLocaleMonthsShort = defaultLocaleMonthsShort;

get = require('../moment/get-set.js').get;

addFormatToken = require('../format/format.js').addFormatToken;

createUTC = require('../create/utc.js').createUTC;

// FORMATTING

addFormatToken('M', ['MM', 2], 'Mo', function () {
    return this.month() + 1;
});

addFormatToken('MMM', 0, 0, function (format) {
    return this.localeData().monthsShort(this, format);
});

addFormatToken('MMMM', 0, 0, function (format) {
    return this.localeData().months(this, format);
});

// PARSING

addRegexToken('M', match1to2, match1to2NoLeadingZero);

addRegexToken('MM', match1to2, match2);

addRegexToken('MMM', function (isStrict, locale) {
    return locale.monthsShortRegex(isStrict);
});

addRegexToken('MMMM', function (isStrict, locale) {
    return locale.monthsRegex(isStrict);
});

addParseToken(['M', 'MM'], function (input, array) {
    var arrayLocal = array;
    arrayLocal[MONTH] = toInt(input) - 1;
});

addParseToken(['MMM', 'MMMM'], function (input, array, config, token) {
    var arrayLocal = array;
    var month = config.uLocale.monthsParse(input, token, config.uStrict);
    // if we didn't find a month name, mark the date as invalid.
    if (month != null) {
        arrayLocal[MONTH] = month;
    } else {
        getParsingFlags(config).invalidMonth = input;
    }
});

// LOCALES

defaultLocaleMonths = 'January_February_March_April_May_June_July_August_September_October_November_December'.split(
    '_'
);

defaultLocaleMonthsShort = 'Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec'.split('_');

MONTHS_IN_FORMAT = /D[oD]?(\[[^[\]]*\]|\s)+MMMM?/;

defaultMonthsShortRegex = matchWord;

defaultMonthsRegex = matchWord;

monthsParseProperties = [
    'monthsParse',
    'longMonthsParse',
    'shortMonthsParse',
    'monthsRegex',
    'monthsShortRegex',
    'monthsStrictRegex',
    'monthsShortStrictRegex'
];

exports.daysInMonth = daysInMonth;
exports.clearMonthsParseCache = clearMonthsParseCache;
exports.localeMonths = localeMonths;
exports.localeMonthsShort = localeMonthsShort;
exports.localeMonthsParse = localeMonthsParse;
exports.setMonth = setMonth;
exports.getSetMonth = getSetMonth;
exports.getDaysInMonth = getDaysInMonth;
exports.monthsShortRegex = monthsShortRegex;
exports.monthsRegex = monthsRegex;
exports.defaultLocaleMonths = defaultLocaleMonths;
exports.defaultLocaleMonthsShort = defaultLocaleMonthsShort;
