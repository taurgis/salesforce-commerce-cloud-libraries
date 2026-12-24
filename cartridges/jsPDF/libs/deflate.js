'use strict';

/**
 * zlib deflate for PDF FlateDecode streams.
 * RFC 1950 wrapper around RFC 1951 LZ77 with fixed Huffman codes.
 * Loaded only when a document asks for compression.
 */

var WINDOW = 32768;
var HASH_SIZE = 32768;
var MIN_MATCH = 3;
var MAX_MATCH = 258;
var MAX_CHAIN = 64;
var NIL = -1;

var LENGTH_BASE = [
    3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31,
    35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258
];
var LENGTH_EXTRA = [
    0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2,
    3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0
];
var DIST_BASE = [
    1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193,
    257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577
];
var DIST_EXTRA = [
    0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6,
    7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13
];

/**
 * @returns {Object} bit writer
 */
function createWriter() {
    return {
        bytes: [],
        bitBuf: 0,
        bitCount: 0
    };
}

/**
 * Write bits least-significant bit first.
 * @param {Object} writer - bit writer
 * @param {number} value - bits
 * @param {number} count - bit count
 * @returns {void}
 */
function writeBits(writer, value, count) {
    var out = writer;
    var buf = out.bitBuf;
    var bits = out.bitCount;
    buf |= (value & ((1 << count) - 1)) << bits;
    bits += count;
    while (bits >= 8) {
        out.bytes.push(buf & 255);
        buf >>= 8;
        bits -= 8;
    }
    out.bitBuf = buf;
    out.bitCount = bits;
}

/**
 * Write a Huffman code most-significant bit first, packed LSB-first.
 * @param {Object} writer - bit writer
 * @param {number} code - Huffman code
 * @param {number} length - code length
 * @returns {void}
 */
function writeCode(writer, code, length) {
    var i;
    var reversed = 0;
    var value = code;
    for (i = 0; i < length; i += 1) {
        reversed = (reversed << 1) | (value & 1);
        value >>= 1;
    }
    writeBits(writer, reversed, length);
}

/**
 * Emit one fixed-Huffman literal or length symbol.
 * @param {Object} writer - bit writer
 * @param {number} symbol - 0-287
 * @returns {void}
 */
function writeFixedSymbol(writer, symbol) {
    if (symbol <= 143) {
        writeCode(writer, 0x30 + symbol, 8);
    } else if (symbol <= 255) {
        writeCode(writer, 0x190 + (symbol - 144), 9);
    } else if (symbol <= 279) {
        writeCode(writer, symbol - 256, 7);
    } else {
        writeCode(writer, 0xc0 + (symbol - 280), 8);
    }
}

/**
 * @param {number} length - match length 3-258
 * @returns {number} length code index
 */
function lengthIndex(length) {
    var i;
    for (i = 28; i >= 0; i -= 1) {
        if (length >= LENGTH_BASE[i]) {
            return i;
        }
    }
    return 0;
}

/**
 * @param {number} dist - match distance
 * @returns {number} distance code index
 */
function distIndex(dist) {
    var i;
    for (i = 29; i >= 0; i -= 1) {
        if (dist >= DIST_BASE[i]) {
            return i;
        }
    }
    return 0;
}

/**
 * @param {Array<number>} bytes - input
 * @param {number} index - start
 * @returns {number} hash
 */
function hashAt(bytes, index) {
    return ((bytes[index] << 10) ^ (bytes[index + 1] << 5) ^ bytes[index + 2]) & (HASH_SIZE - 1);
}

/**
 * Find the longest match at index.
 * @param {Array<number>} bytes - input
 * @param {number} index - current position
 * @param {Array<number>} head - hash heads
 * @param {Array<number>} prev - hash chains
 * @returns {Object} length and distance, or length 0
 */
function findMatch(bytes, index, head, prev) {
    var maxLen = bytes.length - index;
    var bestLen = 0;
    var bestDist = 0;
    var chain = 0;
    var match;
    var len;
    var limit;
    if (maxLen > MAX_MATCH) {
        maxLen = MAX_MATCH;
    }
    if (maxLen < MIN_MATCH) {
        return { length: 0, distance: 0 };
    }
    match = head[hashAt(bytes, index)];
    limit = index - WINDOW;
    if (limit < 0) {
        limit = 0;
    }
    while (match >= limit && match !== NIL && chain < MAX_CHAIN) {
        if (bytes[match + bestLen] === bytes[index + bestLen]
            && bytes[match] === bytes[index]
            && bytes[match + 1] === bytes[index + 1]
            && bytes[match + 2] === bytes[index + 2]) {
            len = 3;
            while (len < maxLen && bytes[match + len] === bytes[index + len]) {
                len += 1;
            }
            if (len > bestLen) {
                bestLen = len;
                bestDist = index - match;
                if (bestLen === maxLen) {
                    break;
                }
            }
        }
        match = prev[match & (WINDOW - 1)];
        chain += 1;
    }
    if (bestLen < MIN_MATCH) {
        return { length: 0, distance: 0 };
    }
    return { length: bestLen, distance: bestDist };
}

