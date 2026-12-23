'use strict';

var assertString = require('./lib/util/assertString');
var imeiRegexWithoutHyphens = /^[0-9]{15}$/;
var imeiRegexWithHyphens = /^\d{2}-\d{6}-\d{6}-\d{1}$/;
/**
 * isIMEI.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isIMEI
 */
function isIMEI(str, options) {
    var strValue = str;
    var optionsValue = options;
    assertString(strValue);
    optionsValue = optionsValue || {};

    // default regex for checking imei is the one without hyphens

    var imeiRegex = imeiRegexWithoutHyphens;
    if (optionsValue.allow_hyphens) {
        imeiRegex = imeiRegexWithHyphens;
    }
    if (!imeiRegex.test(strValue)) {
        return false;
    }
    strValue = strValue.replace(/-/g, '');
    var sum = 0;
    var mul = 2;
    var l = 14;
    for (var i = 0; i < l; i++) {
        var digit = strValue.substring(l - i - 1, l - i);
        var tp = parseInt(digit, 10) * mul;
        if (tp >= 10) {
            sum += (tp % 10) + 1;
        } else {
            sum += tp;
        }
        if (mul === 1) {
            mul += 1;
        } else {
            mul -= 1;
        }
    }
    var chk = ((10 - (sum % 10))) % 10;
    if (chk !== parseInt(strValue.substring(14, 15), 10)) {
        return false;
    }
    return true;
}
module.exports = isIMEI;
