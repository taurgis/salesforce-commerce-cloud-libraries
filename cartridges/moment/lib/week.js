'use strict';

var createUTC;
var regexEscape;
var fieldWeekdaysRegex;
var fieldWeekdaysShortRegex;
var fieldWeekdaysMinRegex;
var fieldWeekdaysStrictRegex;
var fieldWeekdaysShortStrictRegex;
var fieldWeekdaysMinStrictRegex;
var fieldEraYearOrdinalRegex;
var matchUnsigned;
var fieldErasRegex;
var fieldErasNameRegex;
var fieldErasAbbrRegex;
var fieldErasNarrowRegex;
var firstWeekOffset;
var daysInYear;
var weekOfYear;
var dayOfYearFromWeeks;
var createUTCDate;

var computeWeekdaysParse;

var matchEraAbbr;

var matchEraName;

var matchEraNarrow;

var matchEraYearOrdinal;

var computeErasParse;

var weeksInYear;

var getSetWeekYearHelper;

var setWeekAll;

/**
 * computeWeekdaysParse.
 */
computeWeekdaysParse = function () {
    /**
     * cmpLenRev.
     * @param {*} a - value
     * @param {*} b - value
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

    this[fieldWeekdaysRegex] = new RegExp('^(' + mixedPieces.join('|') + ')', 'i');
    this[fieldWeekdaysShortRegex] = this[fieldWeekdaysRegex];
    this[fieldWeekdaysMinRegex] = this[fieldWeekdaysRegex];

    this[fieldWeekdaysStrictRegex] = new RegExp(
        '^(' + longPieces.join('|') + ')',
        'i'
    );
    this[fieldWeekdaysShortStrictRegex] = new RegExp(
        '^(' + shortPieces.join('|') + ')',
        'i'
    );
    this[fieldWeekdaysMinStrictRegex] = new RegExp(
        '^(' + minPieces.join('|') + ')',
        'i'
    );
};

/**
 * matchEraAbbr.
 * @param {*} isStrict - value
 * @param {*} localeInner - value
 * @returns {*} result
 */
matchEraAbbr = function (isStrict, localeInner) {
    return localeInner.erasAbbrRegex(isStrict);
};

/**
 * matchEraName.
 * @param {*} isStrict - value
 * @param {*} localeInner - value
 * @returns {*} result
 */
matchEraName = function (isStrict, localeInner) {
    return localeInner.erasNameRegex(isStrict);
};

/**
 * matchEraNarrow.
 * @param {*} isStrict - value
 * @param {*} localeInner - value
 * @returns {*} result
 */
matchEraNarrow = function (isStrict, localeInner) {
    return localeInner.erasNarrowRegex(isStrict);
};

/**
 * matchEraYearOrdinal.
 * @param {*} isStrict - value
 * @param {*} localeInner - value
 * @returns {*} result
 */
matchEraYearOrdinal = function (isStrict, localeInner) {
    return localeInner[fieldEraYearOrdinalRegex] || matchUnsigned;
};

/**
 * computeErasParse.
 */
computeErasParse = function () {
    var abbrPieces = [];
    var namePieces = [];
    var narrowPieces = [];
    var mixedPieces = [];
    var i;
    var l;
    var erasName;
    var erasAbbr;
    var erasNarrow;
    var eras = this.eras();

    for (i = 0, l = eras.length; i < l; ++i) {
        erasName = regexEscape(eras[i].name);
        erasAbbr = regexEscape(eras[i].abbr);
        erasNarrow = regexEscape(eras[i].narrow);

        namePieces.push(erasName);
        abbrPieces.push(erasAbbr);
        narrowPieces.push(erasNarrow);
        mixedPieces.push(erasName);
        mixedPieces.push(erasAbbr);
        mixedPieces.push(erasNarrow);
    }

    this[fieldErasRegex] = new RegExp('^(' + mixedPieces.join('|') + ')', 'i');
    this[fieldErasNameRegex] = new RegExp('^(' + namePieces.join('|') + ')', 'i');
    this[fieldErasAbbrRegex] = new RegExp('^(' + abbrPieces.join('|') + ')', 'i');
    this[fieldErasNarrowRegex] = new RegExp(
        '^(' + narrowPieces.join('|') + ')',
        'i'
    );
};

/**
 * weeksInYear.
 * @param {*} year - value
 * @param {*} dow - value
 * @param {*} doy - value
 * @returns {*} result
 */
weeksInYear = function (year, dow, doy) {
    var weekOffset = firstWeekOffset(year, dow, doy);
    var weekOffsetNext = firstWeekOffset(year + 1, dow, doy);
    return (daysInYear(year) - weekOffset + weekOffsetNext) / 7;
};

/**
 * getSetWeekYearHelper.
 * @param {*} input - value
 * @param {*} week - value
 * @param {*} weekday - value
 * @param {*} dow - value
 * @param {*} doy - value
 * @returns {*} result
 */
getSetWeekYearHelper = function (input, week, weekday, dow, doy) {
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
};

/**
 * setWeekAll.
 * @param {*} weekYear - value
 * @param {*} week - value
 * @param {*} weekday - value
 * @param {*} dow - value
 * @param {*} doy - value
 * @returns {*} result
 */
setWeekAll = function (weekYear, week, weekday, dow, doy) {
    var dayOfYearData = dayOfYearFromWeeks(weekYear, week, weekday, dow, doy);
    var date = createUTCDate(dayOfYearData.year, 0, dayOfYearData.dayOfYear);

    this.year(date.getUTCFullYear());
    this.month(date.getUTCMonth());
    this.date(date.getUTCDate());
    return this;
};

var fieldA = '_a';

fieldEraYearOrdinalRegex = '_eraYearOrdinalRegex';

var fieldEras = '_eras';

fieldErasAbbrRegex = '_erasAbbrRegex';

fieldErasNameRegex = '_erasNameRegex';

fieldErasNarrowRegex = '_erasNarrowRegex';

fieldErasRegex = '_erasRegex';

var fieldFullWeekdaysParse = '_fullWeekdaysParse';

var fieldLocale = '_locale';

var fieldMinWeekdaysParse = '_minWeekdaysParse';

var fieldShortWeekdaysParse = '_shortWeekdaysParse';

var fieldStrict = '_strict';

var fieldWeek = '_week';

var fieldWeekdays = '_weekdays';

var fieldWeekdaysMin = '_weekdaysMin';

fieldWeekdaysMinRegex = '_weekdaysMinRegex';

fieldWeekdaysMinStrictRegex = '_weekdaysMinStrictRegex';

var fieldWeekdaysParse = '_weekdaysParse';

var fieldWeekdaysParseExact = '_weekdaysParseExact';

fieldWeekdaysRegex = '_weekdaysRegex';

var fieldWeekdaysShort = '_weekdaysShort';

fieldWeekdaysShortRegex = '_weekdaysShortRegex';

fieldWeekdaysShortStrictRegex = '_weekdaysShortStrictRegex';

fieldWeekdaysStrictRegex = '_weekdaysStrictRegex';

var moment = require('../moment');

var I = moment.momentInternals;

var HOUR = I.HOUR;

var MINUTE = I.MINUTE;

var YEAR = I.YEAR;

var addFormatToken = I.addFormatToken;

var addParseToken = I.addParseToken;

var addRegexToken = I.addRegexToken;

var addWeekParseToken = I.addWeekParseToken;

createUTC = I.createUTC;

createUTCDate = I.createUTCDate;

daysInYear = I.daysInYear;

var get = I.get;

var getLocale = I.getLocale;

var getParsingFlags = I.getParsingFlags;

var hasOwnProp = I.hasOwnProp;

var hooks = I.hooks;

var indexOf = I.indexOf;

var isArray = I.isArray;

var match1to2 = I.match1to2;

var match1to2NoLeadingZero = I.match1to2NoLeadingZero;

var match1to4 = I.match1to4;

var match1to6 = I.match1to6;

var match2 = I.match2;

var match4 = I.match4;

var match5to6 = I.match5to6;

var match6 = I.match6;

var matchSigned = I.matchSigned;

matchUnsigned = I.matchUnsigned;

var matchWord = I.matchWord;

regexEscape = I.regexEscape;

var toInt = I.toInt;

var zeroFill = I.zeroFill;

// HELPERS

/**
 * parseWeekday.
 * @param {*} input - value
 * @param {*} localeInner - value
 * @returns {*} result
 */
function parseWeekday(input, localeInner) {
    var inputLocal = input;
    if (typeof inputLocal !== 'string') {
        return inputLocal;
    }

    if (!isNaN(inputLocal)) {
        return parseInt(inputLocal, 10);
    }

    inputLocal = localeInner.weekdaysParse(inputLocal);
    if (typeof inputLocal === 'number') {
        return inputLocal;
    }

    return null;
}

/**
 * parseIsoWeekday.
 * @param {*} input - value
 * @param {*} localeInner - value
 * @returns {*} result
 */
function parseIsoWeekday(input, localeInner) {
    if (typeof input === 'string') {
        return localeInner.weekdaysParse(input) % 7 || 7;
    }
    return isNaN(input) ? null : input;
}

// LOCALES
/**
 * shiftWeekdays.
 * @param {*} ws - value
 * @param {*} n - value
 * @returns {*} result
 */
function shiftWeekdays(ws, n) {
    return ws.slice(n, 7).concat(ws.slice(0, n));
}

var defaultWeekdaysRegex = matchWord;

var defaultWeekdaysShortRegex = matchWord;

var defaultWeekdaysMinRegex = matchWord;

var weekdaysParseProperties = [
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

/**
 * clearWeekdaysParseCache.
 * @param {*} localeInner - value
 * @param {*} config - value
 */
function clearWeekdaysParseCache(localeInner, config) {
    var localeLocal = localeInner;
    var i; var
        prop;
    for (i = 0; i < weekdaysParseProperties.length; i++) {
        prop = weekdaysParseProperties[i];
        if (!hasOwnProp(config, prop)) {
            delete localeLocal['_' + prop];
        }
    }
}

/**
 * localeWeekdays.
 * @param {*} m - value
 * @param {*} formatInner - value
 * @returns {*} result
 */
function localeWeekdays(m, formatInner) {
    var weekdays = (function () {
        if (isArray(this[fieldWeekdays])) {
            return (this[fieldWeekdays]);
        }
        return (this[fieldWeekdays][
            m && m !== true && this[fieldWeekdays].isFormat.test(formatInner)
                ? 'format'
                : 'standalone'
        ]);
    }.call(this));
    return (function () {
        if (m === true) {
            return (shiftWeekdays(weekdays, this[fieldWeek].dow));
        }
        return (m
            ? weekdays[m.day()]
            : weekdays);
    }.call(this));
}

/**
 * localeWeekdaysShort.
 * @param {*} m - value
 * @returns {*} result
 */
function localeWeekdaysShort(m) {
    return (function () {
        if (m === true) {
            return (shiftWeekdays(this[fieldWeekdaysShort], this[fieldWeek].dow));
        }
        return (m
            ? this[fieldWeekdaysShort][m.day()]
            : this[fieldWeekdaysShort]);
    }.call(this));
}

/**
 * localeWeekdaysMin.
 * @param {*} m - value
 * @returns {*} result
 */
function localeWeekdaysMin(m) {
    return (function () {
        if (m === true) {
            return (shiftWeekdays(this[fieldWeekdaysMin], this[fieldWeek].dow));
        }
        return (m
            ? this[fieldWeekdaysMin][m.day()]
            : this[fieldWeekdaysMin]);
    }.call(this));
}

/**
 * handleStrictParse.
 * @param {*} weekdayName - value
 * @param {*} formatInner - value
 * @param {*} strict - value
 * @returns {*} result
 */
function handleStrictParse(weekdayName, formatInner, strict) {
    var i;
    var ii;
    var mom;
    var llc = weekdayName.toLocaleLowerCase();
    if (!this[fieldWeekdaysParse]) {
        this[fieldWeekdaysParse] = [];
        this[fieldShortWeekdaysParse] = [];
        this[fieldMinWeekdaysParse] = [];

        for (i = 0; i < 7; ++i) {
            mom = createUTC([2000, 1]).day(i);
            this[fieldMinWeekdaysParse][i] = this.weekdaysMin(
                mom,
                ''
            ).toLocaleLowerCase();
            this[fieldShortWeekdaysParse][i] = this.weekdaysShort(
                mom,
                ''
            ).toLocaleLowerCase();
            this[fieldWeekdaysParse][i] = this.weekdays(mom, '').toLocaleLowerCase();
        }
    }

    if (strict) {
        if (formatInner === 'dddd') {
            ii = indexOf.call(this[fieldWeekdaysParse], llc);
            return ii !== -1 ? ii : null;
        } if (formatInner === 'ddd') {
            ii = indexOf.call(this[fieldShortWeekdaysParse], llc);
            return ii !== -1 ? ii : null;
        }
        ii = indexOf.call(this[fieldMinWeekdaysParse], llc);
        return ii !== -1 ? ii : null;
    }
    if (formatInner === 'dddd') {
        ii = indexOf.call(this[fieldWeekdaysParse], llc);
        if (ii !== -1) {
            return ii;
        }
        ii = indexOf.call(this[fieldShortWeekdaysParse], llc);
        if (ii !== -1) {
            return ii;
        }
        ii = indexOf.call(this[fieldMinWeekdaysParse], llc);
        return ii !== -1 ? ii : null;
    } if (formatInner === 'ddd') {
        ii = indexOf.call(this[fieldShortWeekdaysParse], llc);
        if (ii !== -1) {
            return ii;
        }
        ii = indexOf.call(this[fieldWeekdaysParse], llc);
        if (ii !== -1) {
            return ii;
        }
        ii = indexOf.call(this[fieldMinWeekdaysParse], llc);
        return ii !== -1 ? ii : null;
    }
    ii = indexOf.call(this[fieldMinWeekdaysParse], llc);
    if (ii !== -1) {
        return ii;
    }
    ii = indexOf.call(this[fieldWeekdaysParse], llc);
    if (ii !== -1) {
        return ii;
    }
    ii = indexOf.call(this[fieldShortWeekdaysParse], llc);
    return ii !== -1 ? ii : null;
}

/**
 * localeWeekdaysParse.
 * @param {*} weekdayName - value
 * @param {*} formatInner - value
 * @param {*} strict - value
 * @returns {*} result
 */
function localeWeekdaysParse(weekdayName, formatInner, strict) {
    var i; var mom; var
        regex;

    if (this[fieldWeekdaysParseExact]) {
        return handleStrictParse.call(this, weekdayName, formatInner, strict);
    }

    if (!this[fieldWeekdaysParse]) {
        this[fieldWeekdaysParse] = [];
        this[fieldMinWeekdaysParse] = [];
        this[fieldShortWeekdaysParse] = [];
        this[fieldFullWeekdaysParse] = [];
    }

    for (i = 0; i < 7; i++) {
        // make the regex if we don't have it already

        mom = createUTC([2000, 1]).day(i);
        if (strict && !this[fieldFullWeekdaysParse][i]) {
            this[fieldFullWeekdaysParse][i] = new RegExp(
                '^' + this.weekdays(mom, '').replace('.', '\\.?') + '$',
                'i'
            );
            this[fieldShortWeekdaysParse][i] = new RegExp(
                '^' + this.weekdaysShort(mom, '').replace('.', '\\.?') + '$',
                'i'
            );
            this[fieldMinWeekdaysParse][i] = new RegExp(
                '^' + this.weekdaysMin(mom, '').replace('.', '\\.?') + '$',
                'i'
            );
        }
        if (!this[fieldWeekdaysParse][i]) {
            regex = '^'
                + this.weekdays(mom, '')
                + '|^'
                + this.weekdaysShort(mom, '')
                + '|^'
                + this.weekdaysMin(mom, '');
            this[fieldWeekdaysParse][i] = new RegExp(regex.replace('.', ''), 'i');
        }
        // test the regex
        if (
            strict
            && formatInner === 'dddd'
            && this[fieldFullWeekdaysParse][i].test(weekdayName)
        ) {
            return i;
        } if (
            strict
            && formatInner === 'ddd'
            && this[fieldShortWeekdaysParse][i].test(weekdayName)
        ) {
            return i;
        } if (
            strict
            && formatInner === 'dd'
            && this[fieldMinWeekdaysParse][i].test(weekdayName)
        ) {
            return i;
        } if (!strict && this[fieldWeekdaysParse][i].test(weekdayName)) {
            return i;
        }
    }
    return null;
}

// MOMENTS

/**
 * getSetDayOfWeek.
 * @param {*} input - value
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
 * @param {*} input - value
 * @returns {*} result
 */
function getSetLocaleDayOfWeek(input) {
    if (!this.isValid()) {
        return input != null ? this : NaN;
    }
    var weekday = (this.day() + 7 - this.localeData()[fieldWeek].dow) % 7;
    return input == null ? weekday : this.add(input - weekday, 'd');
}

/**
 * getSetISODayOfWeek.
 * @param {*} input - value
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
 * weekdaysRegex.
 * @param {*} isStrict - value
 * @returns {*} result
 */
function weekdaysRegex(isStrict) {
    if (this[fieldWeekdaysParseExact]) {
        if (!hasOwnProp(this, '_weekdaysRegex')) {
            computeWeekdaysParse.call(this);
        }
        if (isStrict) {
            return this[fieldWeekdaysStrictRegex];
        }
        return this[fieldWeekdaysRegex];
    }
    if (!hasOwnProp(this, '_weekdaysRegex')) {
        this[fieldWeekdaysRegex] = defaultWeekdaysRegex;
    }
    return this[fieldWeekdaysStrictRegex] && isStrict
        ? this[fieldWeekdaysStrictRegex]
        : this[fieldWeekdaysRegex];
}

/**
 * weekdaysShortRegex.
 * @param {*} isStrict - value
 * @returns {*} result
 */
function weekdaysShortRegex(isStrict) {
    if (this[fieldWeekdaysParseExact]) {
        if (!hasOwnProp(this, '_weekdaysRegex')) {
            computeWeekdaysParse.call(this);
        }
        if (isStrict) {
            return this[fieldWeekdaysShortStrictRegex];
        }
        return this[fieldWeekdaysShortRegex];
    }
    if (!hasOwnProp(this, '_weekdaysShortRegex')) {
        this[fieldWeekdaysShortRegex] = defaultWeekdaysShortRegex;
    }
    return this[fieldWeekdaysShortStrictRegex] && isStrict
        ? this[fieldWeekdaysShortStrictRegex]
        : this[fieldWeekdaysShortRegex];
}

/**
 * weekdaysMinRegex.
 * @param {*} isStrict - value
 * @returns {*} result
 */
function weekdaysMinRegex(isStrict) {
    if (this[fieldWeekdaysParseExact]) {
        if (!hasOwnProp(this, '_weekdaysRegex')) {
            computeWeekdaysParse.call(this);
        }
        if (isStrict) {
            return this[fieldWeekdaysMinStrictRegex];
        }
        return this[fieldWeekdaysMinRegex];
    }
    if (!hasOwnProp(this, '_weekdaysMinRegex')) {
        this[fieldWeekdaysMinRegex] = defaultWeekdaysMinRegex;
    }
    return this[fieldWeekdaysMinStrictRegex] && isStrict
        ? this[fieldWeekdaysMinStrictRegex]
        : this[fieldWeekdaysMinRegex];
}

/**
 * localeEras.
 * @param {*} m - value
 * @param {*} formatInner - value
 * @returns {*} result
 */
function localeEras(m, formatInner) {
    var i;
    if (m && formatInner) {
        i = 0;
    }
    var l;
    var date;
    var eras = this[fieldEras] || getLocale('en')[fieldEras];
    for (i = 0, l = eras.length; i < l; ++i) {
        switch (typeof eras[i].since) {
            case 'string':
                // truncate time
                date = moment(eras[i].since).startOf('day');
                eras[i].since = date.valueOf();
                break;
            default:
                break;
        }

        switch (typeof eras[i].until) {
            case 'undefined':
                eras[i].until = +Infinity;
                break;
            case 'string':
                // truncate time
                date = moment(eras[i].until).startOf('day').valueOf();
                eras[i].until = date.valueOf();
                break;
            default:
                break;
        }
    }
    return eras;
}

/**
 * localeErasParse.
 * @param {*} eraName - value
 * @param {*} formatInner - value
 * @param {*} strict - value
 * @returns {*} result
 */
function localeErasParse(eraName, formatInner, strict) {
    var eraNameLocal = eraName;
    var i;
    var l;
    var eras = this.eras();
    var name;
    var abbr;
    var narrow;
    eraNameLocal = eraNameLocal.toUpperCase();

    for (i = 0, l = eras.length; i < l; ++i) {
        name = eras[i].name.toUpperCase();
        abbr = eras[i].abbr.toUpperCase();
        narrow = eras[i].narrow.toUpperCase();

        if (strict) {
            switch (formatInner) {
                case 'N':
                case 'NN':
                case 'NNN':
                    if (abbr === eraNameLocal) {
                        return eras[i];
                    }
                    break;

                case 'NNNN':
                    if (name === eraNameLocal) {
                        return eras[i];
                    }
                    break;

                case 'NNNNN':
                    if (narrow === eraNameLocal) {
                        return eras[i];
                    }
                    break;
                default:
                    break;
            }
        } else if ([name, abbr, narrow].indexOf(eraNameLocal) >= 0) {
            return eras[i];
        }
    }
    return undefined;
}

/**
 * localeErasConvertYear.
 * @param {*} era - value
 * @param {*} year - value
 * @returns {*} result
 */
function localeErasConvertYear(era, year) {
    var dir = era.since <= era.until ? +1 : -1;
    if (year === undefined) {
        return moment(era.since).year();
    }
    return moment(era.since).year() + (year - era.offset) * dir;
}

/**
 * getEraName.
 * @returns {*} result
 */
function getEraName() {
    var i;
    var l;
    var val;
    var eras = this.localeData().eras();
    for (i = 0, l = eras.length; i < l; ++i) {
        // truncate time
        val = this.clone().startOf('day').valueOf();

        if (eras[i].since <= val && val <= eras[i].until) {
            return eras[i].name;
        }
        if (eras[i].until <= val && val <= eras[i].since) {
            return eras[i].name;
        }
    }

    return '';
}

/**
 * getEraNarrow.
 * @returns {*} result
 */
function getEraNarrow() {
    var i;
    var l;
    var val;
    var eras = this.localeData().eras();
    for (i = 0, l = eras.length; i < l; ++i) {
        // truncate time
        val = this.clone().startOf('day').valueOf();

        if (eras[i].since <= val && val <= eras[i].until) {
            return eras[i].narrow;
        }
        if (eras[i].until <= val && val <= eras[i].since) {
            return eras[i].narrow;
        }
    }

    return '';
}

/**
 * getEraAbbr.
 * @returns {*} result
 */
function getEraAbbr() {
    var i;
    var l;
    var val;
    var eras = this.localeData().eras();
    for (i = 0, l = eras.length; i < l; ++i) {
        // truncate time
        val = this.clone().startOf('day').valueOf();

        if (eras[i].since <= val && val <= eras[i].until) {
            return eras[i].abbr;
        }
        if (eras[i].until <= val && val <= eras[i].since) {
            return eras[i].abbr;
        }
    }

    return '';
}

/**
 * getEraYear.
 * @returns {*} result
 */
function getEraYear() {
    var i;
    var l;
    var dir;
    var val;
    var eras = this.localeData().eras();
    for (i = 0, l = eras.length; i < l; ++i) {
        dir = eras[i].since <= eras[i].until ? +1 : -1;

        // truncate time
        val = this.clone().startOf('day').valueOf();

        if (
            (eras[i].since <= val && val <= eras[i].until)
            || (eras[i].until <= val && val <= eras[i].since)
        ) {
            return (
                (this.year() - moment(eras[i].since).year()) * dir
                + eras[i].offset
            );
        }
    }

    return this.year();
}

/**
 * erasNameRegex.
 * @param {*} isStrict - value
 * @returns {*} result
 */
function erasNameRegex(isStrict) {
    if (!hasOwnProp(this, '_erasNameRegex')) {
        computeErasParse.call(this);
    }
    return isStrict ? this[fieldErasNameRegex] : this[fieldErasRegex];
}

/**
 * erasAbbrRegex.
 * @param {*} isStrict - value
 * @returns {*} result
 */
function erasAbbrRegex(isStrict) {
    if (!hasOwnProp(this, '_erasAbbrRegex')) {
        computeErasParse.call(this);
    }
    return isStrict ? this[fieldErasAbbrRegex] : this[fieldErasRegex];
}

/**
 * erasNarrowRegex.
 * @param {*} isStrict - value
 * @returns {*} result
 */
function erasNarrowRegex(isStrict) {
    if (!hasOwnProp(this, '_erasNarrowRegex')) {
        computeErasParse.call(this);
    }
    return isStrict ? this[fieldErasNarrowRegex] : this[fieldErasRegex];
}

/* units/week-calendar-utils.js */

// start-of-first-week - start-of-year
/**
 * firstWeekOffset.
 * @param {*} year - value
 * @param {*} dow - value
 * @param {*} doy - value
 * @returns {*} result
 */
firstWeekOffset = function (year, dow, doy) {
    var // first-week day -- which january is always in the first week (4 for iso, 1 for other)
        fwd = 7 + dow - doy;
        // first-week day local weekday -- which local weekday is fwd
    var fwdlw = (7 + createUTCDate(year, 0, fwd).getUTCDay() - dow) % 7;

    return -fwdlw + fwd - 1;
};

// https://en.wikipedia.org/wiki/ISO_week_date#Calculating_a_date_given_the_year.2C_week_number_and_weekday
/**
 * dayOfYearFromWeeks.
 * @param {*} year - value
 * @param {*} week - value
 * @param {*} weekday - value
 * @param {*} dow - value
 * @param {*} doy - value
 * @returns {*} result
 */
dayOfYearFromWeeks = function (year, week, weekday, dow, doy) {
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
};

/**
 * weekOfYearFromDayOfYear.
 * @param {*} year - value
 * @param {*} dayOfYear - value
 * @param {*} dow - value
 * @param {*} doy - value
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
 * @param {*} mom - value
 * @param {*} dow - value
 * @param {*} doy - value
 * @returns {*} result
 */
weekOfYear = function (mom, dow, doy) {
    return weekOfYearFromDayOfYear(mom.year(), mom.dayOfYear(), dow, doy);
};

/**
 * weekOfYearFromDate.
 * @param {*} year - value
 * @param {*} month - value
 * @param {*} date - value
 * @param {*} dow - value
 * @param {*} doy - value
 * @returns {*} result
 */
function weekOfYearFromDate(year, month, date, dow, doy) {
    var dayOfYear = Math.round(
        (createUTCDate(year, month, date) - createUTCDate(year, 0, 1))
                / 864e5
    ) + 1;

    return weekOfYearFromDayOfYear(year, dayOfYear, dow, doy);
}

/**
 * addWeekYearFormatToken.
 * @param {*} token - value
 * @param {*} getter - value
 */
function addWeekYearFormatToken(token, getter) {
    addFormatToken(0, [token, token.length], 0, getter);
}

// MOMENTS

/**
 * getSetWeekYear.
 * @param {*} input - value
 * @returns {*} result
 */
function getSetWeekYear(input) {
    return getSetWeekYearHelper.call(
        this,
        input,
        this.week(),
        this.weekday() + this.localeData()[fieldWeek].dow,
        this.localeData()[fieldWeek].dow,
        this.localeData()[fieldWeek].doy
    );
}

/**
 * getSetISOWeekYear.
 * @param {*} input - value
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
    var weekInfo = this.localeData()[fieldWeek];
    return weeksInYear(this.year(), weekInfo.dow, weekInfo.doy);
}

/**
 * getWeeksInWeekYear.
 * @returns {*} result
 */
function getWeeksInWeekYear() {
    var weekInfo = this.localeData()[fieldWeek];
    return weeksInYear(this.weekYear(), weekInfo.dow, weekInfo.doy);
}

// HELPERS

// LOCALES

/**
 * localeWeek.
 * @param {*} mom - value
 * @returns {*} result
 */
function localeWeek(mom) {
    return weekOfYear(mom, this[fieldWeek].dow, this[fieldWeek].doy).week;
}

/**
 * localeFirstDayOfWeek.
 * @returns {*} result
 */
function localeFirstDayOfWeek() {
    return this[fieldWeek].dow;
}

/**
 * localeFirstDayOfYear.
 * @returns {*} result
 */
function localeFirstDayOfYear() {
    return this[fieldWeek].doy;
}

// MOMENTS

/**
 * getSetWeek.
 * @param {*} input - value
 * @returns {*} result
 */
function getSetWeek(input) {
    var week = this.localeData().week(this);
    return input == null ? week : this.add((input - week) * 7, 'd');
}

/**
 * getSetISOWeek.
 * @param {*} input - value
 * @returns {*} result
 */
function getSetISOWeek(input) {
    var week = weekOfYear(this, 1, 4).week;
    return input == null ? week : this.add((input - week) * 7, 'd');
}

/* units/day-of-week.js */

// FORMATTING

addFormatToken('d', 0, 'do', 'day');

addFormatToken('dd', 0, 0, function (formatInner) {
    return this.localeData().weekdaysMin(this, formatInner);
});

addFormatToken('ddd', 0, 0, function (formatInner) {
    return this.localeData().weekdaysShort(this, formatInner);
});

addFormatToken('dddd', 0, 0, function (formatInner) {
    return this.localeData().weekdays(this, formatInner);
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

addRegexToken('dd', function (isStrict, localeInner) {
    return localeInner.weekdaysMinRegex(isStrict);
});

addRegexToken('ddd', function (isStrict, localeInner) {
    return localeInner.weekdaysShortRegex(isStrict);
});

addRegexToken('dddd', function (isStrict, localeInner) {
    return localeInner.weekdaysRegex(isStrict);
});

addWeekParseToken(['dd', 'ddd', 'dddd'], function (input, week, config, token) {
    var weekLocal = week;
    var weekday = config[fieldLocale].weekdaysParse(input, token, config[fieldStrict]);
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
    var weekdayEnd = input.length - 4;

    weekLocal.e = toInt(input.substr(0, weekdayEnd));
    var configLocal = config;
    configLocal[fieldA][HOUR] = toInt(input.substr(weekdayEnd, 2));
    configLocal[fieldA][MINUTE] = toInt(input.substr(weekdayEnd + 2));
});

/* units/era.js */

addFormatToken('N', 0, 0, 'eraAbbr');

addFormatToken('NN', 0, 0, 'eraAbbr');

addFormatToken('NNN', 0, 0, 'eraAbbr');

addFormatToken('NNNN', 0, 0, 'eraName');

addFormatToken('NNNNN', 0, 0, 'eraNarrow');

addFormatToken('y', ['y', 1], 'yo', 'eraYear');

addFormatToken('y', ['yy', 2], 0, 'eraYear');

addFormatToken('y', ['yyy', 3], 0, 'eraYear');

addFormatToken('y', ['yyyy', 4], 0, 'eraYear');

addRegexToken('N', matchEraAbbr);

addRegexToken('NN', matchEraAbbr);

addRegexToken('NNN', matchEraAbbr);

addRegexToken('NNNN', matchEraName);

addRegexToken('NNNNN', matchEraNarrow);

addParseToken(
    ['N', 'NN', 'NNN', 'NNNN', 'NNNNN'],
    function (input, array, config, token) {
        var era = config[fieldLocale].erasParse(input, token, config[fieldStrict]);
        if (era) {
            getParsingFlags(config).era = era;
        } else {
            getParsingFlags(config).invalidEra = input;
        }
    }
);

addRegexToken('y', matchUnsigned);

addRegexToken('yy', matchUnsigned);

addRegexToken('yyy', matchUnsigned);

addRegexToken('yyyy', matchUnsigned);

addRegexToken('yo', matchEraYearOrdinal);

addParseToken(['y', 'yy', 'yyy', 'yyyy'], YEAR);

addParseToken(['yo'], function (input, array, config) {
    var arrayLocal = array;
    var match;
    if (config[fieldLocale][fieldEraYearOrdinalRegex]) {
        match = input.match(config[fieldLocale][fieldEraYearOrdinalRegex]);
    }

    if (config[fieldLocale].eraYearOrdinalParse) {
        arrayLocal[YEAR] = config[fieldLocale].eraYearOrdinalParse(input, match);
    } else {
        arrayLocal[YEAR] = parseInt(input, 10);
    }
});

/* units/week-year.js */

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
    function (input, week, config, token) {
        var weekLocal = week;
        weekLocal[token.substr(0, 2)] = toInt(input);
    }
);

addWeekParseToken(['gg', 'GG'], function (input, week, config, token) {
    var weekLocal = week;
    weekLocal[token] = hooks.parseTwoDigitYear(input);
});

/* units/week.js */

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
    function (input, week, config, token) {
        var weekLocal = week;
        weekLocal[token.substr(0, 1)] = toInt(input);
    }
);

module.exports = {
    weekOfYearFromDate: weekOfYearFromDate,
    weeksInYear: weeksInYear,
    dayOfYearFromWeeks: dayOfYearFromWeeks,
    clearWeekdaysParseCache: clearWeekdaysParseCache,
    getEraName: getEraName,
    getEraNarrow: getEraNarrow,
    getEraAbbr: getEraAbbr,
    getEraYear: getEraYear,
    getSetWeekYear: getSetWeekYear,
    getSetISOWeekYear: getSetISOWeekYear,
    getSetWeek: getSetWeek,
    getSetISOWeek: getSetISOWeek,
    getWeeksInYear: getWeeksInYear,
    getWeeksInWeekYear: getWeeksInWeekYear,
    getISOWeeksInYear: getISOWeeksInYear,
    getISOWeeksInISOWeekYear: getISOWeeksInISOWeekYear,
    getSetDayOfWeek: getSetDayOfWeek,
    getSetLocaleDayOfWeek: getSetLocaleDayOfWeek,
    getSetISODayOfWeek: getSetISODayOfWeek,
    localeEras: localeEras,
    localeErasParse: localeErasParse,
    localeErasConvertYear: localeErasConvertYear,
    erasAbbrRegex: erasAbbrRegex,
    erasNameRegex: erasNameRegex,
    erasNarrowRegex: erasNarrowRegex,
    localeWeek: localeWeek,
    localeFirstDayOfYear: localeFirstDayOfYear,
    localeFirstDayOfWeek: localeFirstDayOfWeek,
    localeWeekdays: localeWeekdays,
    localeWeekdaysMin: localeWeekdaysMin,
    localeWeekdaysShort: localeWeekdaysShort,
    localeWeekdaysParse: localeWeekdaysParse,
    weekdaysRegex: weekdaysRegex,
    weekdaysShortRegex: weekdaysShortRegex,
    weekdaysMinRegex: weekdaysMinRegex
};
