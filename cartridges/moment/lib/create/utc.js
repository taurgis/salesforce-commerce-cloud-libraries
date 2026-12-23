'use strict';

var createLocalOrUTC;

/**
 * createUTC.
 * @param {*} input - input value
 * @param {*} format - format value
 * @param {*} locale - locale value
 * @param {*} strict - strict value
 * @returns {*} result
 */
function createUTC(input, format, locale, strict) {
    createLocalOrUTC = require('./from-anything.js').createLocalOrUTC;
    return createLocalOrUTC(input, format, locale, strict, true).utc();
}

exports.createUTC = createUTC;
