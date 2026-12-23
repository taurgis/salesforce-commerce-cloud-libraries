'use strict';

var assertString = require('./lib/util/assertString');
var rgbColor = /^rgb\((([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5]),){2}([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\)$/;
var rgbaColor = /^rgba\((([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5]),){3}(0?\.\d\d?|1(\.0)?|0(\.0)?)\)$/;
var rgbColorPercent = /^rgb\((([0-9]%|[1-9][0-9]%|100%),){2}([0-9]%|[1-9][0-9]%|100%)\)$/;
var rgbaColorPercent = /^rgba\((([0-9]%|[1-9][0-9]%|100%),){3}(0?\.\d\d?|1(\.0)?|0(\.0)?)\)$/;
var startsWithRgb = /^rgba?/;
/**
 * isRgbColor.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isRgbColor
 */
function isRgbColor(str, options) {
    var strValue = str;
    assertString(strValue);
    // default options to true for percent and false for spaces
    var allowSpaces = false;
    var includePercentValues = true;
    if (typeof options !== 'object') {
        if (arguments.length >= 2) {
            includePercentValues = arguments[1];
        }
    } else {
        allowSpaces = options.allowSpaces !== undefined ? options.allowSpaces : allowSpaces;
        includePercentValues = options.includePercentValues !== undefined ? options.includePercentValues : includePercentValues;
    }
    if (allowSpaces) {
    // make sure it starts with continuous rgba? without spaces before stripping
        if (!startsWithRgb.test(strValue)) {
            return false;
        }
        // strip all whitespace
        strValue = strValue.replace(/\s/g, '');
    }
    if (!includePercentValues) {
        return rgbColor.test(strValue) || rgbaColor.test(strValue);
    }
    return rgbColor.test(strValue) || rgbaColor.test(strValue) || rgbColorPercent.test(strValue) || rgbaColorPercent.test(strValue);
}
module.exports = isRgbColor;
