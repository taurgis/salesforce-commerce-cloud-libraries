'use strict';

var assertString = require('./lib/util/assertString');
var isNullOrUndefined = require('./lib/util/nullUndefinedCheck');
var int = /^(?:[-+]?(?:0|[1-9][0-9]*))$/;
var intLeadingZeroes = /^[-+]?[0-9]+$/;
/**
 * isInt.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isInt
 */
function isInt(str, options) {
    var optionsValue = options;
    assertString(str);
    optionsValue = optionsValue || {};

    // Get the regex to use for testing, based on whether
    // leading zeroes are allowed or not.
    var regex = optionsValue.allow_leading_zeroes === false ? int : intLeadingZeroes;

    // Check min/max/lt/gt
    var minCheckPassed = !Object.prototype.hasOwnProperty.call(optionsValue, 'min') || isNullOrUndefined(optionsValue.min) || (str >= optionsValue.min);
    var maxCheckPassed = !Object.prototype.hasOwnProperty.call(optionsValue, 'max') || isNullOrUndefined(optionsValue.max) || (str <= optionsValue.max);
    var ltCheckPassed = !Object.prototype.hasOwnProperty.call(optionsValue, 'lt') || isNullOrUndefined(optionsValue.lt) || (str < optionsValue.lt);
    var gtCheckPassed = !Object.prototype.hasOwnProperty.call(optionsValue, 'gt') || isNullOrUndefined(optionsValue.gt) || (str > optionsValue.gt);
    return regex.test(str) && minCheckPassed && maxCheckPassed && ltCheckPassed && gtCheckPassed;
}
module.exports = isInt;
