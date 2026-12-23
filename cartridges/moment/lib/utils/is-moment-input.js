'use strict';

var isObjectEmpty = require('./is-object-empty.js');

var hasOwnProp = require('./has-own-prop.js');

var isObject = require('./is-object.js');

var isDate = require('./is-date.js');

var isNumber = require('./is-number.js');

var isString = require('./is-string.js');

var isMoment = require('../moment/constructor.js').isMoment;

var isArray = require('./is-array.js');

// type MomentInput = Moment | Date | string | number | (number | string)[] | MomentInputObject | void; // null | undefined
/**
 * isMomentInputObject.
 * @param {*} input - input value
 * @returns {*} result
 */
function isMomentInputObject(input) {
    var objectTest = isObject(input) && !isObjectEmpty(input);
    var propertyTest = false;
    var properties = [
        'years',
        'year',
        'y',
        'months',
        'month',
        'M',
        'days',
        'day',
        'd',
        'dates',
        'date',
        'D',
        'hours',
        'hour',
        'h',
        'minutes',
        'minute',
        'm',
        'seconds',
        'second',
        's',
        'milliseconds',
        'millisecond',
        'ms'
    ];
    var i;
    var property;
    var propertyLen = properties.length;

    for (i = 0; i < propertyLen; i += 1) {
        property = properties[i];
        propertyTest = propertyTest || hasOwnProp(input, property);
    }

    return objectTest && propertyTest;
}

/**
 * isNumberOrStringArray.
 * @param {*} input - input value
 * @returns {*} result
 */
function isNumberOrStringArray(input) {
    var arrayTest = isArray(input);
    var dataTypeTest = false;
    if (arrayTest) {
        dataTypeTest = input.filter(function (item) {
            return !isNumber(item) && isString(input);
        }).length === 0;
    }
    return arrayTest && dataTypeTest;
}

/**
 * isMomentInput.
 * @param {*} input - input value
 * @returns {*} result
 */
function isMomentInput(input) {
    return (
        isMoment(input)
        || isDate(input)
        || isString(input)
        || isNumber(input)
        || isNumberOrStringArray(input)
        || isMomentInputObject(input)
        || input === null
        || input === undefined
    );
}

exports.isMomentInput = isMomentInput;

exports.isMomentInputObject = isMomentInputObject;
