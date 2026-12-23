'use strict';

var formattingTokens;
var localFormattingTokens;
var formatFunctions;
var formatTokenFunctions;

var zeroFill = require('../utils/zero-fill.js');

var isFunction = require('../utils/is-function.js');

var hasOwnProp = require('../utils/has-own-prop.js');

var ensureFormatUnits;

// token:    'M'
// padded:   ['MM', 2]
// ordinal:  'Mo'
// callback: function () { this.month() + 1 }
/**
 * addFormatToken.
 * @param {*} token - token value
 * @param {*} padded - padded value
 * @param {*} ordinal - ordinal value
 * @param {*} callback - callback value
 */
function addFormatToken(token, padded, ordinal, callback) {
    var func = callback;
    if (typeof callback === 'string') {
        func = function () {
            return this[callback]();
        };
    }
    if (token) {
        formatTokenFunctions[token] = func;
    }
    if (padded) {
        formatTokenFunctions[padded[0]] = function () {
            return zeroFill(func.apply(this, arguments), padded[1], padded[2]);
        };
    }
    if (ordinal) {
        formatTokenFunctions[ordinal] = function () {
            return this.localeData().ordinal(
                func.apply(this, arguments),
                token
            );
        };
    }
}

/**
 * removeFormattingTokens.
 * @param {*} input - input value
 * @returns {*} result
 */
function removeFormattingTokens(input) {
    if (input.match(/\[[\s\S]/)) {
        return input.replace(/^\[|\]$/g, '');
    }
    return input.replace(/\\/g, '');
}

/**
 * makeFormatFunction.
 * @param {*} format - format value
 * @returns {*} result
 */
function makeFormatFunction(format) {
    var array = format.match(formattingTokens);
    var i;
    var length;

    for (i = 0, length = array.length; i < length; i++) {
        if (formatTokenFunctions[array[i]]) {
            array[i] = formatTokenFunctions[array[i]];
        } else {
            array[i] = removeFormattingTokens(array[i]);
        }
    }

    return function (mom) {
        var output = '';
        var index;
        for (index = 0; index < length; index++) {
            output += isFunction(array[index])
                ? array[index].call(mom, format)
                : array[index];
        }
        return output;
    };
}

// format date using native date object
/**
 * expandFormat.
 * @param {*} format - format value
 * @param {*} locale - locale value
 * @returns {*} result
 */
function expandFormat(format, locale) {
    var formatLocal = format;
    var i = 5;

    /**
     * replaceLongDateFormatTokens.
     * @param {*} input - input value
     * @returns {*} result
     */
    function replaceLongDateFormatTokens(input) {
        return locale.longDateFormat(input) || input;
    }

    localFormattingTokens.lastIndex = 0;
    while (i >= 0 && localFormattingTokens.test(formatLocal)) {
        formatLocal = formatLocal.replace(
            localFormattingTokens,
            replaceLongDateFormatTokens
        );
        localFormattingTokens.lastIndex = 0;
        i -= 1;
    }

    return formatLocal;
}

/**
 * formatMoment.
 * @param {*} m - m value
 * @param {*} format - format value
 * @returns {*} result
 */
function formatMoment(m, format) {
    var formatLocal = format;
    if (!m.isValid()) {
        return m.localeData().invalidDate();
    }

    formatLocal = expandFormat(formatLocal, m.localeData());
    ensureFormatUnits(formatLocal);
    var cacheKey = '$' + formatLocal;
    if (!hasOwnProp(formatFunctions, cacheKey)) {
        formatFunctions[cacheKey] = makeFormatFunction(formatLocal);
    }

    return formatFunctions[cacheKey](m);
}

exports.addFormatToken = addFormatToken;
exports.formatMoment = formatMoment;
exports.expandFormat = expandFormat;
exports.formattingTokens = formattingTokens;
exports.formatTokenFunctions = formatTokenFunctions;

ensureFormatUnits = require('../optional.js').ensureFormatUnits;

formattingTokens = /(\[[^[]*\])|(\\e)|(\\)?(eHHmm|[Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|.)/g;

localFormattingTokens = /(\[[^[]*\])|(\\)?(LTS|LT|LL?L?L?|l{1,4})/g;

formatFunctions = {};

formatTokenFunctions = {};

exports.addFormatToken = addFormatToken;
exports.formatMoment = formatMoment;
exports.expandFormat = expandFormat;
exports.formattingTokens = formattingTokens;
exports.formatTokenFunctions = formatTokenFunctions;
