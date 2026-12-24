'use strict';

/**
 * EAN-13 and EAN-8 encoders with check digit.
 */

var L = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
var G = ['0100111', '0110011', '0011011', '0100001', '0011101', '0111001', '0000101', '0010001', '0001001', '0010111'];
var R = ['1110010', '1100110', '1101100', '1000010', '1011100', '1001110', '1010000', '1000100', '1001000', '1110100'];
var PARITY = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];

/**
 * @param {string} digits - digits without the check digit, or with it
 * @param {number} bodyLength - 7 or 12
 * @returns {string} digits including a valid check digit
 */
function withCheckDigit(digits, bodyLength) {
    var raw = String(digits).replace(/[^0-9]/g, '');
    var body;
    var sum = 0;
    var i;
    var check;
    var weight;
    if (raw.length === bodyLength) {
        body = raw;
    } else if (raw.length === bodyLength + 1) {
        body = raw.substring(0, bodyLength);
    } else {
        throw new Error('EAN needs ' + bodyLength + ' or ' + (bodyLength + 1) + ' digits');
    }
    for (i = 0; i < body.length; i += 1) {
        weight = ((body.length - i) % 2 === 0) ? 1 : 3;
        if (bodyLength === 7) {
            weight = (i % 2 === 0) ? 3 : 1;
        }
        sum += parseInt(body.charAt(i), 10) * weight;
    }
    check = (10 - (sum % 10)) % 10;
    if (raw.length === bodyLength + 1 && parseInt(raw.charAt(bodyLength), 10) !== check) {
        throw new Error('EAN check digit does not match');
    }
    return body + String(check);
}

/**
 * @param {string} bits - module bits
 * @param {string} pattern - 0/1 pattern
 * @returns {string} bits plus pattern
 */
function append(bits, pattern) {
    return bits + pattern;
}

/**
 * Encode EAN-13.
 * @param {string} digits - 12 or 13 digits
 * @returns {Object} bits and text
 */
function encode13(digits) {
    var text = withCheckDigit(digits, 12);
    var parity = PARITY[parseInt(text.charAt(0), 10)];
    var bits = '101';
    var i;
    var digit;
    for (i = 0; i < 6; i += 1) {
        digit = parseInt(text.charAt(i + 1), 10);
        bits = append(bits, parity.charAt(i) === 'L' ? L[digit] : G[digit]);
    }
    bits = append(bits, '01010');
    for (i = 7; i < 13; i += 1) {
        digit = parseInt(text.charAt(i), 10);
        bits = append(bits, R[digit]);
    }
    bits = append(bits, '101');
    return {
        bits: bits,
        text: text,
        type: 'EAN13'
    };
}

/**
 * Encode EAN-8.
 * @param {string} digits - 7 or 8 digits
 * @returns {Object} bits and text
 */
function encode8(digits) {
    var text = withCheckDigit(digits, 7);
    var bits = '101';
    var i;
    var digit;
    for (i = 0; i < 4; i += 1) {
        digit = parseInt(text.charAt(i), 10);
        bits = append(bits, L[digit]);
    }
    bits = append(bits, '01010');
    for (i = 4; i < 8; i += 1) {
        digit = parseInt(text.charAt(i), 10);
        bits = append(bits, R[digit]);
    }
    bits = append(bits, '101');
    return {
        bits: bits,
        text: text,
        type: 'EAN8'
    };
}

/**
 * @param {string} type - EAN13, EAN-13, EAN8, or EAN-8
 * @param {string} digits - payload
 * @returns {Object} bits and text
 */
function encode(type, digits) {
    var kind = String(type).toUpperCase().replace('-', '');
    if (kind === 'EAN13') {
        return encode13(digits);
    }
    if (kind === 'EAN8') {
        return encode8(digits);
    }
    throw new Error('Unknown EAN type ' + type);
}

module.exports = {
    encode: encode,
    encode13: encode13,
    encode8: encode8,
    withCheckDigit: withCheckDigit
};
