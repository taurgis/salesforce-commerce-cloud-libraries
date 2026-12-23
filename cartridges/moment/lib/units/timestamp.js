'use strict';

var addFormatToken = require('../format/format.js').addFormatToken;

var addRegexToken = require('../parse/regex.js').addRegexToken;

var matchTimestamp = require('../parse/regex.js').matchTimestamp;

var matchSigned = require('../parse/regex.js').matchSigned;

var addParseToken = require('../parse/token.js').addParseToken;

var toInt = require('../utils/to-int.js');

// FORMATTING

addFormatToken('X', 0, 0, 'unix');

addFormatToken('x', 0, 0, 'valueOf');

// PARSING

addRegexToken('x', matchSigned);

addRegexToken('X', matchTimestamp);

addParseToken('X', function (input, array, config) {
    var configLocal = config;
    configLocal.uD = new Date(parseFloat(input) * 1000);
});

addParseToken('x', function (input, array, config) {
    var configLocal = config;
    configLocal.uD = new Date(toInt(input));
});
