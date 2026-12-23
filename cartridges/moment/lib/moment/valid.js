'use strict';

var uIsValid = require('../create/valid.js').isValid;

var extend = require('../utils/extend.js');

var getParsingFlags = require('../create/parsing-flags.js');

/**
 * isValid.
 * @returns {*} result
 */
function isValid() {
    return uIsValid(this);
}

/**
 * parsingFlags.
 * @returns {*} result
 */
function parsingFlags() {
    return extend({}, getParsingFlags(this));
}

/**
 * invalidAt.
 * @returns {*} result
 */
function invalidAt() {
    return getParsingFlags(this).overflow;
}

exports.isValid = isValid;

exports.parsingFlags = parsingFlags;

exports.invalidAt = invalidAt;
