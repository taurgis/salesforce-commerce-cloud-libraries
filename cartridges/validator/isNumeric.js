'use strict';

var mod0Module = require('./lib/alpha');
var decimal = mod0Module.decimal;
var assertString = require('./lib/util/assertString');
var numericNoSymbols = /^[0-9]+$/;
/**
 * isNumeric.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isNumeric
 */
function isNumeric(str, options) {
    assertString(str);
    if (options && options.no_symbols) {
        return numericNoSymbols.test(str);
    }
    return new RegExp(('^[+-]?([0-9]*[' + ((options || {}).locale ? decimal[options.locale] : '.') + ('])?[0-9]+$'))).test(str);
}
module.exports = isNumeric;
