'use strict';

var coreMoment = require('../moment');
var x1 = { exports: {} };
var x2 = { exports: {} };
var x3 = { exports: {} };
var x4 = { exports: {} };
var x5 = { exports: {} };
var fieldA = '_a';
var fieldFullWeekdaysParse = '_fullWeekdaysParse';
var v1n0 = '_locale';
var fieldMinWeekdaysParse = '_minWeekdaysParse';
var fieldShortWeekdaysParse = '_shortWeekdaysParse';
var v1n1 = '_strict';
var v1n2 = '_week';
var fieldWeekdays = '_weekdays';
var fieldWeekdaysMin = '_weekdaysMin';
var fieldWeekdaysMinRegex = '_weekdaysMinRegex';
var fieldWeekdaysMinStrictRegex = '_weekdaysMinStrictRegex';
var fieldWeekdaysParse = '_weekdaysParse';
var fieldWeekdaysParseExact = '_weekdaysParseExact';
var fieldWeekdaysRegex = '_weekdaysRegex';
var fieldWeekdaysShort = '_weekdaysShort';
var fieldWeekdaysShortRegex = '_weekdaysShortRegex';
var fieldWeekdaysShortStrictRegex = '_weekdaysShortStrictRegex';
var fieldWeekdaysStrictRegex = '_weekdaysStrictRegex';
var defaultLocaleWeekdays;
var defaultLocaleWeekdaysShort;
var defaultLocaleWeekdaysMin;
var defaultWeekdaysRegex;
var defaultWeekdaysShortRegex;
var defaultWeekdaysMinRegex;
var weekdaysParseProperties;
var v1n3 = require('../moment').momentModules['lib/parse/regex.js'].addRegexToken;
var v1n4 = require('../moment').momentModules['lib/parse/regex.js'].match1to2;
var match5to6 = require('../moment').momentModules['lib/parse/regex.js'].match5to6;
var matchWord = require('../moment').momentModules['lib/parse/regex.js'].matchWord;
var v1n5 = require('../moment').momentModules['lib/parse/regex.js'].regexEscape;
var v1n6 = require('../moment').momentModules['lib/parse/token.js'].addWeekParseToken;
var HOUR = require('../moment').momentModules['lib/units/constants.js'].HOUR;
var MINUTE = require('../moment').momentModules['lib/units/constants.js'].MINUTE;
var v1n7 = require('../moment').momentModules['lib/utils/to-int.js'];
var zeroFill = require('../moment').momentModules['lib/utils/zero-fill.js'];
var isArray = require('../moment').momentModules['lib/utils/is-array.js'];
var indexOf = require('../moment').momentModules['lib/utils/index-of.js'];
var v1n8 = require('../moment').momentModules['lib/utils/has-own-prop.js'];
var v1n9 = require('../moment').momentModules['lib/create/parsing-flags.js'];
var get;
var v1n10;
var createUTC;
/**
 * parseWeekday.
 * @param {*} input - value
 * @param {*} locale - value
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
 * @param {*} input - value
 * @param {*} locale - value
 * @returns {*} result
 */
function parseIsoWeekday(input, locale) {
    if (typeof input === 'string') {
        return locale.weekdaysParse(input) % 7 || 7;
    }
    return isNaN(input) ? null : input;
}
/**
 * shiftWeekdays.
 * @param {*} ws - value
 * @param {*} n - value
 * @returns {*} result
 */
function shiftWeekdays(ws, n) {
    return ws.slice(n, 7).concat(ws.slice(0, n));
}
/**
 * clearWeekdaysParseCache.
 * @param {*} locale - value
 * @param {*} config - value
 */
function clearWeekdaysParseCache(locale, config) {
    var localeLocal = locale;
    var i; var
        prop;
    for (i = 0; i < weekdaysParseProperties.length; i++) {
        prop = weekdaysParseProperties[i];
        if (!v1n8(config, prop)) {
            delete localeLocal['_' + prop];
        }
    }
}
/**
 * localeWeekdays.
 * @param {*} m - value
 * @param {*} format - value
 * @returns {*} result
 */
