'use strict';

var mod0Module = require('./lib/alpha');
var decimal = mod0Module.decimal;
var assertString = require('./lib/util/assertString');
var isNullOrUndefined = require('./lib/util/nullUndefinedCheck');
/**
 * isFloat.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isFloat
 */
function isFloat(str, options) {
    var optionsValue = options;
    assertString(str);
    optionsValue = optionsValue || {};
    var float = new RegExp(`^(?:[-+])?(?:[0-9]+)?(?:\\${optionsValue.locale ? decimal[optionsValue.locale] : '.'}[0-9]*)?(?:[eE][\\+\\-]?(?:[0-9]+))?$`);
    if ((str === '') || (str === '.') || (str === ',') || (str === '-') || (str === '+')) {
        return false;
    }
    var value = parseFloat(str.replace(',', '.'));
    return float.test(str) && ((!Object.prototype.hasOwnProperty.call(optionsValue, 'min') || isNullOrUndefined(optionsValue.min) || (value >= optionsValue.min))) && ((!Object.prototype.hasOwnProperty.call(optionsValue, 'max') || isNullOrUndefined(optionsValue.max) || (value <= optionsValue.max))) && ((!Object.prototype.hasOwnProperty.call(optionsValue, 'lt') || isNullOrUndefined(optionsValue.lt) || (value < optionsValue.lt))) && ((!Object.prototype.hasOwnProperty.call(optionsValue, 'gt') || isNullOrUndefined(optionsValue.gt) || (value > optionsValue.gt)));
}
var locales = Object.keys(decimal);
module.exports = isFloat;
module.exports.locales = locales;
