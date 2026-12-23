'use strict';

var assertString = require('./lib/util/assertString');

// https://en.wikipedia.org/wiki/ISO_6346
// according to ISO6346 standard, checksum digit is mandatory for freight container but recommended
// for other container types (J and Z)
var isISO6346Str = /^[A-Z]{3}(U[0-9]{7})|([J,Z][0-9]{6,7})$/;
var isDigit = /^[0-9]$/;
/**
 * isISO6346.
 *
 * @param {*} str - str value
 * @returns {*} Result of isISO6346
 */
function isISO6346(str) {
    var strValue = str;
    assertString(strValue);
    strValue = strValue.toUpperCase();
    if (!isISO6346Str.test(strValue)) return false;
    if (strValue.length === 11) {
        var sum = 0;
        for (var i = 0; i < (strValue.length - 1); i++) {
            if (!isDigit.test(strValue[i])) {
                var convertedCode;
                var letterCode = strValue.charCodeAt(i) - 55;
                if (letterCode < 11) convertedCode = letterCode; else if ((letterCode >= 11) && (letterCode <= 20)) convertedCode = 12 + (letterCode % 11); else if ((letterCode >= 21) && (letterCode <= 30)) convertedCode = 23 + (letterCode % 21); else convertedCode = 34 + (letterCode % 31);
                sum += convertedCode * (2 ** i);
            } else sum += strValue[i] * (2 ** i);
        }
        var checkSumDigit = sum % 11;
        if (checkSumDigit === 10) checkSumDigit = 0;
        return Number(strValue[strValue.length - 1]) === checkSumDigit;
    }
    return true;
}
var isFreightContainerID = isISO6346;
module.exports = isISO6346;
module.exports.isISO6346 = isISO6346;
module.exports.isFreightContainerID = isFreightContainerID;
