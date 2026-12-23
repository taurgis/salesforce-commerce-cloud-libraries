'use strict';

var coreMoment = require('../moment');
var x2 = { exports: {} };
var x1 = { exports: {} };
var fieldA = '_a';
var v2n0 = '_f';
var fieldI = '_i';
var fieldLocale = '_locale';
var fieldMeridiem = '_meridiem';
var fieldStrict = '_strict';
var getParseRegexForToken = require('../moment').momentModules['lib/parse/regex.js'].getParseRegexForToken;
var addTimeToArrayFromToken = require('../moment').momentModules['lib/parse/token.js'].addTimeToArrayFromToken;
var YEAR = require('../moment').momentModules['lib/units/constants.js'].YEAR;
var HOUR = require('../moment').momentModules['lib/units/constants.js'].HOUR;
var hooks = require('../moment').momentModules['lib/utils/hooks.js'].hooks;
var v2n1 = require('../moment').momentModules['lib/create/parsing-flags.js'];
var configFromISO;
var configFromRFC2822;
var configFromArray;
var expandFormat;
var formatTokenFunctions;
var formattingTokens;
var checkOverflow;
var ensureFormatUnits;
var loadEra;
/**
 * meridiemFixWrap.
 * @param {*} locale - value
 * @param {*} hour - value
 * @param {*} meridiem - value
 * @returns {*} result
 */
function meridiemFixWrap(locale, hour, meridiem) {
    var hourLocal = hour;
    var isPm;
    if (meridiem == null) {
        return hourLocal;
    }
    if (locale.meridiemHour != null) {
        return locale.meridiemHour(hourLocal, meridiem);
    } if (locale.isPM != null) {
        isPm = locale.isPM(meridiem);
        if (isPm && hourLocal < 12) {
            hourLocal += 12;
        }
        if (!isPm && hourLocal === 12) {
            hourLocal = 0;
        }
        return hourLocal;
    }
    return hourLocal;
}
/**
 * v2n2.
 * @param {*} config - value
 */
