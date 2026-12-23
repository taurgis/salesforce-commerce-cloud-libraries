'use strict';

var assertString = require('./lib/util/assertString');
var toString = require('./lib/util/toString');
var merge = require('./lib/util/merge');
var defaultContainsOptions = {
    ignoreCase: false,
    minOccurrences: 1
};
/**
 * contains.
 *
 * @param {*} str - str value
 * @param {*} elem - elem value
 * @param {*} options - options value
 * @returns {*} Result of contains
 */
function contains(str, elem, options) {
    var optionsValue = options;
    assertString(str);
    optionsValue = merge(optionsValue, defaultContainsOptions);
    if (optionsValue.ignoreCase) {
        return str.toLowerCase().split(toString(elem).toLowerCase()).length > optionsValue.minOccurrences;
    }
    return str.split(toString(elem)).length > optionsValue.minOccurrences;
}
module.exports = contains;
