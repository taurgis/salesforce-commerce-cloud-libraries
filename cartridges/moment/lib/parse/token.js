'use strict';

var tokens;

var hasOwnProp = require('../utils/has-own-prop.js');

var isNumber = require('../utils/is-number.js');

var toInt = require('../utils/to-int.js');

/**
 * addParseToken.
 * @param {*} token - token value
 * @param {*} callback - callback value
 */
function addParseToken(token, callback) {
    var tokenLocal = token;
    var i;
    var func = callback;
    var tokenLen;
    if (typeof tokenLocal === 'string') {
        tokenLocal = [tokenLocal];
    }
    if (isNumber(callback)) {
        func = function (input, array) {
            var arrayLocal = array;
            arrayLocal[callback] = toInt(input);
        };
    }
    tokenLen = tokenLocal.length;
    for (i = 0; i < tokenLen; i++) {
        tokens[tokenLocal[i]] = func;
    }
}

/**
 * addWeekParseToken.
 * @param {*} token - token value
 * @param {*} callback - callback value
 */
function addWeekParseToken(token, callback) {
    addParseToken(token, function (input, array, config, tokenName) {
        var configLocal = config;
        configLocal.uW = configLocal.uW || {};
        callback(input, configLocal.uW, configLocal, tokenName);
    });
}

/**
 * addTimeToArrayFromToken.
 * @param {*} token - token value
 * @param {*} input - input value
 * @param {*} config - config value
 */
function addTimeToArrayFromToken(token, input, config) {
    if (input != null && hasOwnProp(tokens, token)) {
        tokens[token](input, config.uA, config, token);
    }
}

tokens = {};

exports.addParseToken = addParseToken;
exports.addWeekParseToken = addWeekParseToken;
exports.addTimeToArrayFromToken = addTimeToArrayFromToken;
