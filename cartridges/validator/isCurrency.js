'use strict';

var merge = require('./lib/util/merge');
var assertString = require('./lib/util/assertString');
/**
 * currencyRegex.
 *
 * @param {*} options - options value
 * @returns {*} Result of currencyRegex
 */
function currencyRegex(options) {
    var decimalDigits = ('\\d{' + (options.digits_after_decimal[0]) + ('}'));
    options.digits_after_decimal.forEach(function (digit, index) {
        if (index !== 0) decimalDigits = (('' + (decimalDigits) + ('|\\d{')) + (digit) + ('}'));
    });
    var symbol = (('(' + (options.symbol.replace(/\W/, function (m) { return ('\\' + (m)); })) + (')')) + (options.require_symbol ? '' : '?'));
    var negative = '-?';
    var wholeDollarAmountWithoutSep = '[1-9]\\d*';
    var wholeDollarAmountWithSep = ('[1-9]\\d{0,2}(\\' + (options.thousands_separator) + ('\\d{3})*'));
    var validWholeDollarAmounts = ['0', wholeDollarAmountWithoutSep, wholeDollarAmountWithSep];
    var wholeDollarAmount = ('(' + (validWholeDollarAmounts.join('|')) + (')?'));
    var decimalAmount = ((('(\\' + (options.decimal_separator) + ('(')) + (decimalDigits) + ('))')) + (options.require_decimal ? '' : '?'));
    var pattern = wholeDollarAmount + (options.allow_decimal || options.require_decimal ? decimalAmount : '');

    // default is negative sign before symbol, but there are two other options (besides parens)
    if (options.allow_negatives && !options.parens_for_negatives) {
        if (options.negative_sign_after_digits) {
            pattern += negative;
        } else if (options.negative_sign_before_digits) {
            pattern = negative + pattern;
        }
    }

    // South African Rand, for example, uses R 123 (space) and R-123 (no space)
    if (options.allow_negative_sign_placeholder) {
        pattern = ('( (?!\\-))?' + (pattern));
    } else if (options.allow_space_after_symbol) {
        pattern = (' ?' + (pattern));
    } else if (options.allow_space_after_digits) {
        pattern += '( (?!$))?';
    }
    if (options.symbol_after_digits) {
        pattern += symbol;
    } else {
        pattern = symbol + pattern;
    }
    if (options.allow_negatives) {
        if (options.parens_for_negatives) {
            pattern = (('(\\(' + (pattern) + ('\\)|')) + (pattern) + (')'));
        } else if (!(options.negative_sign_before_digits || options.negative_sign_after_digits)) {
            pattern = negative + pattern;
        }
    }

    // ensure there's a dollar and/or decimal amount, and that
    // it doesn't start with a space or a negative sign followed by a space
    return new RegExp(('^(?!-? )(?=.*\\d)' + (pattern) + ('$')));
}
var defaultCurrencyOptions = {
    symbol: '$',
    require_symbol: false,
    allow_space_after_symbol: false,
    symbol_after_digits: false,
    allow_negatives: true,
    parens_for_negatives: false,
    negative_sign_before_digits: false,
    negative_sign_after_digits: false,
    allow_negative_sign_placeholder: false,
    thousands_separator: ',',
    decimal_separator: '.',
    allow_decimal: true,
    require_decimal: false,
    digits_after_decimal: [2],
    allow_space_after_digits: false
};
/**
 * isCurrency.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isCurrency
 */
function isCurrency(str, options) {
    var optionsValue = options;
    assertString(str);
    optionsValue = merge(optionsValue, defaultCurrencyOptions);
    return currencyRegex(optionsValue).test(str);
}
module.exports = isCurrency;
