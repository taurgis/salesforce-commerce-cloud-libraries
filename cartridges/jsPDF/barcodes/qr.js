'use strict';

/**
 * QR matrix encoder. Byte mode, UTF-8, versions 1-40.
 * Algorithm and tables follow qrcode-generator 1.4.4 by Kazuhiko Arase (MIT).
 * See LICENSE. The word QR Code is a registered trademark of DENSO WAVE.
 */

var RS_BLOCK_TABLE = require('./qrTables').RS_BLOCK_TABLE;

var ECC = {
    L: 1,
    M: 0,
    Q: 3,
    H: 2
};

var PATTERN_POSITION_TABLE = [
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50],
    [6, 30, 54],
    [6, 32, 58],
    [6, 34, 62],
    [6, 26, 46, 66],
    [6, 26, 48, 70],
    [6, 26, 50, 74],
    [6, 30, 54, 78],
    [6, 30, 56, 82],
    [6, 30, 58, 86],
    [6, 34, 62, 90],
    [6, 28, 50, 72, 94],
    [6, 26, 50, 74, 98],
    [6, 30, 54, 78, 102],
    [6, 28, 54, 80, 106],
    [6, 32, 58, 84, 110],
    [6, 30, 58, 86, 114],
    [6, 34, 62, 90, 118],
    [6, 26, 50, 74, 98, 122],
    [6, 30, 54, 78, 102, 126],
    [6, 26, 52, 78, 104, 130],
    [6, 30, 56, 82, 108, 134],
    [6, 34, 60, 86, 112, 138],
    [6, 30, 58, 86, 114, 142],
    [6, 34, 62, 90, 118, 146],
    [6, 30, 54, 78, 102, 126, 150],
    [6, 24, 50, 76, 102, 128, 154],
    [6, 28, 54, 80, 106, 132, 158],
    [6, 32, 58, 84, 110, 136, 162],
    [6, 26, 54, 82, 110, 138, 166],
    [6, 30, 58, 86, 114, 142, 170]
];

var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | 1;
var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | 1;
var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

var EXP_TABLE = [];
var LOG_TABLE = [];

/**
 * Fill GF(256) exponent and log tables.
 * @returns {void}
 */
function initMath() {
    var i;
    if (EXP_TABLE.length) {
        return;
    }
    for (i = 0; i < 8; i += 1) {
        EXP_TABLE[i] = 1 << i;
    }
    for (i = 8; i < 256; i += 1) {
        EXP_TABLE[i] = EXP_TABLE[i - 4] ^ EXP_TABLE[i - 5] ^ EXP_TABLE[i - 6] ^ EXP_TABLE[i - 8];
    }
    for (i = 0; i < 255; i += 1) {
        LOG_TABLE[EXP_TABLE[i]] = i;
    }
}

/**
 * @param {number} n - field element
 * @returns {number} discrete log
 */
function glog(n) {
    if (n < 1) {
        throw new Error('glog(' + n + ')');
    }
    return LOG_TABLE[n];
}

/**
 * @param {number} n - exponent
 * @returns {number} field element
 */
function gexp(n) {
    var value = n;
    while (value < 0) {
        value += 255;
    }
    while (value >= 256) {
        value -= 255;
    }
    return EXP_TABLE[value];
}

/**
 * Encode a string as UTF-8 bytes.
 * @param {string} text - input
 * @returns {Array<number>} bytes
 */
function utf8Bytes(text) {
    var bytes = [];
    var i = 0;
    var code;
    while (i < text.length) {
        code = text.charCodeAt(i);
        if (code < 0x80) {
            bytes.push(code);
        } else if (code < 0x800) {
            bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
        } else if (code < 0xd800 || code >= 0xe000) {
            bytes.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
        } else {
            i += 1;
            code = 0x10000 + (((code & 0x3ff) << 10) | (text.charCodeAt(i) & 0x3ff));
            bytes.push(
                0xf0 | (code >> 18),
                0x80 | ((code >> 12) & 0x3f),
                0x80 | ((code >> 6) & 0x3f),
                0x80 | (code & 0x3f)
            );
        }
        i += 1;
    }
    return bytes;
}

