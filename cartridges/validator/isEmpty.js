'use strict';

var assertString = require('./lib/util/assertString');
var merge = require('./lib/util/merge');
var defaultIsEmptyOptions = {
    ignore_whitespace: false
};
/**
 * isEmpty.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isEmpty
 */
function isEmpty(str, options) {
    var optionsValue = options;
    assertString(str);
    optionsValue = merge(optionsValue, defaultIsEmptyOptions);
    return (optionsValue.ignore_whitespace ? str.trim().length : str.length) === 0;
}
module.exports = isEmpty;