/**
 * @param {Array<number>} bytes - input
 * @param {number} index - position
 * @param {Array<number>} head - hash heads
 * @param {Array<number>} prev - hash chains
 * @returns {void}
 */
function insertHash(bytes, index, head, prev) {
    var heads = head;
    var chain = prev;
    var hash;
    if (index + 2 >= bytes.length) {
        return;
    }
    hash = hashAt(bytes, index);
    chain[index & (WINDOW - 1)] = heads[hash];
    heads[hash] = index;
}

/**
 * Deflate bytes with one fixed-Huffman block.
 * @param {Array<number>} bytes - input bytes
 * @returns {Array<number>} raw deflate bytes
 */
function deflateRaw(bytes) {
    var writer = createWriter();
    var head = [];
    var prev = [];
    var i;
    var index = 0;
    var match;
    var lit;
    var distCode;
    for (i = 0; i < HASH_SIZE; i += 1) {
        head[i] = NIL;
    }
    for (i = 0; i < WINDOW; i += 1) {
        prev[i] = NIL;
    }
    writeBits(writer, 1, 1);
    writeBits(writer, 1, 2);
    while (index < bytes.length) {
        match = findMatch(bytes, index, head, prev);
        if (match.length >= MIN_MATCH) {
            lit = lengthIndex(match.length);
            writeFixedSymbol(writer, 257 + lit);
            if (LENGTH_EXTRA[lit] > 0) {
                writeBits(writer, match.length - LENGTH_BASE[lit], LENGTH_EXTRA[lit]);
            }
            distCode = distIndex(match.distance);
            writeCode(writer, distCode, 5);
            if (DIST_EXTRA[distCode] > 0) {
                writeBits(writer, match.distance - DIST_BASE[distCode], DIST_EXTRA[distCode]);
            }
            for (i = 0; i < match.length; i += 1) {
                insertHash(bytes, index + i, head, prev);
            }
            index += match.length;
        } else {
            writeFixedSymbol(writer, bytes[index]);
            insertHash(bytes, index, head, prev);
            index += 1;
        }
    }
    writeFixedSymbol(writer, 256);
    if (writer.bitCount > 0) {
        writer.bytes.push(writer.bitBuf & 255);
    }
    return writer.bytes;
}

/**
 * @param {Array<number>} bytes - input
 * @returns {number} Adler-32
 */
function adler32(bytes) {
    var s1 = 1;
    var s2 = 0;
    var i;
    for (i = 0; i < bytes.length; i += 1) {
        s1 = (s1 + bytes[i]) % 65521;
        s2 = (s2 + s1) % 65521;
    }
    return ((s2 << 16) | s1) >>> 0;
}

/**
 * @param {string} binary - Latin-1 bytes
 * @returns {Array<number>} byte values
 */
function binaryToBytes(binary) {
    var bytes = [];
    var i;
    for (i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i) & 255;
    }
    return bytes;
}

/**
 * @param {Array<number>} bytes - byte values
 * @returns {string} Latin-1 string
 */
function bytesToBinary(bytes) {
    var parts = [];
    var i;
    var chunk = [];
    for (i = 0; i < bytes.length; i += 1) {
        chunk.push(bytes[i]);
        if (chunk.length === 1024) {
            parts.push(String.fromCharCode.apply(null, chunk));
            chunk = [];
        }
    }
    if (chunk.length > 0) {
        parts.push(String.fromCharCode.apply(null, chunk));
    }
    return parts.join('');
}

/**
 * Compress a binary string to a zlib stream.
 * @param {string} binary - uncompressed bytes as a Latin-1 string
 * @returns {string} zlib-compressed Latin-1 string
 */
function deflate(binary) {
    var input = binaryToBytes(String(binary || ''));
    var raw = deflateRaw(input);
    var checksum = adler32(input);
    var out = [0x78, 0x9c].concat(raw);
    out.push((checksum >>> 24) & 255);
    out.push((checksum >>> 16) & 255);
    out.push((checksum >>> 8) & 255);
    out.push(checksum & 255);
    return bytesToBinary(out);
}

module.exports = deflate;
