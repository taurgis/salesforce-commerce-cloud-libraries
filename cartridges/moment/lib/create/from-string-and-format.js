'use strict';

var getParseRegexForToken = require('../parse/regex.js').getParseRegexForToken;

var addTimeToArrayFromToken = require('../parse/token.js').addTimeToArrayFromToken;

var YEAR = require('../units/constants.js').YEAR;

var HOUR = require('../units/constants.js').HOUR;

var hooks = require('../utils/hooks.js').hooks;

var getParsingFlags = require('./parsing-flags.js');

var configFromISO;

var configFromRFC2822;

var configFromArray;

var expandFormat;

var formatTokenFunctions;

var formattingTokens;

var checkOverflow;

var ensureFormatUnits;

var loadEra;

// date from string and format string
/**
 * meridiemFixWrap.
 * @param {*} locale - locale value
 * @param {*} hour - hour value
 * @param {*} meridiem - meridiem value
 * @returns {*} result
 */
function meridiemFixWrap(locale, hour, meridiem) {
    var hourLocal = hour;
    var isPm;

    if (meridiem == null) {
        // nothing to do
        return hourLocal;
    }
    if (locale.meridiemHour != null) {
        return locale.meridiemHour(hourLocal, meridiem);
    } if (locale.isPM != null) {
        // Fallback
        isPm = locale.isPM(meridiem);
        if (isPm && hourLocal < 12) {
            hourLocal += 12;
        }
        if (!isPm && hourLocal === 12) {
            hourLocal = 0;
        }
        return hourLocal;
    }
    // this is not supposed to happen
    return hourLocal;
}

/**
 * configFromStringAndFormat.
 * @param {*} config - config value
 */
function configFromStringAndFormat(config) {
    var configLocal = config;
    // TODO: Move this to another part of the creation flow to prevent circular deps
    if (configLocal.uF === hooks.ISO_8601) {
        configFromISO(configLocal);
        return;
    }
    if (configLocal.uF === hooks.RFC_2822) {
        configFromRFC2822(configLocal);
        return;
    }
    configLocal.uA = [];
    getParsingFlags(configLocal).empty = true;

    // This array is used to make a Date, either with `new Date` or `Date.UTC`
    var string = '' + configLocal.uI;
    var i;
    var parsedInput;
    var tokens;
    var token;
    var skipped;
    var stringLength = string.length;
    var totalParsedInputLength = 0;
    var era;
    var tokenLen;

    ensureFormatUnits(expandFormat(configLocal.uF, configLocal.uLocale));
    tokens = expandFormat(configLocal.uF, configLocal.uLocale).match(formattingTokens) || [];
    tokenLen = tokens.length;
    for (i = 0; i < tokenLen; i++) {
        token = tokens[i];
        parsedInput = (string.match(getParseRegexForToken(token, configLocal))
            || [])[0];
        if (parsedInput) {
            skipped = string.substr(0, string.indexOf(parsedInput));
            if (skipped.length > 0) {
                getParsingFlags(configLocal).unusedInput.push(skipped);
            }
            string = string.slice(
                string.indexOf(parsedInput) + parsedInput.length
            );
            totalParsedInputLength += parsedInput.length;
        }
        // don't parse if it's not a known token
        if (formatTokenFunctions[token]) {
            if (parsedInput) {
                getParsingFlags(configLocal).empty = false;
            } else {
                getParsingFlags(configLocal).unusedTokens.push(token);
            }
            addTimeToArrayFromToken(token, parsedInput, configLocal);
        } else if (configLocal.uStrict && !parsedInput) {
            getParsingFlags(configLocal).unusedTokens.push(token);
        }
    }

    // add remaining unparsed input length to the string
    getParsingFlags(configLocal).charsLeftOver = stringLength - totalParsedInputLength;
    if (string.length > 0) {
        getParsingFlags(configLocal).unusedInput.push(string);
    }

    // clear _12h flag if hour is <= 12
    if (
        configLocal.uA[HOUR] <= 12
        && getParsingFlags(configLocal).bigHour === true
        && configLocal.uA[HOUR] > 0
    ) {
        getParsingFlags(configLocal).bigHour = undefined;
    }

    getParsingFlags(configLocal).parsedDateParts = configLocal.uA.slice(0);
    getParsingFlags(configLocal).meridiem = configLocal.uMeridiem;
    // handle meridiem
    configLocal.uA[HOUR] = meridiemFixWrap(
        configLocal.uLocale,
        configLocal.uA[HOUR],
        configLocal.uMeridiem
    );

    // handle era
    era = getParsingFlags(configLocal).era;
    if (era !== null) {
        loadEra();
        configLocal.uA[YEAR] = configLocal.uLocale.erasConvertYear(era, configLocal.uA[YEAR]);
    }

    configFromArray(configLocal);
    checkOverflow(configLocal);
}

exports.configFromStringAndFormat = configFromStringAndFormat;

configFromISO = require('./from-string.js').configFromISO;

configFromRFC2822 = require('./from-string.js').configFromRFC2822;

configFromArray = require('./from-array.js').configFromArray;

expandFormat = require('../format/format.js').expandFormat;

formatTokenFunctions = require('../format/format.js').formatTokenFunctions;

formattingTokens = require('../format/format.js').formattingTokens;

checkOverflow = require('./check-overflow.js');

ensureFormatUnits = require('../optional.js').ensureFormatUnits;

loadEra = require('../optional.js').loadEra;

// constant that refers to the ISO standard
hooks.ISO_8601 = function () {};

// constant that refers to the RFC 2822 form
hooks.RFC_2822 = function () {};

exports.configFromStringAndFormat = configFromStringAndFormat;
