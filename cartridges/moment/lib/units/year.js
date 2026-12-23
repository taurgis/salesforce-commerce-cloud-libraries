'use strict';

var getSetYear;

var addRegexToken = require('../parse/regex.js').addRegexToken;

var match1to2 = require('../parse/regex.js').match1to2;

var match1to4 = require('../parse/regex.js').match1to4;

var match1to6 = require('../parse/regex.js').match1to6;

var match2 = require('../parse/regex.js').match2;

var match4 = require('../parse/regex.js').match4;

var match6 = require('../parse/regex.js').match6;

var matchSigned = require('../parse/regex.js').matchSigned;

var addParseToken = require('../parse/token.js').addParseToken;

var isLeapYear = require('../utils/is-leap-year.js').isLeapYear;

var hooks = require('../utils/hooks.js').hooks;

var YEAR = require('./constants.js').YEAR;

var toInt = require('../utils/to-int.js');

var zeroFill = require('../utils/zero-fill.js');

var makeGetSet;

var addFormatToken;

// HELPERS

/**
 * daysInYear.
 * @param {*} year - year value
 * @returns {*} result
 */
function daysInYear(year) {
    return isLeapYear(year) ? 366 : 365;
}

/**
 * getIsLeapYear.
 * @returns {*} result
 */
function getIsLeapYear() {
    return isLeapYear(this.year());
}

exports.daysInYear = daysInYear;
exports.getIsLeapYear = getIsLeapYear;
exports.isLeapYear = isLeapYear;
exports.getSetYear = getSetYear;

makeGetSet = require('../moment/get-set.js').makeGetSet;

addFormatToken = require('../format/format.js').addFormatToken;

// FORMATTING

addFormatToken('Y', 0, 0, function () {
    var y = this.year();
    return y <= 9999 ? zeroFill(y, 4) : '+' + y;
});

addFormatToken(0, ['YY', 2], 0, function () {
    return this.year() % 100;
});

addFormatToken(0, ['YYYY', 4], 0, 'year');

addFormatToken(0, ['YYYYY', 5], 0, 'year');

addFormatToken(0, ['YYYYYY', 6, true], 0, 'year');

// PARSING

addRegexToken('Y', matchSigned);

addRegexToken('YY', match1to2, match2);

addRegexToken('YYYY', match1to4, match4);

addRegexToken('YYYYY', match1to6, match6);

addRegexToken('YYYYYY', match1to6, match6);

addParseToken(['YYYYY', 'YYYYYY'], YEAR);

addParseToken('YYYY', function (input, array) {
    var inputLocal = input;
    var arrayLocal = array;
    arrayLocal[YEAR] = inputLocal.length === 2 ? hooks.parseTwoDigitYear(inputLocal) : toInt(inputLocal);
});

addParseToken('YY', function (input, array) {
    var arrayLocal = array;
    arrayLocal[YEAR] = hooks.parseTwoDigitYear(input);
});

addParseToken('Y', function (input, array) {
    var arrayLocal = array;
    arrayLocal[YEAR] = parseInt(input, 10);
});

// HOOKS

hooks.parseTwoDigitYear = function (input) {
    return toInt(input) + (toInt(input) > 68 ? 1900 : 2000);
};

// MOMENTS

getSetYear = makeGetSet('FullYear', true);

exports.daysInYear = daysInYear;
exports.getIsLeapYear = getIsLeapYear;
exports.isLeapYear = isLeapYear;
exports.getSetYear = getSetYear;
