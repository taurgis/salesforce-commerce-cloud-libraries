'use strict';

var getSetSecond;

var makeGetSet = require('../moment/get-set.js').makeGetSet;

var addFormatToken = require('../format/format.js').addFormatToken;

var addRegexToken = require('../parse/regex.js').addRegexToken;

var match1to2 = require('../parse/regex.js').match1to2;

var match2 = require('../parse/regex.js').match2;

var match1to2HasZero = require('../parse/regex.js').match1to2HasZero;

var addParseToken = require('../parse/token.js').addParseToken;

var SECOND = require('./constants.js').SECOND;

// FORMATTING

addFormatToken('s', ['ss', 2], 0, 'second');

// PARSING

addRegexToken('s', match1to2, match1to2HasZero);

addRegexToken('ss', match1to2, match2);

addParseToken(['s', 'ss'], SECOND);

// MOMENTS

getSetSecond = makeGetSet('Seconds', false);

exports.getSetSecond = getSetSecond;
