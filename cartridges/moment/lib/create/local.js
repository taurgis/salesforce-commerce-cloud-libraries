'use strict';

var createLocalOrUTC;

/**
 * createLocal.
 * @param {*} input - input value
 * @param {*} format - format value
 * @param {*} locale - locale value
 * @param {*} strict - strict value
 * @returns {*} result
 */
function createLocal(input, format, locale, strict) {
    createLocalOrUTC = require('./from-anything.js').createLocalOrUTC;
    return createLocalOrUTC(input, format, locale, strict, false);
}

exports.createLocal = createLocal;