function localeWeekdays(m, format) {
    var weekdays = isArray(this[fieldWeekdays])
        ? this[fieldWeekdays]
        : this[fieldWeekdays][
            m && m !== true && this[fieldWeekdays].isFormat.test(format)
                ? 'format'
                : 'standalone'
        ];
    return (function () {
        if (m === true) {
            return (shiftWeekdays(weekdays, this[v1n2].dow));
        }
        if (m) {
            return (weekdays[m.day()]);
        }
        return (weekdays);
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
            return (shiftWeekdays(this[fieldWeekdaysShort], this[v1n2].dow));
        }
        if (m) {
            return (this[fieldWeekdaysShort][m.day()]);
        }
        return (this[fieldWeekdaysShort]);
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
            return (shiftWeekdays(this[fieldWeekdaysMin], this[v1n2].dow));
        }
        if (m) {
            return (this[fieldWeekdaysMin][m.day()]);
        }
        return (this[fieldWeekdaysMin]);
    }.call(this));
}
/**
 * handleStrictParse.
 * @param {*} weekdayName - value
 * @param {*} format - value
 * @param {*} strict - value
 * @returns {*} result
 */
function handleStrictParse(weekdayName, format, strict) {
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
        if (format === 'dddd') {
            ii = indexOf.call(this[fieldWeekdaysParse], llc);
            return ii !== -1 ? ii : null;
        } if (format === 'ddd') {
            ii = indexOf.call(this[fieldShortWeekdaysParse], llc);
            return ii !== -1 ? ii : null;
        }
        ii = indexOf.call(this[fieldMinWeekdaysParse], llc);
        return ii !== -1 ? ii : null;
    }
    if (format === 'dddd') {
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
    } if (format === 'ddd') {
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
 * @param {*} format - value
 * @param {*} strict - value
 * @returns {*} result
 */
function localeWeekdaysParse(weekdayName, format, strict) {
    var i; var mom; var
        regex;
    if (this[fieldWeekdaysParseExact]) {
        return handleStrictParse.call(this, weekdayName, format, strict);
    }
    if (!this[fieldWeekdaysParse]) {
        this[fieldWeekdaysParse] = [];
        this[fieldMinWeekdaysParse] = [];
        this[fieldShortWeekdaysParse] = [];
        this[fieldFullWeekdaysParse] = [];
    }
    for (i = 0; i < 7; i++) {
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
        if (
            strict
            && format === 'dddd'
            && this[fieldFullWeekdaysParse][i].test(weekdayName)
        ) {
            return i;
        } if (
            strict
            && format === 'ddd'
            && this[fieldShortWeekdaysParse][i].test(weekdayName)
        ) {
            return i;
        } if (
            strict
            && format === 'dd'
            && this[fieldMinWeekdaysParse][i].test(weekdayName)
        ) {
            return i;
        } if (!strict && this[fieldWeekdaysParse][i].test(weekdayName)) {
            return i;
        }
    }
    return undefined;
}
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
    var weekday = (this.day() + 7 - this.localeData()[v1n2].dow) % 7;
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
        mom = createUTC([2000, 1]).day(i);
        minp = v1n5(this.weekdaysMin(mom, ''));
        shortp = v1n5(this.weekdaysShort(mom, ''));
        longp = v1n5(this.weekdays(mom, ''));
        minPieces.push(minp);
        shortPieces.push(shortp);
        longPieces.push(longp);
        mixedPieces.push(minp);
        mixedPieces.push(shortp);
        mixedPieces.push(longp);
    }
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
}
/**
 * weekdaysRegex.
 * @param {*} isStrict - value
 * @returns {*} result
 */
