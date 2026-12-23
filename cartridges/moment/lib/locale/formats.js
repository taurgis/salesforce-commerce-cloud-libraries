'use strict';

var defaultLongDateFormat;

var formattingTokens;

/**
 * longDateFormat.
 * @param {*} key - key value
 * @returns {*} result
 */
function longDateFormat(key) {
    var format = this.uLongDateFormat[key];
    var formatUpper = this.uLongDateFormat[key.toUpperCase()];
    var formatCache = this.uLongDateFormatCache;

    if (format || !formatUpper) {
        return format;
    }

    if (
        formatCache
        && formatCache[key]
        && formatCache[key].formatUpper === formatUpper
    ) {
        return formatCache[key].format;
    }

    format = formatUpper
        .match(formattingTokens)
        .map(function (tok) {
            if (
                tok === 'MMMM'
                || tok === 'MM'
                || tok === 'DD'
                || tok === 'dddd'
            ) {
                return tok.slice(1);
            }
            return tok;
        })
        .join('');

    if (!formatCache) {
        formatCache = this.uLongDateFormatCache = {};
    }
    formatCache[key] = {
        formatUpper: formatUpper,
        format: format
    };
    return format;
}

exports.longDateFormat = longDateFormat;
exports.defaultLongDateFormat = defaultLongDateFormat;

formattingTokens = require('../format/format.js').formattingTokens;

defaultLongDateFormat = {
    LTS: 'h:mm:ss A',
    LT: 'h:mm A',
    L: 'MM/DD/YYYY',
    LL: 'MMMM D, YYYY',
    LLL: 'MMMM D, YYYY h:mm A',
    LLLL: 'dddd, MMMM D, YYYY h:mm A'
};

exports.longDateFormat = longDateFormat;
exports.defaultLongDateFormat = defaultLongDateFormat;