/**
 * @returns {Object} bit buffer
 */
function bitBuffer() {
    var buffer = [];
    var length = 0;
    return {
        getBuffer: function () {
            return buffer;
        },
        getLengthInBits: function () {
            return length;
        },
        putBit: function (bit) {
            var index = Math.floor(length / 8);
            if (buffer.length <= index) {
                buffer.push(0);
            }
            if (bit) {
                buffer[index] |= (0x80 >>> (length % 8));
            }
            length += 1;
        },
        put: function (num, bitLength) {
            var i;
            for (i = 0; i < bitLength; i += 1) {
                this.putBit(((num >>> (bitLength - i - 1)) & 1) === 1);
            }
        }
    };
}

/**
 * @param {Array<number>} num - coefficients
 * @param {number} shift - trailing zeros
 * @returns {Object} polynomial
 */
function polynomial(num, shift) {
    var offset = 0;
    var coeffs;
    var i;
    while (offset < num.length && num[offset] === 0) {
        offset += 1;
    }
    coeffs = [];
    for (i = 0; i < num.length - offset; i += 1) {
        coeffs[i] = num[i + offset];
    }
    for (i = 0; i < shift; i += 1) {
        coeffs.push(0);
    }
    return {
        getAt: function (index) {
            return coeffs[index];
        },
        getLength: function () {
            return coeffs.length;
        },
        multiply: function (other) {
            var next = [];
            var a;
            var b;
            var iMul;
            for (iMul = 0; iMul < coeffs.length + other.getLength() - 1; iMul += 1) {
                next[iMul] = 0;
            }
            for (a = 0; a < coeffs.length; a += 1) {
                for (b = 0; b < other.getLength(); b += 1) {
                    next[a + b] ^= gexp(glog(coeffs[a]) + glog(other.getAt(b)));
                }
            }
            return polynomial(next, 0);
        },
        mod: function (other) {
            var ratio;
            var next;
            var iMod;
            if (coeffs.length - other.getLength() < 0) {
                return polynomial(coeffs, 0);
            }
            ratio = glog(coeffs[0]) - glog(other.getAt(0));
            next = coeffs.slice();
            for (iMod = 0; iMod < other.getLength(); iMod += 1) {
                next[iMod] ^= gexp(glog(other.getAt(iMod)) + ratio);
            }
            return polynomial(next, 0).mod(other);
        }
    };
}

/**
 * @param {number} length - error correction codeword count
 * @returns {Object} generator polynomial
 */
function errorCorrectPolynomial(length) {
    var poly = polynomial([1], 0);
    var i;
    for (i = 0; i < length; i += 1) {
        poly = poly.multiply(polynomial([1, gexp(i)], 0));
    }
    return poly;
}

/**
 * @param {number} data - bit count
 * @returns {number} BCH digit count
 */
function bchDigit(data) {
    var digit = 0;
    var value = data;
    while (value !== 0) {
        digit += 1;
        value >>>= 1;
    }
    return digit;
}

/**
 * @param {number} data - format bits
 * @returns {number} BCH type info
 */
function bchTypeInfo(data) {
    var d = data << 10;
    while (bchDigit(d) - bchDigit(G15) >= 0) {
        d ^= (G15 << (bchDigit(d) - bchDigit(G15)));
    }
    return ((data << 10) | d) ^ G15_MASK;
}

/**
 * @param {number} data - version
 * @returns {number} BCH type number
 */
function bchTypeNumber(data) {
    var d = data << 12;
    while (bchDigit(d) - bchDigit(G18) >= 0) {
        d ^= (G18 << (bchDigit(d) - bchDigit(G18)));
    }
    return (data << 12) | d;
}

/**
 * @param {number} version - 1-40
 * @returns {number} byte-mode length field width
 */
function byteLengthBits(version) {
    if (version < 10) {
        return 8;
    }
    return 16;
}

