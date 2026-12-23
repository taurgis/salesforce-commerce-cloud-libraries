'use strict';

var merge = require('./lib/util/merge');
var startsWith = require('./lib/util/startsWith');
var find = require('./lib/util/find');
var defaultDateOptions = {
    format: 'YYYY/MM/DD',
    delimiters: ['/', '-'],
    strictMode: false
};
/**
 * isValidFormat.
 *
 * @param {*} format - format value
 * @returns {*} Result of isValidFormat
 */
function isValidFormat(format) {
    return /(^(y{4}|y{2})[./-](m{1,2})[./-](d{1,2})$)|(^(m{1,2})[./-](d{1,2})[./-]((y{4}|y{2})$))|(^(d{1,2})[./-](m{1,2})[./-]((y{4}|y{2})$))/gi.test(format);
}
/**
 * zip.
 *
 * @param {*} date - date value
 * @param {*} format - format value
 * @returns {*} Result of zip
 */
function zip(date, format) {
    var zippedArr = [];
    var len = Math.max(date.length, format.length);
    for (var i = 0; i < len; i++) {
        zippedArr.push([date[i], format[i]]);
    }
    return zippedArr;
}
/**
 * isDate.
 *
 * @param {*} input - input value
 * @param {*} options - options value
 * @returns {*} Result of isDate
 */
function isDate(input, options) {
    var optionsValue = options;
    if (typeof optionsValue === 'string') {
    // Allow backward compatibility for old format isDate(input [, format])
        optionsValue = merge({
            format: optionsValue
        }, defaultDateOptions);
    } else {
        optionsValue = merge(optionsValue, defaultDateOptions);
    }
    if (typeof input === 'string' && isValidFormat(optionsValue.format)) {
        if (optionsValue.strictMode && input.length !== optionsValue.format.length) return false;
        var formatDelimiter = find(optionsValue.delimiters, function (delimiter) { return optionsValue.format.indexOf(delimiter) !== -1; });
        var dateDelimiter = optionsValue.strictMode ? formatDelimiter : find(optionsValue.delimiters, function (delimiter) { return input.indexOf(delimiter) !== -1; });
        var dateAndFormat = zip(input.split(dateDelimiter), optionsValue.format.toLowerCase().split(formatDelimiter));
        var dateObj = {};
        for (var forOfIndex = 0; forOfIndex < dateAndFormat.length; forOfIndex += 1) {
            var [dateWord, formatWord] = dateAndFormat[forOfIndex];
            if (!dateWord || !formatWord || dateWord.length !== formatWord.length) {
                return false;
            }
            dateObj[formatWord.charAt(0)] = dateWord;
        }
        var fullYear = dateObj.y;

        // Check if the year starts with a hyphen
        if (startsWith(fullYear, '-')) {
            return false; // Hyphen before year is not allowed
        }
        if (dateObj.y.length === 2) {
            var parsedYear = parseInt(dateObj.y, 10);
            if (isNaN(parsedYear)) {
                return false;
            }
            var currentYearLastTwoDigits = new Date().getFullYear() % 100;
            if (parsedYear < currentYearLastTwoDigits) {
                fullYear = ('20' + (dateObj.y));
            } else {
                fullYear = ('19' + (dateObj.y));
            }
        }
        var month = dateObj.m;
        if (dateObj.m.length === 1) {
            month = ('0' + (dateObj.m));
        }
        var day = dateObj.d;
        if (dateObj.d.length === 1) {
            day = ('0' + (dateObj.d));
        }
        return new Date(((('' + (fullYear) + ('-')) + (month) + ('-')) + (day) + ('T00:00:00.000Z'))).getUTCDate() === +dateObj.d;
    }
    if (!optionsValue.strictMode) {
        return Object.prototype.toString.call(input) === '[object Date]' && isFinite(input);
    }
    return false;
}
module.exports = isDate;
