'use strict';

var match1;
var match2;
var match3;
var match4;
var match6;
var match1to2;
var match3to4;
var match5to6;
var match1to3;
var match1to4;
var match1to6;
var matchUnsigned;
var matchSigned;
var matchOffset;
var matchShortOffset;
var matchTimestamp;
var matchWord;
var match1to2NoLeadingZero;
var match1to2HasZero;
var regexes;

var hasOwnProp = require('../utils/has-own-prop.js');

var isFunction = require('../utils/is-function.js');

/**
 * addRegexToken.
 * @param {*} token - token value
 * @param {*} regex - regex value
 * @param {*} strictRegex - strictRegex value
 */
function addRegexToken(token, regex, strictRegex) {
    regexes[token] = isFunction(regex)
        ? regex
        : function (isStrict, localeData) {
            if (localeData) {
                // Callback keeps the upstream argument list.
            }
            return isStrict && strictRegex ? strictRegex : regex;
        };
}

/**
 * regexEscape.
 * @param {*} s - s value
 * @returns {*} result
 */
function regexEscape(s) {
    return s.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
}

/**
 * unescapeFormat.
 * @param {*} s - s value
 * @returns {*} result
 */
function unescapeFormat(s) {
    return regexEscape(
        s
            .replace('\\', '')
            .replace(
                /\\(\[)|\\(\])|\[([^\][]*)\]|\\(.)/g,
                /**
                 * helper.
                 * @param {*} matched - matched value
                 * @param {*} p1 - p1 value
                 * @param {*} p2 - p2 value
                 * @param {*} p3 - p3 value
                 * @param {*} p4 - p4 value
                 * @returns {*} result
                 */
                function (matched, p1, p2, p3, p4) {
                    return p1 || p2 || p3 || p4;
                }
            )
    );
}

/**
 * getParseRegexForToken.
 * @param {*} token - token value
 * @param {*} config - config value
 * @returns {*} result
 */
function getParseRegexForToken(token, config) {
    if (!hasOwnProp(regexes, token)) {
        return new RegExp(unescapeFormat(token));
    }

    return regexes[token](config.uStrict, config.uLocale);
}

// Code from http://stackoverflow.com/questions/3561493/is-there-a-regexp-escape-function-in-javascript

match1 = /\d/;

//       0 - 9
match2 = /\d\d/;

//      00 - 99
match3 = /\d{3}/;

//     000 - 999
match4 = /\d{4}/;

//    0000 - 9999
match6 = /[+-]?\d{6}/;

// -999999 - 999999
match1to2 = /\d\d?/;

//       0 - 99
match3to4 = /\d\d\d\d?/;

//     999 - 9999
match5to6 = /\d\d\d\d\d\d?/;

//   99999 - 999999
match1to3 = /\d{1,3}/;

//       0 - 999
match1to4 = /\d{1,4}/;

//       0 - 9999
match1to6 = /[+-]?\d{1,6}/;

// -999999 - 999999
matchUnsigned = /\d+/;

//       0 - inf
matchSigned = /[+-]?\d+/;

//    -inf - inf
matchOffset = /Z|[+-]\d\d:?\d\d/gi;

// +00:00 -00:00 +0000 -0000 or Z
matchShortOffset = /Z|[+-]\d\d(?::?\d\d)?/gi;

// +00 -00 +00:00 -00:00 +0000 -0000 or Z
matchTimestamp = /[+-]?\d+(\.\d{1,3})?/;

// 123456789 123456789.123
// any word (or two) characters or numbers including two/three word month in arabic.
// includes scottish gaelic two word and hyphenated months
matchWord = /[0-9]{0,256}['a-z\u00A0-\u05FF\u0700-\uD7FF\uF900-\uFDCF\uFDF0-\uFF07\uFF10-\uFFEF]{1,256}|[\u0600-\u06FF/]{1,256}(\s*?[\u0600-\u06FF]{1,256}){1,2}/i;

match1to2NoLeadingZero = /^[1-9]\d?/;

//         1-99
match1to2HasZero = /^([1-9]\d|\d)/;

//           0-99

regexes = {};

exports.addRegexToken = addRegexToken;
exports.getParseRegexForToken = getParseRegexForToken;
exports.regexEscape = regexEscape;
exports.match1 = match1;
exports.match2 = match2;
exports.match3 = match3;
exports.match4 = match4;
exports.match6 = match6;
exports.match1to2 = match1to2;
exports.match3to4 = match3to4;
exports.match5to6 = match5to6;
exports.match1to3 = match1to3;
exports.match1to4 = match1to4;
exports.match1to6 = match1to6;
exports.matchUnsigned = matchUnsigned;
exports.matchSigned = matchSigned;
exports.matchOffset = matchOffset;
exports.matchShortOffset = matchShortOffset;
exports.matchTimestamp = matchTimestamp;
exports.matchWord = matchWord;
exports.match1to2NoLeadingZero = match1to2NoLeadingZero;
exports.match1to2HasZero = match1to2HasZero;