/**
 * Map L/M/Q/H onto the RS table order.
 * @param {number} ecc - ECC constant
 * @returns {number} table offset
 */
function eccIndex(ecc) {
    if (ecc === ECC.L) {
        return 0;
    }
    if (ecc === ECC.M) {
        return 1;
    }
    if (ecc === ECC.Q) {
        return 2;
    }
    return 3;
}

/**
 * @param {number} version - 1-40
 * @param {number} ecc - ECC constant
 * @returns {Array<Object>} RS blocks
 */
function rsBlocks(version, ecc) {
    var row = RS_BLOCK_TABLE[((version - 1) * 4) + eccIndex(ecc)];
    var list = [];
    var groups;
    var i;
    var j;
    if (!row) {
        throw new Error('bad rs block');
    }
    groups = row.length / 3;
    for (i = 0; i < groups; i += 1) {
        for (j = 0; j < row[i * 3]; j += 1) {
            list.push({
                totalCount: row[(i * 3) + 1],
                dataCount: row[(i * 3) + 2]
            });
        }
    }
    return list;
}

/**
 * @param {number} mask - 0-7
 * @returns {Function} mask predicate
 */
function maskFn(mask) {
    if (mask === 0) {
        return function (i, j) { return (i + j) % 2 === 0; };
    }
    if (mask === 1) {
        return function (i, j) { return i % 2 === 0 && j >= 0; };
    }
    if (mask === 2) {
        return function (i, j) { return j % 3 === 0 && i >= 0; };
    }
    if (mask === 3) {
        return function (i, j) { return (i + j) % 3 === 0; };
    }
    if (mask === 4) {
        return function (i, j) { return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0; };
    }
    if (mask === 5) {
        return function (i, j) { return ((i * j) % 2) + ((i * j) % 3) === 0; };
    }
    if (mask === 6) {
        return function (i, j) { return (((i * j) % 2) + ((i * j) % 3)) % 2 === 0; };
    }
    if (mask === 7) {
        return function (i, j) { return (((i * j) % 3) + ((i + j) % 2)) % 2 === 0; };
    }
    throw new Error('bad mask');
}

/**
 * @param {Object} buffer - bit buffer
 * @param {Array<Object>} blocks - RS blocks
 * @returns {Array<number>} interleaved codewords
 */
