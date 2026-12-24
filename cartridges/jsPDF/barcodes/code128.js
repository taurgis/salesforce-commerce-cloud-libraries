'use strict';

/**
 * Code 128 encoder with automatic A/B/C switching.
 * Patterns are the ISO/IEC 15417 module widths.
 */

var PATTERNS = [
    '212222', '222122', '222221', '121223', '121322', '131222', '122213', '122312', '132212', '221213',
    '221312', '231212', '112232', '122132', '122231', '113222', '123122', '123221', '223211', '221132',
    '221231', '213212', '223112', '312131', '311222', '321122', '321221', '312212', '322112', '322211',
    '212123', '212321', '232121', '111323', '131123', '131321', '112313', '132113', '132311', '211313',
    '231113', '231311', '112133', '112331', '132131', '113123', '113321', '133121', '313121', '211331',
    '231131', '213113', '213311', '213131', '311123', '311321', '331121', '312113', '312311', '332111',
    '314111', '221411', '431111', '111224', '111422', '121124', '121421', '141122', '141221', '112214',
    '112412', '122114', '122411', '142112', '142211', '241211', '221114', '413111', '241112', '134111',
    '111242', '121142', '121241', '114212', '124112', '124211', '411212', '421112', '421211', '212141',
    '214121', '412121', '111143', '111341', '131141', '114113', '114311', '411113', '411311', '113141',
    '114131', '311141', '411131', '211412', '211214', '211232', '2331112'
];

var START_A = 103;
var START_B = 104;
var START_C = 105;
var CODE_A = 101;
var CODE_B = 100;
var CODE_C = 99;
var STOP = 106;

/**
 * @param {string} text - payload
 * @param {number} index - character index
 * @returns {boolean} two digits at index
 */
function twoDigits(text, index) {
    var a;
    var b;
    if (index + 1 >= text.length) {
        return false;
    }
    a = text.charCodeAt(index);
    b = text.charCodeAt(index + 1);
    return a >= 48 && a <= 57 && b >= 48 && b <= 57;
}

/**
 * @param {string} text - payload
 * @param {number} index - start
 * @returns {number} run of digit pairs from index
 */
function digitRun(text, index) {
    var count = 0;
    var cursor = index;
    while (twoDigits(text, cursor)) {
        count += 2;
        cursor += 2;
    }
    return count;
}

/**
 * Repeat a module character.
 * @param {string} ch - 0 or 1
 * @param {number} count - width
 * @returns {string} repeated modules
 */
function repeatChar(ch, count) {
    var out = '';
    var i;
    for (i = 0; i < count; i += 1) {
        out += ch;
    }
    return out;
}

/**
 * @param {number} code - character code
 * @returns {boolean} Code A control or uppercase range
 */
function fitsA(code) {
    return code < 96;
}

/**
 * @param {number} code - character code
 * @returns {boolean} Code B printable range
 */
function fitsB(code) {
    return code >= 32 && code <= 127;
}

/**
 * Choose the start set for a payload.
 * @param {string} text - payload
 * @returns {string} A, B, or C
 */
function startSet(text) {
    var run = digitRun(text, 0);
    if (run >= 4 || (run === text.length && run >= 2)) {
        return 'C';
    }
    if (text.length && text.charCodeAt(0) < 32) {
        return 'A';
    }
    return 'B';
}

/**
 * Encode Code 128 into a module bit string of 1 (bar) and 0 (space).
 * @param {string} text - payload
 * @returns {Object} bits, codes, and checksum
 */
function encode(text) {
    var payload = String(text);
    var set = startSet(payload);
    var codes = [];
    var index = 0;
    var code;
    var checksum;
    var i;
    var bits = '';
    var pattern;
    var p;
    if (!payload.length) {
        throw new Error('Code 128 payload is empty');
    }
    if (set === 'C') {
        codes.push(START_C);
    } else if (set === 'A') {
        codes.push(START_A);
    } else {
        codes.push(START_B);
    }
    while (index < payload.length) {
        if (set !== 'C' && digitRun(payload, index) >= 4) {
            codes.push(CODE_C);
            set = 'C';
        } else if (set === 'C' && !twoDigits(payload, index)) {
            code = payload.charCodeAt(index);
            if (code < 32) {
                codes.push(CODE_A);
                set = 'A';
            } else {
                codes.push(CODE_B);
                set = 'B';
            }
        }
        if (set === 'C') {
            if (!twoDigits(payload, index)) {
                throw new Error('Code 128 set C needs digit pairs');
            }
            codes.push(parseInt(payload.substr(index, 2), 10));
            index += 2;
        } else {
            code = payload.charCodeAt(index);
            if (set === 'A') {
                if (!fitsA(code)) {
                    codes.push(CODE_B);
                    set = 'B';
                }
            } else if (!fitsB(code)) {
                if (fitsA(code)) {
                    codes.push(CODE_A);
                    set = 'A';
                } else {
                    throw new Error('Code 128 cannot encode character ' + code);
                }
            }
            if (set === 'A') {
                codes.push(code < 32 ? code + 64 : code - 32);
            } else {
                codes.push(code - 32);
            }
            index += 1;
        }
    }
    checksum = codes[0];
    for (i = 1; i < codes.length; i += 1) {
        checksum += codes[i] * i;
    }
    checksum %= 103;
    codes.push(checksum);
    codes.push(STOP);
    for (i = 0; i < codes.length; i += 1) {
        pattern = PATTERNS[codes[i]];
        for (p = 0; p < pattern.length; p += 1) {
            bits += repeatChar(p % 2 === 0 ? '1' : '0', parseInt(pattern.charAt(p), 10));
        }
    }
    return {
        bits: bits,
        codes: codes,
        checksum: checksum,
        text: payload
    };
}

module.exports = {
    encode: encode,
    PATTERNS: PATTERNS
};
