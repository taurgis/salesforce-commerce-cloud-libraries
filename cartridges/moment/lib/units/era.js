'use strict';

var addRegexToken = require('../parse/regex.js').addRegexToken;

var matchUnsigned = require('../parse/regex.js').matchUnsigned;

var regexEscape = require('../parse/regex.js').regexEscape;

var addParseToken = require('../parse/token.js').addParseToken;

var YEAR = require('./constants.js').YEAR;

var moment = require('../utils/hooks.js').hooks;

var getParsingFlags = require('../create/parsing-flags.js');

var hasOwnProp = require('../utils/has-own-prop.js');

var addFormatToken;

var getLocale;

/**
 * localeEras.
 * @param {*} m - m value
 * @param {*} format - format value
 * @returns {*} result
 */
function localeEras(m, format) {
    if (m || format) {
        // Callback keeps the upstream argument list.
    }
    var i;
    var l;
    var date;
    var eras = this.uEras || getLocale('en').uEras;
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
 * @param {*} eraName - eraName value
 * @param {*} format - format value
 * @param {*} strict - strict value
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
 * @param {*} era - era value
 * @param {*} year - year value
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

    this.uErasRegex = new RegExp('^(' + mixedPieces.join('|') + ')', 'i');
    this.uErasNameRegex = new RegExp('^(' + namePieces.join('|') + ')', 'i');
    this.uErasAbbrRegex = new RegExp('^(' + abbrPieces.join('|') + ')', 'i');
    this.uErasNarrowRegex = new RegExp(
        '^(' + narrowPieces.join('|') + ')',
        'i'
    );
}

/**
 * erasNameRegex.
 * @param {*} isStrict - isStrict value
 * @returns {*} result
 */
function erasNameRegex(isStrict) {
    if (!hasOwnProp(this, 'uErasNameRegex')) {
        computeErasParse.call(this);
    }
    return isStrict ? this.uErasNameRegex : this.uErasRegex;
}

/**
 * erasAbbrRegex.
 * @param {*} isStrict - isStrict value
 * @returns {*} result
 */
function erasAbbrRegex(isStrict) {
    if (!hasOwnProp(this, 'uErasAbbrRegex')) {
        computeErasParse.call(this);
    }
    return isStrict ? this.uErasAbbrRegex : this.uErasRegex;
}

/**
 * erasNarrowRegex.
 * @param {*} isStrict - isStrict value
 * @returns {*} result
 */
function erasNarrowRegex(isStrict) {
    if (!hasOwnProp(this, 'uErasNarrowRegex')) {
        computeErasParse.call(this);
    }
    return isStrict ? this.uErasNarrowRegex : this.uErasRegex;
}

/**
 * matchEraAbbr.
 * @param {*} isStrict - isStrict value
 * @param {*} locale - locale value
 * @returns {*} result
 */
function matchEraAbbr(isStrict, locale) {
    return locale.erasAbbrRegex(isStrict);
}

/**
 * matchEraName.
 * @param {*} isStrict - isStrict value
 * @param {*} locale - locale value
 * @returns {*} result
 */
function matchEraName(isStrict, locale) {
    return locale.erasNameRegex(isStrict);
}

/**
 * matchEraNarrow.
 * @param {*} isStrict - isStrict value
 * @param {*} locale - locale value
 * @returns {*} result
 */
function matchEraNarrow(isStrict, locale) {
    return locale.erasNarrowRegex(isStrict);
}

/**
 * matchEraYearOrdinal.
 * @param {*} isStrict - isStrict value
 * @param {*} locale - locale value
 * @returns {*} result
 */
function matchEraYearOrdinal(isStrict, locale) {
    return locale.uEraYearOrdinalRegex || matchUnsigned;
}

exports.localeEras = localeEras;
exports.localeErasParse = localeErasParse;
exports.localeErasConvertYear = localeErasConvertYear;
exports.getEraName = getEraName;
exports.getEraNarrow = getEraNarrow;
exports.getEraAbbr = getEraAbbr;
exports.getEraYear = getEraYear;
exports.erasNameRegex = erasNameRegex;
exports.erasAbbrRegex = erasAbbrRegex;
exports.erasNarrowRegex = erasNarrowRegex;

addFormatToken = require('../format/format.js').addFormatToken;

getLocale = require('../locale/locales.js').getLocale;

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
    /**
     * helper.
     * @param {*} input - input value
     * @param {*} array - array value
     * @param {*} config - config value
     * @param {*} token - token value
     */
    function (input, array, config, token) {
        var era = config.uLocale.erasParse(input, token, config.uStrict);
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

addParseToken(['yo'], function (input, array, config, token) {
    if (token) {
        // Callback keeps the upstream argument list.
    }
    var arrayLocal = array;
    var match;
    if (config.uLocale.uEraYearOrdinalRegex) {
        match = input.match(config.uLocale.uEraYearOrdinalRegex);
    }

    if (config.uLocale.eraYearOrdinalParse) {
        arrayLocal[YEAR] = config.uLocale.eraYearOrdinalParse(input, match);
    } else {
        arrayLocal[YEAR] = parseInt(input, 10);
    }
});

exports.localeEras = localeEras;
exports.localeErasParse = localeErasParse;
exports.localeErasConvertYear = localeErasConvertYear;
exports.getEraName = getEraName;
exports.getEraNarrow = getEraNarrow;
exports.getEraAbbr = getEraAbbr;
exports.getEraYear = getEraYear;
exports.erasNameRegex = erasNameRegex;
exports.erasAbbrRegex = erasAbbrRegex;
exports.erasNarrowRegex = erasNarrowRegex;
