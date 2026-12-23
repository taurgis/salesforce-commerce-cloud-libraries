'use strict';

var defaultOrdinal;
var defaultDayOfMonthOrdinalParse;

/**
 * ordinal.
 * @param {*} number - number value
 * @returns {*} result
 */
function ordinal(number) {
    return this.uOrdinal.replace('%d', number);
}

defaultOrdinal = '%d';

defaultDayOfMonthOrdinalParse = /\d{1,2}/;

exports.ordinal = ordinal;
exports.defaultOrdinal = defaultOrdinal;
exports.defaultDayOfMonthOrdinalParse = defaultDayOfMonthOrdinalParse;
