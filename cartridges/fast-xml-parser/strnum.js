/**
 * @license MIT
 * strnum 1.1.2 (https://github.com/NaturalIntelligence/strnum)
 * Copyright (c) Amit Gupta
 *
 * Vendored for fast-xml-parser 3.21.1. The default parameter on toNumber
 * is rewritten so the file parses on Rhino 1.7.14.
 */

'use strict';

var hexRegex = /^[-+]?0x[a-fA-F0-9]+$/;
var numRegex = /^([-+])?(0*)([0-9]*(\.[0-9]*)?)$/;
var eNotationRegex = /^([-+])?(0*)([0-9]*(\.[0-9]*)?[eE][-+]?[0-9]+)$/;

var consider = {
    hex: true,
    leadingZeros: true,
    decimalPoint: '\\.',
    eNotation: true
};

/**
 * Drop trailing zeros from the numeric body of a float.
 * @param {string} numStr - Digits after the leading zeros have been split off.
 * @returns {string} The same text, with a float's trailing zeros removed.
 */
function trimZeros(numStr) {
    var trimmed = numStr;
    if (trimmed && trimmed.indexOf('.') !== -1) {
        trimmed = trimmed.replace(/0+$/, '');
        if (trimmed === '.') {
            trimmed = '0';
        } else if (trimmed[0] === '.') {
            trimmed = '0' + trimmed;
        } else if (trimmed[trimmed.length - 1] === '.') {
            trimmed = trimmed.substring(0, trimmed.length - 1);
        }
        return trimmed;
    }
    return trimmed;
}

/**
 * Parse an integer in the given base.
 * @param {string} numStr - The numeric text.
 * @param {number} base - The radix.
 * @returns {number} The parsed integer.
 */
function parseIntWithBase(numStr, base) {
    if (parseInt) {
        return parseInt(numStr, base);
    }
    if (Number.parseInt) {
        return Number.parseInt(numStr, base);
    }
    if (typeof window !== 'undefined' && window.parseInt) {
        return window.parseInt(numStr, base);
    }
    throw new Error('parseInt, Number.parseInt, window.parseInt are not supported');
}

/**
 * Parse a string as a number when the options say it is numeric.
 * @param {*} str - The candidate value.
 * @param {Object} [options] - hex, leadingZeros, eNotation, skipLike, decimalPoint.
 * @returns {*} A number, or the original value when it should stay a string.
 */
function toNumber(str, options) {
    var settings;
    var trimmedStr;
    var notation;
    var match;
    var sign;
    var leadingZeros;
    var numTrimmedByZeros;
    var num;
    var numStr;
    if (options === undefined) {
        options = {};
    }
    settings = Object.assign({}, consider, options);
    if (!str || typeof str !== 'string') {
        return str;
    }
    trimmedStr = str.trim();
    if (settings.skipLike !== undefined && settings.skipLike.test(trimmedStr)) {
        return str;
    }
    if (str === '0') {
        return 0;
    }
    if (settings.hex && hexRegex.test(trimmedStr)) {
        return parseIntWithBase(trimmedStr, 16);
    }
    if (trimmedStr.search(/[eE]/) !== -1) {
        notation = trimmedStr.match(eNotationRegex);
        if (!notation) {
            return str;
        }
        if (settings.leadingZeros) {
            trimmedStr = (notation[1] || '') + notation[3];
        } else if (!(notation[2] === '0' && notation[3][0] === '.')) {
            return str;
        }
        if (settings.eNotation) {
            return Number(trimmedStr);
        }
        return str;
    }
    match = numRegex.exec(trimmedStr);
    if (!match) {
        return str;
    }
    sign = match[1];
    leadingZeros = match[2];
    numTrimmedByZeros = trimZeros(match[3]);
    if (!settings.leadingZeros && leadingZeros.length > 0 && sign && trimmedStr[2] !== '.') {
        return str;
    }
    if (!settings.leadingZeros && leadingZeros.length > 0 && !sign && trimmedStr[1] !== '.') {
        return str;
    }
    if (settings.leadingZeros && leadingZeros === str) {
        return 0;
    }
    num = Number(trimmedStr);
    numStr = String(num);
    if (numStr.search(/[eE]/) !== -1) {
        if (settings.eNotation) {
            return num;
        }
        return str;
    }
    if (trimmedStr.indexOf('.') !== -1) {
        if (numStr === '0' && numTrimmedByZeros === '') {
            return num;
        }
        if (numStr === numTrimmedByZeros) {
            return num;
        }
        if (sign && numStr === '-' + numTrimmedByZeros) {
            return num;
        }
        return str;
    }
    if (leadingZeros) {
        if (numTrimmedByZeros === numStr || (sign + numTrimmedByZeros) === numStr) {
            return num;
        }
        return str;
    }
    if (trimmedStr === numStr || trimmedStr === (sign + numStr)) {
        return num;
    }
    return str;
}

module.exports = toNumber;
