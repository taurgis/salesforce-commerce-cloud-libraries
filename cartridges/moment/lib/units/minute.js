'use strict';

var getSetMinute;

var makeGetSet = require('../moment/get-set.js').makeGetSet;

var addFormatToken = require('../format/format.js').addFormatToken;

var addRegexToken = require('../parse/regex.js').addRegexToken;

var match1to2 = require('../parse/regex.js').match1to2;

var match2 = require('../parse/regex.js').match2;

var match1to2HasZero = require('../parse/regex.js').match1to2HasZero;

var addParseToken = require('../parse/token.js').addParseToken;

var MINUTE = require('./constants.js').MINUTE;

// FORMATTING

addFormatToken('m', ['mm', 2], 0, 'minute');

// PARSING

addRegexToken('m', match1to2, match1to2HasZero);

addRegexToken('mm', match1to2, match2);

addParseToken(['m', 'mm'], MINUTE);

// MOMENTS

getSetMinute = makeGetSet('Minutes', false);

exports.getSetMinute = getSetMinute;
