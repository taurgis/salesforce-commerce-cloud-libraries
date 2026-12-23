'use strict';

var addFormatToken = require('../format/format.js').addFormatToken;

var addRegexToken = require('../parse/regex.js').addRegexToken;

var match3 = require('../parse/regex.js').match3;

var match1to3 = require('../parse/regex.js').match1to3;

var addParseToken = require('../parse/token.js').addParseToken;

var toInt = require('../utils/to-int.js');

// HELPERS

// MOMENTS

/**
 * getSetDayOfYear.
 * @param {*} input - input value
 * @returns {*} result
 */
function getSetDayOfYear(input) {
    var dayOfYear = Math.round(
        (this.clone().startOf('day') - this.clone().startOf('year')) / 864e5
    ) + 1;
    return input == null ? dayOfYear : this.add(input - dayOfYear, 'd');
}

// FORMATTING

addFormatToken('DDD', ['DDDD', 3], 'DDDo', 'dayOfYear');

// PARSING

addRegexToken('DDD', match1to3);

addRegexToken('DDDD', match3);

addParseToken(['DDD', 'DDDD'], function (input, array, config) {
    var configLocal = config;
    configLocal.uDayOfYear = toInt(input);
});

exports.getSetDayOfYear = getSetDayOfYear;