function v2n2(config) {
    var configLocal = config;
    if (configLocal[v2n0] === hooks.ISO_8601) {
        configFromISO(configLocal);
        return;
    }
    if (configLocal[v2n0] === hooks.RFC_2822) {
        configFromRFC2822(configLocal);
        return;
    }
    configLocal[fieldA] = [];
    v2n1(configLocal).empty = true;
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
    ensureFormatUnits(expandFormat(configLocal[v2n0], configLocal[fieldLocale]));
    tokens = expandFormat(configLocal[v2n0], configLocal[fieldLocale]).match(formattingTokens) || [];
    tokenLen = tokens.length;
    for (i = 0; i < tokenLen; i++) {
        token = tokens[i];
        parsedInput = (string.match(getParseRegexForToken(token, configLocal))
            || [])[0];
        if (parsedInput) {
            skipped = string.substr(0, string.indexOf(parsedInput));
            if (skipped.length > 0) {
                v2n1(configLocal).unusedInput.push(skipped);
            }
            string = string.slice(
                string.indexOf(parsedInput) + parsedInput.length
            );
            totalParsedInputLength += parsedInput.length;
        }
        if (formatTokenFunctions[token]) {
            if (parsedInput) {
                v2n1(configLocal).empty = false;
            } else {
                v2n1(configLocal).unusedTokens.push(token);
            }
            addTimeToArrayFromToken(token, parsedInput, configLocal);
        } else if (configLocal[fieldStrict] && !parsedInput) {
            v2n1(configLocal).unusedTokens.push(token);
        }
    }
    v2n1(configLocal).charsLeftOver = stringLength - totalParsedInputLength;
    if (string.length > 0) {
        v2n1(configLocal).unusedInput.push(string);
    }
    if (
        configLocal[fieldA][HOUR] <= 12
        && v2n1(configLocal).bigHour === true
        && configLocal[fieldA][HOUR] > 0
    ) {
        v2n1(configLocal).bigHour = undefined;
    }
    v2n1(configLocal).parsedDateParts = configLocal[fieldA].slice(0);
    v2n1(configLocal).meridiem = configLocal[fieldMeridiem];
    configLocal[fieldA][HOUR] = meridiemFixWrap(
        configLocal[fieldLocale],
        configLocal[fieldA][HOUR],
        configLocal[fieldMeridiem]
    );
    era = v2n1(configLocal).era;
    if (era !== null) {
        loadEra();
        configLocal[fieldA][YEAR] = configLocal[fieldLocale].erasConvertYear(era, configLocal[fieldA][YEAR]);
    }
    configFromArray(configLocal);
    checkOverflow(configLocal);
}
x2.exports.configFromStringAndFormat = v2n2;
var fieldD = '_d';
var fieldDefaultDatePartsNow = '_defaultDatePartsNow';
var v1n0 = '_f';
var fieldUseUTC = '_useUTC';
var copyConfig = require('../moment').momentModules['lib/moment/constructor.js'].copyConfig;
var v1n1 = require('../moment').momentModules['lib/create/parsing-flags.js'];
var extend = require('../moment').momentModules['lib/utils/extend.js'];
var v1n2;
var isValid;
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
    var configfLen = configLocal[v1n0].length;
    if (configfLen === 0) {
        v1n1(configLocal).invalidFormat = true;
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
        tempConfig[v1n0] = configLocal[v1n0][i];
        v1n2(tempConfig);
        if (isValid(tempConfig)) {
            validFormatFound = true;
        }
        currentScore += v1n1(tempConfig).charsLeftOver;
        currentScore += v1n1(tempConfig).unusedTokens.length * 10;
        v1n1(tempConfig).score = currentScore;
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
x1.exports.configFromStringAndArray = configFromStringAndArray;
v1n2 = x2.exports.configFromStringAndFormat;
configFromISO = require('../moment').momentModules['lib/create/from-string.js'].configFromISO;
configFromRFC2822 = require('../moment').momentModules['lib/create/from-string.js'].configFromRFC2822;
configFromArray = require('../moment').momentModules['lib/create/from-array.js'].configFromArray;
expandFormat = require('../moment').momentModules['lib/format/format.js'].expandFormat;
formatTokenFunctions = require('../moment').momentModules['lib/format/format.js'].formatTokenFunctions;
formattingTokens = require('../moment').momentModules['lib/format/format.js'].formattingTokens;
checkOverflow = require('../moment').momentModules['lib/create/check-overflow.js'];
ensureFormatUnits = require('../moment').momentModules['lib/optional.js'].ensureFormatUnits;
loadEra = require('../moment').momentModules['lib/optional.js'].loadEra;
hooks.ISO_8601 = function () {};
hooks.RFC_2822 = function () {};
x2.exports.configFromStringAndFormat = v2n2;
isValid = require('../moment').momentModules['lib/create/valid.js'].isValid;
x1.exports.configFromStringAndArray = configFromStringAndArray;
getParseRegexForToken = require('../moment').momentModules['lib/parse/regex.js'].getParseRegexForToken;
addTimeToArrayFromToken = require('../moment').momentModules['lib/parse/token.js'].addTimeToArrayFromToken;
YEAR = require('../moment').momentModules['lib/units/constants.js'].YEAR;
HOUR = require('../moment').momentModules['lib/units/constants.js'].HOUR;
hooks = require('../moment').momentModules['lib/utils/hooks.js'].hooks;
v2n1 = require('../moment').momentModules['lib/create/parsing-flags.js'];
configFromISO = require('../moment').momentModules['lib/create/from-string.js'].configFromISO;
configFromRFC2822 = require('../moment').momentModules['lib/create/from-string.js'].configFromRFC2822;
configFromArray = require('../moment').momentModules['lib/create/from-array.js'].configFromArray;
expandFormat = require('../moment').momentModules['lib/format/format.js'].expandFormat;
formatTokenFunctions = require('../moment').momentModules['lib/format/format.js'].formatTokenFunctions;
formattingTokens = require('../moment').momentModules['lib/format/format.js'].formattingTokens;
checkOverflow = require('../moment').momentModules['lib/create/check-overflow.js'];
ensureFormatUnits = require('../moment').momentModules['lib/optional.js'].ensureFormatUnits;
loadEra = require('../moment').momentModules['lib/optional.js'].loadEra;
copyConfig = require('../moment').momentModules['lib/moment/constructor.js'].copyConfig;
v1n1 = require('../moment').momentModules['lib/create/parsing-flags.js'];
extend = require('../moment').momentModules['lib/utils/extend.js'];
v1n2 = x2.exports.configFromStringAndFormat;
isValid = require('../moment').momentModules['lib/create/valid.js'].isValid;
var merged = {};
var mergeIndex;
var mergeKeys;
var mergeKey;
mergeKeys = Object.keys(x2.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x2.exports[mergeKey];
}
mergeKeys = Object.keys(x1.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x1.exports[mergeKey];
}
module.exports = merged;
if (!coreMoment) {
    throw new Error('moment core missing');
}