function weekdaysRegex(isStrict) {
    if (this[fieldWeekdaysParseExact]) {
        if (!v1n8(this, '_weekdaysRegex')) {
            computeWeekdaysParse.call(this);
        }
        if (isStrict) {
            return this[fieldWeekdaysStrictRegex];
        }
        return this[fieldWeekdaysRegex];
    }
    if (!v1n8(this, '_weekdaysRegex')) {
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
        if (!v1n8(this, '_weekdaysRegex')) {
            computeWeekdaysParse.call(this);
        }
        if (isStrict) {
            return this[fieldWeekdaysShortStrictRegex];
        }
        return this[fieldWeekdaysShortRegex];
    }
    if (!v1n8(this, '_weekdaysShortRegex')) {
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
        if (!v1n8(this, '_weekdaysRegex')) {
            computeWeekdaysParse.call(this);
        }
        if (isStrict) {
            return this[fieldWeekdaysMinStrictRegex];
        }
        return this[fieldWeekdaysMinRegex];
    }
    if (!v1n8(this, '_weekdaysMinRegex')) {
        this[fieldWeekdaysMinRegex] = defaultWeekdaysMinRegex;
    }
    return this[fieldWeekdaysMinStrictRegex] && isStrict
        ? this[fieldWeekdaysMinStrictRegex]
        : this[fieldWeekdaysMinRegex];
}
x1.exports.clearWeekdaysParseCache = clearWeekdaysParseCache;
x1.exports.localeWeekdays = localeWeekdays;
x1.exports.localeWeekdaysShort = localeWeekdaysShort;
x1.exports.localeWeekdaysMin = localeWeekdaysMin;
x1.exports.localeWeekdaysParse = localeWeekdaysParse;
x1.exports.getSetDayOfWeek = getSetDayOfWeek;
x1.exports.getSetLocaleDayOfWeek = getSetLocaleDayOfWeek;
x1.exports.getSetISODayOfWeek = getSetISODayOfWeek;
x1.exports.weekdaysRegex = weekdaysRegex;
x1.exports.weekdaysShortRegex = weekdaysShortRegex;
x1.exports.weekdaysMinRegex = weekdaysMinRegex;
x1.exports.defaultLocaleWeekdays = defaultLocaleWeekdays;
x1.exports.defaultLocaleWeekdaysShort = defaultLocaleWeekdaysShort;
x1.exports.defaultLocaleWeekdaysMin = defaultLocaleWeekdaysMin;
var fieldEraYearOrdinalRegex = '_eraYearOrdinalRegex';
var fieldEras = '_eras';
var fieldErasAbbrRegex = '_erasAbbrRegex';
var fieldErasNameRegex = '_erasNameRegex';
var fieldErasNarrowRegex = '_erasNarrowRegex';
var fieldErasRegex = '_erasRegex';
var v2n0 = '_locale';
var v2n1 = '_strict';
var v2n2 = require('../moment').momentModules['lib/parse/regex.js'].addRegexToken;
var matchUnsigned = require('../moment').momentModules['lib/parse/regex.js'].matchUnsigned;
var v2n3 = require('../moment').momentModules['lib/parse/regex.js'].regexEscape;
var addParseToken = require('../moment').momentModules['lib/parse/token.js'].addParseToken;
var YEAR = require('../moment').momentModules['lib/units/constants.js'].YEAR;
var moment = require('../moment').momentModules['lib/utils/hooks.js'].hooks;
var v2n5 = require('../moment').momentModules['lib/create/parsing-flags.js'];
var v2n4 = require('../moment').momentModules['lib/utils/has-own-prop.js'];
var v2n6;
var getLocale;
/**
 * localeEras.
 * @param {*} m - value
 * @param {*} format - value
 * @returns {*} result
 */
