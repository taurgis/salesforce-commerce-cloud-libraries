'use strict';

var copyConfig = require('../moment/constructor.js').copyConfig;

var getParsingFlags = require('./parsing-flags.js');

var extend = require('../utils/extend.js');

var configFromStringAndFormat;

var isValid;

var aliasMoment = require('../utils/underscore-alias.js').aliasMoment;

// date from string and array of format strings
/**
 * configFromStringAndArray.
 * @param {*} config - config value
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
    var configfLen = configLocal.uF.length;

    if (configfLen === 0) {
        getParsingFlags(configLocal).invalidFormat = true;
        configLocal.uD = new Date(NaN);
        return;
    }

    for (i = 0; i < configfLen; i++) {
        currentScore = 0;
        validFormatFound = false;
        tempConfig = copyConfig({}, configLocal);
        if (configLocal.uUseUTC != null) {
            tempConfig.uUseUTC = configLocal.uUseUTC;
        }
        aliasMoment(tempConfig);
        tempConfig.uDefaultDatePartsNow = defaultDatePartsNow;
        tempConfig.uF = configLocal.uF[i];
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

exports.configFromStringAndArray = configFromStringAndArray;

configFromStringAndFormat = require('./from-string-and-format.js').configFromStringAndFormat;

isValid = require('./valid.js').isValid;

exports.configFromStringAndArray = configFromStringAndArray;
