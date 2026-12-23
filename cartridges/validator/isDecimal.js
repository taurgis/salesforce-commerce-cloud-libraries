'use strict';

var mod0Module = require('./lib/alpha');
var decimal = mod0Module.decimal;
var merge = require('./lib/util/merge');
var assertString = require('./lib/util/assertString');
var includes = require('./lib/util/includesArray');
/**
 * decimalRegExp.
 *
 * @param {*} options - options value
 * @returns {*} Result of decimalRegExp
 */
function decimalRegExp(options) {
    var regExp = new RegExp(((('^[-+]?([0-9]+)?(\\' + (decimal[options.locale]) + ('[0-9]{')) + (options.decimal_digits) + ('})')) + (options.force_decimal ? '' : '?') + ('$')));
    return regExp;
}
var defaultDecimalOptions = {
    force_decimal: false,
    decimal_digits: '1,',
    locale: 'en-US'
};
var blacklist = ['', '-', '+'];
/**
 * isDecimal.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isDecimal
 */
function isDecimal(str, options) {
    var optionsValue = options;
    assertString(str);
    optionsValue = merge(optionsValue, defaultDecimalOptions);
    if (optionsValue.locale in decimal) {
        return !includes(blacklist, str.replace(/ /g, '')) && decimalRegExp(optionsValue).test(str);
    }
    throw new Error(("Invalid locale '" + (optionsValue.locale) + ("'")));
}
module.exports = isDecimal;
