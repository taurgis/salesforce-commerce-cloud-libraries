'use strict';

var getSetMillisecond;

var makeGetSet = require('../moment/get-set.js').makeGetSet;

var addFormatToken = require('../format/format.js').addFormatToken;

var addRegexToken = require('../parse/regex.js').addRegexToken;

var match1 = require('../parse/regex.js').match1;

var match2 = require('../parse/regex.js').match2;

var match3 = require('../parse/regex.js').match3;

var match1to3 = require('../parse/regex.js').match1to3;

var matchUnsigned = require('../parse/regex.js').matchUnsigned;

var addParseToken = require('../parse/token.js').addParseToken;

var MILLISECOND = require('./constants.js').MILLISECOND;

var toInt = require('../utils/to-int.js');

/**
 * parseMs.
 * @param {*} input - input value
 * @param {*} array - array value
 */
function parseMs(input, array) {
    var arrayLocal = array;
    arrayLocal[MILLISECOND] = toInt(('0.' + input) * 1000);
}

// FORMATTING

addFormatToken('S', 0, 0, function () {
    return ~~(this.millisecond() / 100);
});

addFormatToken(0, ['SS', 2], 0, function () {
    return ~~(this.millisecond() / 10);
});

addFormatToken(0, ['SSS', 3], 0, 'millisecond');

addFormatToken(0, ['SSSS', 4], 0, function () {
    return this.millisecond() * 10;
});

addFormatToken(0, ['SSSSS', 5], 0, function () {
    return this.millisecond() * 100;
});

addFormatToken(0, ['SSSSSS', 6], 0, function () {
    return this.millisecond() * 1000;
});

addFormatToken(0, ['SSSSSSS', 7], 0, function () {
    return this.millisecond() * 10000;
});

addFormatToken(0, ['SSSSSSSS', 8], 0, function () {
    return this.millisecond() * 100000;
});

addFormatToken(0, ['SSSSSSSSS', 9], 0, function () {
    return this.millisecond() * 1000000;
});

// PARSING

addRegexToken('S', match1to3, match1);

addRegexToken('SS', match1to3, match2);

addRegexToken('SSS', match1to3, match3);

var token;

for (token = 'SSSS'; token.length <= 9; token += 'S') {
    addRegexToken(token, matchUnsigned);
}

for (token = 'S'; token.length <= 9; token += 'S') {
    addParseToken(token, parseMs);
}

getSetMillisecond = makeGetSet('Milliseconds', false);

exports.getSetMillisecond = getSetMillisecond;
