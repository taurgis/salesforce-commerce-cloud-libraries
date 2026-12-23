'use strict';

var toDate = require('./toDate');
/**
 * isAfter.
 *
 * @param {*} date - date value
 * @param {*} options - options value
 * @returns {*} Result of isAfter
 */
function isAfter(date, options) {
    // For backwards compatibility:
    // isAfter(str [, date]), i.e. `options` could be used as argument for the legacy `date`
    var comparisonDate = (typeof options === 'object' ? options.comparisonDate : options) || Date().toString();
    var comparison = toDate(comparisonDate);
    var original = toDate(date);
    return !!(original && comparison && (original > comparison));
}
module.exports = isAfter;
