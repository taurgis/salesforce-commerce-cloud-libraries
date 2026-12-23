'use strict';

var getSetDayOfMonth;

var makeGetSet = require('../moment/get-set.js').makeGetSet;

var addFormatToken = require('../format/format.js').addFormatToken;

var addRegexToken = require('../parse/regex.js').addRegexToken;

var match1to2 = require('../parse/regex.js').match1to2;

var match2 = require('../parse/regex.js').match2;

var match1to2NoLeadingZero = require('../parse/regex.js').match1to2NoLeadingZero;

var addParseToken = require('../parse/token.js').addParseToken;

var DATE = require('./constants.js').DATE;

var toInt = require('../utils/to-int.js');

// FORMATTING

addFormatToken('D', ['DD', 2], 'Do', 'date');

// PARSING

addRegexToken('D', match1to2, match1to2NoLeadingZero);

addRegexToken('DD', match1to2, match2);

addRegexToken('Do', function (isStrict, locale) {
    // TODO: Remove "ordinalParse" fallback in next major release.
    return isStrict
        ? locale.uDayOfMonthOrdinalParse || locale.uOrdinalParse
        : locale.uDayOfMonthOrdinalParseLenient;
});

addParseToken(['D', 'DD'], DATE);

addParseToken('Do', function (input, array) {
    var arrayLocal = array;
    arrayLocal[DATE] = toInt(input.match(match1to2)[0]);
});

// MOMENTS

getSetDayOfMonth = makeGetSet('Date', true);

exports.getSetDayOfMonth = getSetDayOfMonth;
