'use strict';

var assertString = require('./lib/util/assertString');
/**
 * matches.
 *
 * @param {*} str - str value
 * @param {*} pattern - pattern value
 * @param {*} modifiers - modifiers value
 * @returns {*} Result of matches
 */
function matches(str, pattern, modifiers) {
    var patternValue = pattern;
    assertString(str);
    if (Object.prototype.toString.call(patternValue) !== '[object RegExp]') {
        patternValue = new RegExp(patternValue, modifiers);
    }
    return !!str.match(patternValue);
}
module.exports = matches;
