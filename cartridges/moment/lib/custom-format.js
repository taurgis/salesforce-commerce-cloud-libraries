'use strict';

var meridiemFixWrap;

/**
 * meridiemFixWrap.
 * @param {*} localeInner - value
 * @param {*} hour - value
 * @param {*} meridiem - value
 * @returns {*} result
 */
meridiemFixWrap = function (localeInner, hour, meridiem) {
    var hourLocal = hour;
    var isPm;

    if (meridiem == null) {
        // nothing to do
        return hourLocal;
    }
    if (localeInner.meridiemHour != null) {
        return localeInner.meridiemHour(hourLocal, meridiem);
    } if (localeInner.isPM != null) {
        // Fallback
        isPm = localeInner.isPM(meridiem);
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
};

var fieldA = '_a';

var fieldD = '_d';

var fieldDefaultDatePartsNow = '_defaultDatePartsNow';

var fieldF = '_f';

var fieldI = '_i';

var fieldLocale = '_locale';

var fieldMeridiem = '_meridiem';

var fieldStrict = '_strict';

var fieldUseUTC = '_useUTC';

var moment = require('../moment');

var I = moment.momentInternals;

var HOUR = I.HOUR;

var YEAR = I.YEAR;

var addTimeToArrayFromToken = I.addTimeToArrayFromToken;

var checkOverflow = I.checkOverflow;

var configFromArray = I.configFromArray;

var configFromISO = I.configFromISO;

var configFromRFC2822 = I.configFromRFC2822;

var copyConfig = I.copyConfig;

var ensureFormatUnits = I.ensureFormatUnits;

var expandFormat = I.expandFormat;

var extend = I.extend;

var formatTokenFunctions = I.formatTokenFunctions;

var formattingTokens = I.formattingTokens;

var getParseRegexForToken = I.getParseRegexForToken;

var getParsingFlags = I.getParsingFlags;

var hooks = I.hooks;

var isValid = I.isValid;

// date from string and format string
/**
 * configFromStringAndFormat.
 * @param {*} config - value
 */
var configFromStringAndFormat = function configFromStringAndFormatInner(config) {
    var configLocal = config;
    // TODO: Move this to another part of the creation flow to prevent circular deps
    if (configLocal[fieldF] === hooks.ISO_8601) {
        configFromISO(configLocal);
        return;
    }
    if (configLocal[fieldF] === hooks.RFC_2822) {
        configFromRFC2822(configLocal);
        return;
    }
    configLocal[fieldA] = [];
    getParsingFlags(configLocal).empty = true;

    // This array is used to make a Date, either with `new Date` or `Date.UTC`
    var string = '' + configLocal[fieldI];
    var i;
    var parsedInput;
    var tokens;
    var token;
    var skipped;
    var stringLength = string.length;
    var totalParsedInputLength = 0;
    var era;
    var tokenLen;

    tokens = expandFormat(configLocal[fieldF], configLocal[fieldLocale]).match(formattingTokens) || [];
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
        } else if (configLocal[fieldStrict] && !parsedInput) {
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
        configLocal[fieldA][HOUR] <= 12
        && getParsingFlags(configLocal).bigHour === true
        && configLocal[fieldA][HOUR] > 0
    ) {
        getParsingFlags(configLocal).bigHour = undefined;
    }

    getParsingFlags(configLocal).parsedDateParts = configLocal[fieldA].slice(0);
    getParsingFlags(configLocal).meridiem = configLocal[fieldMeridiem];
    // handle meridiem
    configLocal[fieldA][HOUR] = meridiemFixWrap(
        configLocal[fieldLocale],
        configLocal[fieldA][HOUR],
        configLocal[fieldMeridiem]
    );

    // handle era
    era = getParsingFlags(configLocal).era;
    if (era !== null) {
        configLocal[fieldA][YEAR] = configLocal[fieldLocale].erasConvertYear(era, configLocal[fieldA][YEAR]);
    }

    configFromArray(configLocal);
    checkOverflow(configLocal);
};

/* create/from-string-and-array.js */

// date from string and array of format strings
/**
 * configFromStringAndArray.
 * @param {*} config - value
 */
function configFromStringAndArray(config) {
    var configLocal = config;
    var tempConfig;
    var bestMoment;
    var scoreToBeat;
    var i;
    var currentScore;
    var validFormatFound;
    var bestFormatIsValid = false;
    var defaultDatePartsNow = {};
    var configfLen = configLocal[fieldF].length;

    if (configfLen === 0) {
        getParsingFlags(configLocal).invalidFormat = true;
        configLocal[fieldD] = new Date(NaN);
        return;
    }

    for (i = 0; i < configfLen; i++) {
        currentScore = 0;
        validFormatFound = false;
        tempConfig = copyConfig({}, configLocal);
        if (configLocal[fieldUseUTC] != null) {
            tempConfig[fieldUseUTC] = configLocal[fieldUseUTC];
        }
        tempConfig[fieldDefaultDatePartsNow] = defaultDatePartsNow;
        tempConfig[fieldF] = configLocal[fieldF][i];
        configFromStringAndFormat(tempConfig);

        if (isValid(tempConfig)) {
            validFormatFound = true;
        }

        // if there is any input that was not parsed add a penalty for that format
        currentScore += getParsingFlags(tempConfig).charsLeftOver;

        // or tokens
        currentScore += getParsingFlags(tempConfig).unusedTokens.length * 10;

        getParsingFlags(tempConfig).score = currentScore;

        if (!bestFormatIsValid) {
            if (
                scoreToBeat == null
                || currentScore < scoreToBeat
                || validFormatFound
            ) {
                scoreToBeat = currentScore;
                bestMoment = tempConfig;
                if (validFormatFound) {
                    bestFormatIsValid = true;
                }
            }
        } else if (currentScore < scoreToBeat) {
            scoreToBeat = currentScore;
            bestMoment = tempConfig;
        }
    }

    extend(configLocal, bestMoment || tempConfig);
}

var configFromStringAndFormatCore = configFromStringAndFormat;

/**
 * Parse with a format, loading week tokens when the format needs them.
 * @param {Object} config - creation config
 * @returns {void}
 */
configFromStringAndFormat = function (config) {
    ensureFormatUnits(config[fieldF]);
    configFromStringAndFormatCore(config);
};

/* create/from-string-and-format.js */

// constant that refers to the ISO standard
hooks.ISO_8601 = function () {};

// constant that refers to the RFC 2822 form
hooks.RFC_2822 = function () {};

module.exports = {
    configFromStringAndFormat: configFromStringAndFormat,
    configFromStringAndArray: configFromStringAndArray
};
