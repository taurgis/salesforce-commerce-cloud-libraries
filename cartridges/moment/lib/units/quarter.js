'use strict';

var addFormatToken = require('../format/format.js').addFormatToken;

var addRegexToken = require('../parse/regex.js').addRegexToken;

var match1 = require('../parse/regex.js').match1;

var addParseToken = require('../parse/token.js').addParseToken;

var MONTH = require('./constants.js').MONTH;

var toInt = require('../utils/to-int.js');

// MOMENTS

/**
 * getSetQuarter.
 * @param {*} input - input value
 * @returns {*} result
 */
function getSetQuarter(input) {
    return input == null
        ? Math.ceil((this.month() + 1) / 3)
        : this.month((input - 1) * 3 + (this.month() % 3));
}

// FORMATTING

addFormatToken('Q', 0, 'Qo', 'quarter');

// PARSING

addRegexToken('Q', match1);

addParseToken('Q', function (input, array) {
    var arrayLocal = array;
    arrayLocal[MONTH] = (toInt(input) - 1) * 3;
});

exports.getSetQuarter = getSetQuarter;
