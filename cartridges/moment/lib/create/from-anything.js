'use strict';

var isArray = require('../utils/is-array.js');

var isObject = require('../utils/is-object.js');

var isObjectEmpty = require('../utils/is-object-empty.js');

var isUndefined = require('../utils/is-undefined.js');

var isNumber = require('../utils/is-number.js');

var isDate = require('../utils/is-date.js');

var map = require('../utils/map.js');

var Moment = require('../moment/constructor.js').Moment;

var isMoment = require('../moment/constructor.js').isMoment;

var hooks = require('../utils/hooks.js').hooks;

var createInvalid;

var getLocale;

var checkOverflow;

var isValid;

var configFromString;

var configFromArray;

var configFromObject;

var aliasMoment = require('../utils/underscore-alias.js').aliasMoment;

/**
 * configFromInput.
 * @param {*} config - config value
 */
function configFromInput(config) {
    var configLocal = config;
    var input = configLocal.uI;
    if (isUndefined(input)) {
        configLocal.uD = new Date(hooks.now());
    } else if (isDate(input)) {
        configLocal.uD = new Date(input.valueOf());
    } else if (typeof input === 'string') {
        configFromString(configLocal);
    } else if (isArray(input)) {
        configLocal.uA = map(input.slice(0), function (obj) {
            return parseInt(obj, 10);
        });
        configFromArray(configLocal);
    } else if (isObject(input)) {
        configFromObject(configLocal);
    } else if (isNumber(input)) {
        // from milliseconds
        configLocal.uD = new Date(input);
    } else {
        hooks.createFromInputFallback(configLocal);
    }
}

/**
 * prepareConfig.
 * @param {*} config - config value
 * @returns {*} result
 */
function prepareConfig(config) {
    var configLocal = config;
    var input = configLocal.uI;
    var format = configLocal.uF;

    configLocal.uLocale = configLocal.uLocale || getLocale(configLocal.uL);

    if (input === null || (format === undefined && input === '')) {
        return createInvalid({ nullInput: true });
    }

    if (typeof input === 'string') {
        configLocal.uI = input = configLocal.uLocale.preparse(input);
    }

    if (isMoment(input)) {
        return new Moment(checkOverflow(input));
    } if (isDate(input)) {
        configLocal.uD = input;
    } else if (isArray(format)) {
        require('./from-string-and-array.js').configFromStringAndArray(configLocal);
    } else if (format) {
        require('./from-string-and-format.js').configFromStringAndFormat(configLocal);
    } else {
        configFromInput(configLocal);
    }

    if (!isValid(configLocal)) {
        configLocal.uD = null;
    }

    return configLocal;
}

/**
 * createFromConfig.
 * @param {*} config - config value
 * @returns {*} result
 */
function createFromConfig(config) {
    var res = new Moment(checkOverflow(prepareConfig(config)));
    if (res.uNextDay) {
        // Adding is smart enough around DST
        res.add(1, 'd');
        res.uNextDay = undefined;
    }

    return res;
}

/**
 * createLocalOrUTC.
 * @param {*} input - input value
 * @param {*} format - format value
 * @param {*} locale - locale value
 * @param {*} strict - strict value
 * @param {*} isUTC - isUTC value
 * @returns {*} result
 */
function createLocalOrUTC(input, format, locale, strict, isUTC) {
    var inputLocal = input;
    var formatLocal = format;
    var localeLocal = locale;
    var strictLocal = strict;
    var c = {};

    if (formatLocal === true || formatLocal === false) {
        strictLocal = formatLocal;
        formatLocal = undefined;
    }

    if (localeLocal === true || localeLocal === false) {
        strictLocal = localeLocal;
        localeLocal = undefined;
    }

    if (
        (isObject(inputLocal) && isObjectEmpty(inputLocal))
        || (isArray(inputLocal) && inputLocal.length === 0)
    ) {
        inputLocal = undefined;
    }
    // object construction must be done this way.
    // https://github.com/moment/moment/issues/1423
    c.uIsAMomentObject = true;
    c.uUseUTC = c.uIsUTC = isUTC;
    c.uL = localeLocal;
    c.uI = inputLocal;
    c.uF = formatLocal;
    c.uStrict = strictLocal;
    aliasMoment(c);

    return createFromConfig(c);
}

exports.prepareConfig = prepareConfig;
exports.createLocalOrUTC = createLocalOrUTC;

createInvalid = require('./valid.js').createInvalid;

getLocale = require('../locale/locales.js').getLocale;

checkOverflow = require('./check-overflow.js');

isValid = require('./valid.js').isValid;

configFromString = require('./from-string.js').configFromString;

configFromArray = require('./from-array.js').configFromArray;

configFromObject = require('./from-object.js').configFromObject;

exports.prepareConfig = prepareConfig;
exports.createLocalOrUTC = createLocalOrUTC;
