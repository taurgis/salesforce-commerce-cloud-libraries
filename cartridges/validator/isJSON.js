'use strict';

var assertString = require('./lib/util/assertString');
var includes = require('./lib/util/includesArray');
var merge = require('./lib/util/merge');
var defaultJsonOptions = {
    allow_primitives: false,
    allow_any_value: false
};
/**
 * isJSON.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isJSON
 */
function isJSON(str, options) {
    var optionsValue = options;
    assertString(str);
    try {
        optionsValue = merge(optionsValue, defaultJsonOptions);
        var obj = JSON.parse(str);

        // When allow_any_value is true, accept anything that JSON.parse successfully parses
        if (optionsValue.allow_any_value) {
            return true;
        }
        var primitives = [];
        if (optionsValue.allow_primitives) {
            primitives = [null, false, true];
        }
        return includes(primitives, obj) || (!!obj && (typeof obj === 'object'));
    } catch (e) { /* ignore */ }
    return false;
}
module.exports = isJSON;