function localeEras(m, format) {
    if (m || format) {
    // No action.
    }
    var i;
    var l;
    var date;
    var eras = this[fieldEras] || getLocale('en')[fieldEras];
    for (i = 0, l = eras.length; i < l; ++i) {
        switch (typeof eras[i].since) {
            case 'string':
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
 * @param {*} format - value
 * @param {*} strict - value
 * @returns {*} result
 */
function localeErasParse(eraName, format, strict) {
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
            switch (format) {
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
 * computeErasParse.
 */
function computeErasParse() {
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
        erasName = v2n3(eras[i].name);
        erasAbbr = v2n3(eras[i].abbr);
        erasNarrow = v2n3(eras[i].narrow);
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
}
/**
 * erasNameRegex.
 * @param {*} isStrict - value
 * @returns {*} result
 */
function erasNameRegex(isStrict) {
    if (!v2n4(this, '_erasNameRegex')) {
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
    if (!v2n4(this, '_erasAbbrRegex')) {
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
    if (!v2n4(this, '_erasNarrowRegex')) {
        computeErasParse.call(this);
    }
    return isStrict ? this[fieldErasNarrowRegex] : this[fieldErasRegex];
}
/**
 * matchEraAbbr.
 * @param {*} isStrict - value
 * @param {*} locale - value
 * @returns {*} result
 */
function matchEraAbbr(isStrict, locale) {
    return locale.erasAbbrRegex(isStrict);
}
/**
 * matchEraName.
 * @param {*} isStrict - value
 * @param {*} locale - value
 * @returns {*} result
 */
function matchEraName(isStrict, locale) {
    return locale.erasNameRegex(isStrict);
}
/**
 * matchEraNarrow.
 * @param {*} isStrict - value
 * @param {*} locale - value
 * @returns {*} result
 */
function matchEraNarrow(isStrict, locale) {
    return locale.erasNarrowRegex(isStrict);
}
/**
 * matchEraYearOrdinal.
 * @param {*} isStrict - value
 * @param {*} locale - value
 * @returns {*} result
 */
function matchEraYearOrdinal(isStrict, locale) {
    return locale[fieldEraYearOrdinalRegex] || matchUnsigned;
}
x2.exports.localeEras = localeEras;
x2.exports.localeErasParse = localeErasParse;
x2.exports.localeErasConvertYear = localeErasConvertYear;
x2.exports.getEraName = getEraName;
x2.exports.getEraNarrow = getEraNarrow;
x2.exports.getEraAbbr = getEraAbbr;
x2.exports.getEraYear = getEraYear;
x2.exports.erasNameRegex = erasNameRegex;
x2.exports.erasAbbrRegex = erasAbbrRegex;
x2.exports.erasNarrowRegex = erasNarrowRegex;
var v3n0 = require('../moment').momentModules['lib/create/date-from-array.js'].createUTCDate;
var daysInYear;
/**
 * firstWeekOffset.
 * @param {*} year - value
 * @param {*} dow - value
 * @param {*} doy - value
 * @returns {*} result
 */
function firstWeekOffset(year, dow, doy) {
    var // first-week day -- which january is always in the first week (4 for iso, 1 for other)
        fwd = 7 + dow - doy;
    var fwdlw = (7 + v3n0(year, 0, fwd).getUTCDay() - dow) % 7;
    return -fwdlw + fwd - 1;
}
/**
 * v3n1.
 * @param {*} year - value
 * @param {*} week - value
 * @param {*} weekday - value
 * @param {*} dow - value
 * @param {*} doy - value
 * @returns {*} result
 */
function v3n1(year, week, weekday, dow, doy) {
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
 * v3n2.
 * @param {*} year - value
 * @param {*} dow - value
 * @param {*} doy - value
 * @returns {*} result
 */
function v3n2(year, dow, doy) {
    var weekOffset = firstWeekOffset(year, dow, doy);
    var weekOffsetNext = firstWeekOffset(year + 1, dow, doy);
    return (daysInYear(year) - weekOffset + weekOffsetNext) / 7;
}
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
        resWeek = week + v3n2(resYear, dow, doy);
    } else if (week > v3n2(year, dow, doy)) {
        resWeek = week - v3n2(year, dow, doy);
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
 * v3n3.
 * @param {*} mom - value
 * @param {*} dow - value
 * @param {*} doy - value
 * @returns {*} result
 */
function v3n3(mom, dow, doy) {
    return weekOfYearFromDayOfYear(mom.year(), mom.dayOfYear(), dow, doy);
}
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
        (v3n0(year, month, date) - v3n0(year, 0, 1))
                / 864e5
    ) + 1;
    return weekOfYearFromDayOfYear(year, dayOfYear, dow, doy);
}
x3.exports.dayOfYearFromWeeks = v3n1;
x3.exports.weekOfYear = v3n3;
x3.exports.weekOfYearFromDate = weekOfYearFromDate;
x3.exports.weeksInYear = v3n2;
var v4n0 = '_week';
var v4n1 = require('../moment').momentModules['lib/parse/regex.js'].addRegexToken;
var v4n2 = require('../moment').momentModules['lib/parse/regex.js'].match1to2;
var match1to4 = require('../moment').momentModules['lib/parse/regex.js'].match1to4;
var match1to6 = require('../moment').momentModules['lib/parse/regex.js'].match1to6;
var v4n10 = require('../moment').momentModules['lib/parse/regex.js'].match2;
var match4 = require('../moment').momentModules['lib/parse/regex.js'].match4;
var match6 = require('../moment').momentModules['lib/parse/regex.js'].match6;
var matchSigned = require('../moment').momentModules['lib/parse/regex.js'].matchSigned;
var v4n3 = require('../moment').momentModules['lib/parse/token.js'].addWeekParseToken;
var v4n4 = require('../moment').momentModules['lib/utils/to-int.js'];
var hooks = require('../moment').momentModules['lib/utils/hooks.js'].hooks;
var v4n6 = require('../moment').momentModules['lib/create/date-from-array.js'].createUTCDate;
var v4n5;
var v4n9;
var v4n8;
var v4n7;
/**
 * addWeekYearFormatToken.
 * @param {*} token - value
 * @param {*} getter - value
 */
function addWeekYearFormatToken(token, getter) {
    v4n5(0, [token, token.length], 0, getter);
}
/**
 * setWeekAll.
 * @param {*} weekYear - value
 * @param {*} week - value
 * @param {*} weekday - value
 * @param {*} dow - value
 * @param {*} doy - value
 * @returns {*} result
 */
function setWeekAll(weekYear, week, weekday, dow, doy) {
    var dayOfYearData = v4n7(weekYear, week, weekday, dow, doy);
    var date = v4n6(dayOfYearData.year, 0, dayOfYearData.dayOfYear);
    this.year(date.getUTCFullYear());
    this.month(date.getUTCMonth());
    this.date(date.getUTCDate());
    return this;
}
/**
 * getSetWeekYearHelper.
 * @param {*} input - value
 * @param {*} week - value
 * @param {*} weekday - value
 * @param {*} dow - value
 * @param {*} doy - value
 * @returns {*} result
 */
function getSetWeekYearHelper(input, week, weekday, dow, doy) {
    var weekLocal = week;
    var weeksTarget;
    if (input == null) {
        return v4n9(this, dow, doy).year;
    }
    weeksTarget = v4n8(input, dow, doy);
    if (weekLocal > weeksTarget) {
        weekLocal = weeksTarget;
    }
    return setWeekAll.call(this, input, weekLocal, weekday, dow, doy);
}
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
        this.weekday() + this.localeData()[v4n0].dow,
        this.localeData()[v4n0].dow,
        this.localeData()[v4n0].doy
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
    return v4n8(this.year(), 1, 4);
}
/**
 * getISOWeeksInISOWeekYear.
 * @returns {*} result
 */
function getISOWeeksInISOWeekYear() {
    return v4n8(this.isoWeekYear(), 1, 4);
}
/**
 * getWeeksInYear.
 * @returns {*} result
 */
function getWeeksInYear() {
    var weekInfo = this.localeData()[v4n0];
    return v4n8(this.year(), weekInfo.dow, weekInfo.doy);
}
/**
 * getWeeksInWeekYear.
 * @returns {*} result
 */
function getWeeksInWeekYear() {
    var weekInfo = this.localeData()[v4n0];
    return v4n8(this.weekYear(), weekInfo.dow, weekInfo.doy);
}
x4.exports.getSetWeekYear = getSetWeekYear;
x4.exports.getSetISOWeekYear = getSetISOWeekYear;
x4.exports.getISOWeeksInYear = getISOWeeksInYear;
x4.exports.getISOWeeksInISOWeekYear = getISOWeeksInISOWeekYear;
x4.exports.getWeeksInYear = getWeeksInYear;
x4.exports.getWeeksInWeekYear = getWeeksInWeekYear;
var v5n0 = '_week';
var defaultLocaleWeek;
var v5n1 = require('../moment').momentModules['lib/parse/regex.js'].addRegexToken;
var v5n2 = require('../moment').momentModules['lib/parse/regex.js'].match1to2;
var v5n7 = require('../moment').momentModules['lib/parse/regex.js'].match2;
var match1to2NoLeadingZero = require('../moment').momentModules['lib/parse/regex.js'].match1to2NoLeadingZero;
var v5n3 = require('../moment').momentModules['lib/parse/token.js'].addWeekParseToken;
var v5n4 = require('../moment').momentModules['lib/utils/to-int.js'];
var v5n5;
var v5n6;
/**
 * localeWeek.
 * @param {*} mom - value
 * @returns {*} result
 */
function localeWeek(mom) {
    return v5n6(mom, this[v5n0].dow, this[v5n0].doy).week;
}
/**
 * localeFirstDayOfWeek.
 * @returns {*} result
 */
function localeFirstDayOfWeek() {
    return this[v5n0].dow;
}
/**
 * localeFirstDayOfYear.
 * @returns {*} result
 */
function localeFirstDayOfYear() {
    return this[v5n0].doy;
}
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
    var week = v5n6(this, 1, 4).week;
    return input == null ? week : this.add((input - week) * 7, 'd');
}
x5.exports.localeWeek = localeWeek;
x5.exports.localeFirstDayOfWeek = localeFirstDayOfWeek;
x5.exports.localeFirstDayOfYear = localeFirstDayOfYear;
x5.exports.getSetWeek = getSetWeek;
x5.exports.getSetISOWeek = getSetISOWeek;
x5.exports.defaultLocaleWeek = defaultLocaleWeek;
get = require('../moment').momentModules['lib/moment/get-set.js'].get;
v1n10 = require('../moment').momentModules['lib/format/format.js'].addFormatToken;
createUTC = require('../moment').momentModules['lib/create/utc.js'].createUTC;
v1n10('d', 0, 'do', 'day');
v1n10('dd', 0, 0, function (format) {
    return this.localeData().weekdaysMin(this, format);
});
v1n10('ddd', 0, 0, function (format) {
    return this.localeData().weekdaysShort(this, format);
});
v1n10('dddd', 0, 0, function (format) {
    return this.localeData().weekdays(this, format);
});
v1n10('e', 0, 0, 'weekday');
v1n10('E', 0, 0, 'isoWeekday');
v1n10('eHHmm', 0, 0, function () {
    return (
        ''
        + this.weekday()
        + zeroFill(this.hours(), 2)
        + zeroFill(this.minutes(), 2)
    );
});
v1n3('d', v1n4);
v1n3('e', v1n4);
v1n3('E', v1n4);
v1n3('eHHmm', match5to6);
v1n3('dd', function (isStrict, locale) {
    return locale.weekdaysMinRegex(isStrict);
});
v1n3('ddd', function (isStrict, locale) {
    return locale.weekdaysShortRegex(isStrict);
});
v1n3('dddd', function (isStrict, locale) {
    return locale.weekdaysRegex(isStrict);
});
v1n6(['dd', 'ddd', 'dddd'], function (input, week, config, token) {
    var weekLocal = week;
    var weekday = config[v1n0].weekdaysParse(input, token, config[v1n1]);
    if (weekday != null) {
        weekLocal.d = weekday;
    } else {
        v1n9(config).invalidWeekday = input;
    }
});
v1n6(['d', 'e', 'E'], function (input, week, config, token) {
    var weekLocal = week;
    weekLocal[token] = v1n7(input);
});
v1n6('eHHmm', function (input, week, config) {
    var weekLocal = week;
    var configLocal = config;
    var weekdayEnd = input.length - 4;
    weekLocal.e = v1n7(input.substr(0, weekdayEnd));
    configLocal[fieldA][HOUR] = v1n7(input.substr(weekdayEnd, 2));
    configLocal[fieldA][MINUTE] = v1n7(input.substr(weekdayEnd + 2));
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
x1.exports.clearWeekdaysParseCache = clearWeekdaysParseCache;
x1.exports.localeWeekdays = localeWeekdays;
x1.exports.localeWeekdaysShort = localeWeekdaysShort;
x1.exports.localeWeekdaysMin = localeWeekdaysMin;
x1.exports.localeWeekdaysParse = localeWeekdaysParse;
x1.exports.getSetDayOfWeek = getSetDayOfWeek;
x1.exports.getSetLocaleDayOfWeek = getSetLocaleDayOfWeek;
x1.exports.getSetISODayOfWeek = getSetISODayOfWeek;
x1.exports.weekdaysRegex = weekdaysRegex;
x1.exports.weekdaysShortRegex = weekdaysShortRegex;
x1.exports.weekdaysMinRegex = weekdaysMinRegex;
x1.exports.defaultLocaleWeekdays = defaultLocaleWeekdays;
x1.exports.defaultLocaleWeekdaysShort = defaultLocaleWeekdaysShort;
x1.exports.defaultLocaleWeekdaysMin = defaultLocaleWeekdaysMin;
v2n6 = require('../moment').momentModules['lib/format/format.js'].addFormatToken;
getLocale = require('../moment').momentModules['lib/locale/locales.js'].getLocale;
v2n6('N', 0, 0, 'eraAbbr');
v2n6('NN', 0, 0, 'eraAbbr');
v2n6('NNN', 0, 0, 'eraAbbr');
v2n6('NNNN', 0, 0, 'eraName');
v2n6('NNNNN', 0, 0, 'eraNarrow');
v2n6('y', ['y', 1], 'yo', 'eraYear');
v2n6('y', ['yy', 2], 0, 'eraYear');
v2n6('y', ['yyy', 3], 0, 'eraYear');
v2n6('y', ['yyyy', 4], 0, 'eraYear');
v2n2('N', matchEraAbbr);
v2n2('NN', matchEraAbbr);
v2n2('NNN', matchEraAbbr);
v2n2('NNNN', matchEraName);
v2n2('NNNNN', matchEraNarrow);
addParseToken(
    ['N', 'NN', 'NNN', 'NNNN', 'NNNNN'],

    function (input, array, config, token) {
        var era = config[v2n0].erasParse(input, token, config[v2n1]);
        if (era) {
            v2n5(config).era = era;
        } else {
            v2n5(config).invalidEra = input;
        }
    }
);
v2n2('y', matchUnsigned);
v2n2('yy', matchUnsigned);
v2n2('yyy', matchUnsigned);
v2n2('yyyy', matchUnsigned);
v2n2('yo', matchEraYearOrdinal);
addParseToken(['y', 'yy', 'yyy', 'yyyy'], YEAR);
addParseToken(['yo'], function (input, array, config, token) {
    if (token) {
    // No action.
    }
    var arrayLocal = array;
    var match;
    if (config[v2n0][fieldEraYearOrdinalRegex]) {
        match = input.match(config[v2n0][fieldEraYearOrdinalRegex]);
    }
    if (config[v2n0].eraYearOrdinalParse) {
        arrayLocal[YEAR] = config[v2n0].eraYearOrdinalParse(input, match);
    } else {
        arrayLocal[YEAR] = parseInt(input, 10);
    }
});
x2.exports.localeEras = localeEras;
x2.exports.localeErasParse = localeErasParse;
x2.exports.localeErasConvertYear = localeErasConvertYear;
x2.exports.getEraName = getEraName;
x2.exports.getEraNarrow = getEraNarrow;
x2.exports.getEraAbbr = getEraAbbr;
x2.exports.getEraYear = getEraYear;
x2.exports.erasNameRegex = erasNameRegex;
x2.exports.erasAbbrRegex = erasAbbrRegex;
x2.exports.erasNarrowRegex = erasNarrowRegex;
daysInYear = require('../moment').momentModules['lib/units/year.js'].daysInYear;
x3.exports.dayOfYearFromWeeks = v3n1;
x3.exports.weekOfYear = v3n3;
x3.exports.weekOfYearFromDate = weekOfYearFromDate;
x3.exports.weeksInYear = v3n2;
v4n5 = require('../moment').momentModules['lib/format/format.js'].addFormatToken;
v4n9 = x3.exports.weekOfYear;
v4n8 = x3.exports.weeksInYear;
v4n7 = x3.exports.dayOfYearFromWeeks;
v4n5(0, ['gg', 2], 0, function () {
    return this.weekYear() % 100;
});
v4n5(0, ['GG', 2], 0, function () {
    return this.isoWeekYear() % 100;
});
addWeekYearFormatToken('gggg', 'weekYear');
addWeekYearFormatToken('ggggg', 'weekYear');
addWeekYearFormatToken('GGGG', 'isoWeekYear');
addWeekYearFormatToken('GGGGG', 'isoWeekYear');
v4n1('G', matchSigned);
v4n1('g', matchSigned);
v4n1('GG', v4n2, v4n10);
v4n1('gg', v4n2, v4n10);
v4n1('GGGG', match1to4, match4);
v4n1('gggg', match1to4, match4);
v4n1('GGGGG', match1to6, match6);
v4n1('ggggg', match1to6, match6);
v4n3(
    ['gggg', 'ggggg', 'GGGG', 'GGGGG'],

    function (input, week, config, token) {
        var weekLocal = week;
        weekLocal[token.substr(0, 2)] = v4n4(input);
    }
);
v4n3(['gg', 'GG'], function (input, week, config, token) {
    var weekLocal = week;
    weekLocal[token] = hooks.parseTwoDigitYear(input);
});
x4.exports.getSetWeekYear = getSetWeekYear;
x4.exports.getSetISOWeekYear = getSetISOWeekYear;
x4.exports.getISOWeeksInYear = getISOWeeksInYear;
x4.exports.getISOWeeksInISOWeekYear = getISOWeeksInISOWeekYear;
x4.exports.getWeeksInYear = getWeeksInYear;
x4.exports.getWeeksInWeekYear = getWeeksInWeekYear;
v5n5 = require('../moment').momentModules['lib/format/format.js'].addFormatToken;
v5n6 = x3.exports.weekOfYear;
v5n5('w', ['ww', 2], 'wo', 'week');
v5n5('W', ['WW', 2], 'Wo', 'isoWeek');
v5n1('w', v5n2, match1to2NoLeadingZero);
v5n1('ww', v5n2, v5n7);
v5n1('W', v5n2, match1to2NoLeadingZero);
v5n1('WW', v5n2, v5n7);
v5n3(
    ['w', 'ww', 'W', 'WW'],

    function (input, week, config, token) {
        var weekLocal = week;
        weekLocal[token.substr(0, 1)] = v5n4(input);
    }
);
defaultLocaleWeek = {
    dow: 0, // Sunday is the first day of the week.
    doy: 6 // The week that contains Jan 6th is the first week of the year.
};
x5.exports.localeWeek = localeWeek;
x5.exports.localeFirstDayOfWeek = localeFirstDayOfWeek;
x5.exports.localeFirstDayOfYear = localeFirstDayOfYear;
x5.exports.getSetWeek = getSetWeek;
x5.exports.getSetISOWeek = getSetISOWeek;
x5.exports.defaultLocaleWeek = defaultLocaleWeek;
v1n3 = require('../moment').momentModules['lib/parse/regex.js'].addRegexToken;
v1n4 = require('../moment').momentModules['lib/parse/regex.js'].match1to2;
match5to6 = require('../moment').momentModules['lib/parse/regex.js'].match5to6;
matchWord = require('../moment').momentModules['lib/parse/regex.js'].matchWord;
v1n5 = require('../moment').momentModules['lib/parse/regex.js'].regexEscape;
v1n6 = require('../moment').momentModules['lib/parse/token.js'].addWeekParseToken;
HOUR = require('../moment').momentModules['lib/units/constants.js'].HOUR;
MINUTE = require('../moment').momentModules['lib/units/constants.js'].MINUTE;
v1n7 = require('../moment').momentModules['lib/utils/to-int.js'];
zeroFill = require('../moment').momentModules['lib/utils/zero-fill.js'];
isArray = require('../moment').momentModules['lib/utils/is-array.js'];
indexOf = require('../moment').momentModules['lib/utils/index-of.js'];
v1n8 = require('../moment').momentModules['lib/utils/has-own-prop.js'];
v1n9 = require('../moment').momentModules['lib/create/parsing-flags.js'];
get = require('../moment').momentModules['lib/moment/get-set.js'].get;
v1n10 = require('../moment').momentModules['lib/format/format.js'].addFormatToken;
createUTC = require('../moment').momentModules['lib/create/utc.js'].createUTC;
v2n2 = require('../moment').momentModules['lib/parse/regex.js'].addRegexToken;
matchUnsigned = require('../moment').momentModules['lib/parse/regex.js'].matchUnsigned;
v2n3 = require('../moment').momentModules['lib/parse/regex.js'].regexEscape;
addParseToken = require('../moment').momentModules['lib/parse/token.js'].addParseToken;
YEAR = require('../moment').momentModules['lib/units/constants.js'].YEAR;
moment = require('../moment').momentModules['lib/utils/hooks.js'].hooks;
v2n5 = require('../moment').momentModules['lib/create/parsing-flags.js'];
v2n4 = require('../moment').momentModules['lib/utils/has-own-prop.js'];
v2n6 = require('../moment').momentModules['lib/format/format.js'].addFormatToken;
getLocale = require('../moment').momentModules['lib/locale/locales.js'].getLocale;
v3n0 = require('../moment').momentModules['lib/create/date-from-array.js'].createUTCDate;
daysInYear = require('../moment').momentModules['lib/units/year.js'].daysInYear;
v4n1 = require('../moment').momentModules['lib/parse/regex.js'].addRegexToken;
v4n2 = require('../moment').momentModules['lib/parse/regex.js'].match1to2;
match1to4 = require('../moment').momentModules['lib/parse/regex.js'].match1to4;
match1to6 = require('../moment').momentModules['lib/parse/regex.js'].match1to6;
v4n10 = require('../moment').momentModules['lib/parse/regex.js'].match2;
match4 = require('../moment').momentModules['lib/parse/regex.js'].match4;
match6 = require('../moment').momentModules['lib/parse/regex.js'].match6;
matchSigned = require('../moment').momentModules['lib/parse/regex.js'].matchSigned;
v4n3 = require('../moment').momentModules['lib/parse/token.js'].addWeekParseToken;
v4n4 = require('../moment').momentModules['lib/utils/to-int.js'];
hooks = require('../moment').momentModules['lib/utils/hooks.js'].hooks;
v4n6 = require('../moment').momentModules['lib/create/date-from-array.js'].createUTCDate;
v4n5 = require('../moment').momentModules['lib/format/format.js'].addFormatToken;
v4n9 = x3.exports.weekOfYear;
v4n8 = x3.exports.weeksInYear;
v4n7 = x3.exports.dayOfYearFromWeeks;
v5n1 = require('../moment').momentModules['lib/parse/regex.js'].addRegexToken;
v5n2 = require('../moment').momentModules['lib/parse/regex.js'].match1to2;
v5n7 = require('../moment').momentModules['lib/parse/regex.js'].match2;
match1to2NoLeadingZero = require('../moment').momentModules['lib/parse/regex.js'].match1to2NoLeadingZero;
v5n3 = require('../moment').momentModules['lib/parse/token.js'].addWeekParseToken;
v5n4 = require('../moment').momentModules['lib/utils/to-int.js'];
v5n5 = require('../moment').momentModules['lib/format/format.js'].addFormatToken;
v5n6 = x3.exports.weekOfYear;
var merged = {};
var mergeIndex;
var mergeKeys;
var mergeKey;
mergeKeys = Object.keys(x1.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x1.exports[mergeKey];
}
mergeKeys = Object.keys(x2.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x2.exports[mergeKey];
}
mergeKeys = Object.keys(x3.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x3.exports[mergeKey];
}
mergeKeys = Object.keys(x4.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x4.exports[mergeKey];
}
mergeKeys = Object.keys(x5.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x5.exports[mergeKey];
}
module.exports = merged;
if (!coreMoment) {
    throw new Error('moment core missing');
}