function createBytes(buffer, blocks) {
    var offset = 0;
    var maxDc = 0;
    var maxEc = 0;
    var dcdata = [];
    var ecdata = [];
    var r;
    var i;
    var dcCount;
    var ecCount;
    var rsPoly;
    var rawPoly;
    var modPoly;
    var modIndex;
    var data;
    var index = 0;
    for (r = 0; r < blocks.length; r += 1) {
        dcCount = blocks[r].dataCount;
        ecCount = blocks[r].totalCount - dcCount;
        maxDc = Math.max(maxDc, dcCount);
        maxEc = Math.max(maxEc, ecCount);
        dcdata[r] = [];
        for (i = 0; i < dcCount; i += 1) {
            dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;
        rsPoly = errorCorrectPolynomial(ecCount);
        rawPoly = polynomial(dcdata[r], rsPoly.getLength() - 1);
        modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = [];
        for (i = 0; i < rsPoly.getLength() - 1; i += 1) {
            modIndex = i + modPoly.getLength() - (rsPoly.getLength() - 1);
            ecdata[r][i] = modIndex >= 0 ? modPoly.getAt(modIndex) : 0;
        }
    }
    data = [];
    for (i = 0; i < maxDc; i += 1) {
        for (r = 0; r < blocks.length; r += 1) {
            if (i < dcdata[r].length) {
                data[index] = dcdata[r][i];
                index += 1;
            }
        }
    }
    for (i = 0; i < maxEc; i += 1) {
        for (r = 0; r < blocks.length; r += 1) {
            if (i < ecdata[r].length) {
                data[index] = ecdata[r][i];
                index += 1;
            }
        }
    }
    return data;
}

/**
 * Build the padded data codewords for one version.
 * @param {number} version - 1-40
 * @param {number} ecc - ECC constant
 * @param {Array<number>} bytes - UTF-8 payload
 * @returns {Array<number>|null} codewords, or null if the payload does not fit
 */
function createData(version, ecc, bytes) {
    var blocks = rsBlocks(version, ecc);
    var buffer = bitBuffer();
    var total = 0;
    var i;
    buffer.put(4, 4);
    buffer.put(bytes.length, byteLengthBits(version));
    for (i = 0; i < bytes.length; i += 1) {
        buffer.put(bytes[i], 8);
    }
    for (i = 0; i < blocks.length; i += 1) {
        total += blocks[i].dataCount;
    }
    if (buffer.getLengthInBits() > total * 8) {
        return null;
    }
    if (buffer.getLengthInBits() + 4 <= total * 8) {
        buffer.put(0, 4);
    }
    while (buffer.getLengthInBits() % 8 !== 0) {
        buffer.putBit(false);
    }
    while (buffer.getLengthInBits() < total * 8) {
        buffer.put(0xEC, 8);
        if (buffer.getLengthInBits() >= total * 8) {
            break;
        }
        buffer.put(0x11, 8);
    }
    return createBytes(buffer, blocks);
}

/**
 * @param {number} count - module count
 * @returns {Array<Array<*>>} empty matrix
 */
function emptyModules(count) {
    var modules = [];
    var row;
    var col;
    for (row = 0; row < count; row += 1) {
        modules[row] = [];
        for (col = 0; col < count; col += 1) {
            modules[row][col] = null;
        }
    }
    return modules;
}

/**
 * @param {Array<Array<*>>} modules - matrix
 * @param {number} row - origin row
 * @param {number} col - origin column
 * @returns {void}
 */
function setupProbe(modules, row, col) {
    var grid = modules;
    var count = grid.length;
    var r;
    var c;
    var dark;
    for (r = -1; r <= 7; r += 1) {
        if (!(row + r <= -1 || count <= row + r)) {
            for (c = -1; c <= 7; c += 1) {
                if (!(col + c <= -1 || count <= col + c)) {
                    dark = (r >= 0 && r <= 6 && (c === 0 || c === 6))
                        || (c >= 0 && c <= 6 && (r === 0 || r === 6))
                        || (r >= 2 && r <= 4 && c >= 2 && c <= 4);
                    grid[row + r][col + c] = dark;
                }
            }
        }
    }
}

/**
 * @param {Array<Array<*>>} modules - matrix
 * @param {number} version - 1-40
 * @returns {void}
 */
function setupAdjust(modules, version) {
    var grid = modules;
    var pos = PATTERN_POSITION_TABLE[version - 1];
    var i;
    var j;
    var row;
    var col;
    var r;
    var c;
    for (i = 0; i < pos.length; i += 1) {
        for (j = 0; j < pos.length; j += 1) {
            row = pos[i];
            col = pos[j];
            if (grid[row][col] === null) {
                for (r = -2; r <= 2; r += 1) {
                    for (c = -2; c <= 2; c += 1) {
                        grid[row + r][col + c] = (r === -2 || r === 2 || c === -2 || c === 2 || (r === 0 && c === 0));
                    }
                }
            }
        }
    }
}

/**
 * @param {Array<Array<*>>} modules - matrix
 * @returns {void}
 */
function setupTiming(modules) {
    var grid = modules;
    var count = grid.length;
    var i;
    for (i = 8; i < count - 8; i += 1) {
        if (grid[i][6] === null) {
            grid[i][6] = (i % 2 === 0);
        }
        if (grid[6][i] === null) {
            grid[6][i] = (i % 2 === 0);
        }
    }
}

/**
 * @param {Array<Array<*>>} modules - matrix
 * @param {number} ecc - ECC constant
 * @param {number} mask - mask pattern
 * @param {boolean} test - reserve format bits without writing them
 * @returns {void}
 */
function setupTypeInfo(modules, ecc, mask, test) {
    var grid = modules;
    var count = grid.length;
    var bits = bchTypeInfo((ecc << 3) | mask);
    var i;
    var mod;
    for (i = 0; i < 15; i += 1) {
        mod = (!test && ((bits >> i) & 1) === 1);
        if (i < 6) {
            grid[i][8] = mod;
        } else if (i < 8) {
            grid[i + 1][8] = mod;
        } else {
            grid[count - 15 + i][8] = mod;
        }
    }
    for (i = 0; i < 15; i += 1) {
        mod = (!test && ((bits >> i) & 1) === 1);
        if (i < 8) {
            grid[8][count - i - 1] = mod;
        } else if (i < 9) {
            grid[8][15 - i] = mod;
        } else {
            grid[8][15 - i - 1] = mod;
        }
    }
    grid[count - 8][8] = !test;
}

/**
 * @param {Array<Array<*>>} modules - matrix
 * @param {number} version - 1-40
 * @param {boolean} test - reserve version bits without writing them
 * @returns {void}
 */
function setupTypeNumber(modules, version, test) {
    var grid = modules;
    var count = grid.length;
    var bits = bchTypeNumber(version);
    var i;
    var mod;
    for (i = 0; i < 18; i += 1) {
        mod = (!test && ((bits >> i) & 1) === 1);
        grid[Math.floor(i / 3)][(i % 3) + count - 11] = mod;
        grid[(i % 3) + count - 11][Math.floor(i / 3)] = mod;
    }
}

/**
 * @param {Array<Array<*>>} modules - matrix
 * @param {Array<number>} data - codewords
 * @param {number} mask - mask pattern
 * @returns {void}
 */
function mapData(modules, data, mask) {
    var grid = modules;
    var count = grid.length;
    var inc = -1;
    var row = count - 1;
    var bitIndex = 7;
    var byteIndex = 0;
    var maskFunc = maskFn(mask);
    var col;
    var c;
    var dark;
    var placing = true;
    for (col = count - 1; col > 0; col -= 2) {
        if (col === 6) {
            col -= 1;
        }
        placing = true;
        while (placing) {
            for (c = 0; c < 2; c += 1) {
                if (grid[row][col - c] === null) {
                    dark = false;
                    if (byteIndex < data.length) {
                        dark = (((data[byteIndex] >>> bitIndex) & 1) === 1);
                    }
                    if (maskFunc(row, col - c)) {
                        dark = !dark;
                    }
                    grid[row][col - c] = dark;
                    bitIndex -= 1;
                    if (bitIndex === -1) {
                        byteIndex += 1;
                        bitIndex = 7;
                    }
                }
            }
            row += inc;
            if (row < 0 || count <= row) {
                row -= inc;
                inc = -inc;
                placing = false;
            }
        }
    }
}

/**
 * @param {Array<Array<boolean>>} modules - finished matrix
 * @returns {number} lost-point score
 */
function lostPoint(modules) {
    var count = modules.length;
    var lost = 0;
    var row;
    var col;
    var r;
    var c;
    var same;
    var dark;
    var block;
    var darkCount = 0;
    var ratio;
    for (row = 0; row < count; row += 1) {
        for (col = 0; col < count; col += 1) {
            same = 0;
            dark = modules[row][col];
            for (r = -1; r <= 1; r += 1) {
                if (!(row + r < 0 || count <= row + r)) {
                    for (c = -1; c <= 1; c += 1) {
                        if (!(col + c < 0 || count <= col + c) && !(r === 0 && c === 0)) {
                            if (dark === modules[row + r][col + c]) {
                                same += 1;
                            }
                        }
                    }
                }
            }
            if (same > 5) {
                lost += (3 + same - 5);
            }
        }
    }
    for (row = 0; row < count - 1; row += 1) {
        for (col = 0; col < count - 1; col += 1) {
            block = 0;
            if (modules[row][col]) {
                block += 1;
            }
            if (modules[row + 1][col]) {
                block += 1;
            }
            if (modules[row][col + 1]) {
                block += 1;
            }
            if (modules[row + 1][col + 1]) {
                block += 1;
            }
            if (block === 0 || block === 4) {
                lost += 3;
            }
        }
    }
    for (row = 0; row < count; row += 1) {
        for (col = 0; col < count - 6; col += 1) {
            if (modules[row][col]
                && !modules[row][col + 1]
                && modules[row][col + 2]
                && modules[row][col + 3]
                && modules[row][col + 4]
                && !modules[row][col + 5]
                && modules[row][col + 6]) {
                lost += 40;
            }
        }
    }
    for (col = 0; col < count; col += 1) {
        for (row = 0; row < count - 6; row += 1) {
            if (modules[row][col]
                && !modules[row + 1][col]
                && modules[row + 2][col]
                && modules[row + 3][col]
                && modules[row + 4][col]
                && !modules[row + 5][col]
                && modules[row + 6][col]) {
                lost += 40;
            }
        }
    }
    for (col = 0; col < count; col += 1) {
        for (row = 0; row < count; row += 1) {
            if (modules[row][col]) {
                darkCount += 1;
            }
        }
    }
    ratio = Math.abs(((100 * darkCount) / count / count) - 50) / 5;
    lost += ratio * 10;
    return lost;
}

/**
 * @param {number} version - 1-40
 * @param {number} ecc - ECC constant
 * @param {Array<number>} data - codewords
 * @param {number} mask - mask
 * @param {boolean} test - probe mask
 * @returns {Array<Array<boolean>>} matrix
 */
function makeMatrix(version, ecc, data, mask, test) {
    var count = (version * 4) + 17;
    var modules = emptyModules(count);
    setupProbe(modules, 0, 0);
    setupProbe(modules, count - 7, 0);
    setupProbe(modules, 0, count - 7);
    setupAdjust(modules, version);
    setupTiming(modules);
    setupTypeInfo(modules, ecc, mask, test);
    if (version >= 7) {
        setupTypeNumber(modules, version, test);
    }
    mapData(modules, data, mask);
    return modules;
}

/**
 * @param {string} level - L, M, Q, or H
 * @returns {number} ECC constant
 */
function eccValue(level) {
    var key = String(level || 'M').toUpperCase();
    if (typeof ECC[key] === 'undefined') {
        throw new Error('QR error correction must be L, M, Q, or H');
    }
    return ECC[key];
}

/**
 * Encode text as a QR module matrix.
 * @param {string} text - payload
 * @param {Object} options - ecc and optional version
 * @returns {Object} matrix, moduleCount, version, ecc
 */
function encode(text, options) {
    var opts = options || {};
    var ecc = eccValue(opts.ecc);
    var bytes = utf8Bytes(String(text));
    var version = opts.version ? Number(opts.version) : 0;
    var data;
    var best = 0;
    var bestScore = 0;
    var mask;
    var score;
    var modules;
    var row;
    var col;
    initMath();
    if (version < 1) {
        version = 1;
        data = createData(version, ecc, bytes);
        while (!data && version < 40) {
            version += 1;
            data = createData(version, ecc, bytes);
        }
    } else {
        data = createData(version, ecc, bytes);
    }
    if (!data) {
        throw new Error('QR payload does not fit');
    }
    for (mask = 0; mask < 8; mask += 1) {
        modules = makeMatrix(version, ecc, data, mask, true);
        score = lostPoint(modules);
        if (mask === 0 || bestScore > score) {
            bestScore = score;
            best = mask;
        }
    }
    modules = makeMatrix(version, ecc, data, best, false);
    for (row = 0; row < modules.length; row += 1) {
        for (col = 0; col < modules.length; col += 1) {
            modules[row][col] = !!modules[row][col];
        }
    }
    return {
        modules: modules,
        moduleCount: modules.length,
        version: version,
        ecc: String(opts.ecc || 'M').toUpperCase(),
        mask: best
    };
}

module.exports = {
    encode: encode,
    utf8Bytes: utf8Bytes
};
