'use strict';

/**
 * jsPDF barcode plugin: QR, Code 128, EAN-13, and EAN-8 as vector rectangles.
 * QR tables and the encoder follow qrcode-generator 1.4.4 (Kazuhiko Arase, MIT).
 */

var qr = require('./qr');
var code128 = require('./code128');
var ean = require('./ean');

/**
 * @param {*} value - candidate
 * @param {*} fallback - default
 * @returns {*} value or fallback
 */
function option(value, fallback) {
    return typeof value === 'undefined' || value === null ? fallback : value;
}

/**
 * Draw dark QR modules as filled rectangles.
 * @param {Object} doc - jsPDF document
 * @param {string} text - payload
 * @param {number} x - left
 * @param {number} y - top
 * @param {number} size - outer size including quiet zone
 * @param {Object} options - ecc, moduleSize, quietZone, color
 * @returns {Object} encoded QR
 */
function drawQr(doc, text, x, y, size, options) {
    var opts = options || {};
    var encoded = qr.encode(text, opts);
    var quiet = option(opts.quietZone, 4);
    var modules = encoded.moduleCount + (quiet * 2);
    var moduleSize = opts.moduleSize ? opts.moduleSize : (size / modules);
    var originX = x + (quiet * moduleSize);
    var originY = y + (quiet * moduleSize);
    var row;
    var col;
    var run;
    var color = opts.color || [0, 0, 0];
    doc.setFillColor(color[0], color[1], color[2]);
    for (row = 0; row < encoded.moduleCount; row += 1) {
        col = 0;
        while (col < encoded.moduleCount) {
            if (!encoded.modules[row][col]) {
                col += 1;
            } else {
                run = 1;
                while (col + run < encoded.moduleCount && encoded.modules[row][col + run]) {
                    run += 1;
                }
                doc.rect(
                    originX + (col * moduleSize),
                    originY + (row * moduleSize),
                    run * moduleSize,
                    moduleSize,
                    'F'
                );
                col += run;
            }
        }
    }
    encoded.moduleSize = moduleSize;
    encoded.quietZone = quiet;
    return encoded;
}

/**
 * Draw a 1D barcode as filled rectangles.
 * @param {Object} doc - jsPDF document
 * @param {string} type - CODE128, EAN13, or EAN8
 * @param {string} text - payload
 * @param {number} x - left
 * @param {number} y - top
 * @param {Object} options - width, height, displayValue, fontSize, color
 * @returns {Object} encoded barcode
 */
function drawBarcode(doc, type, text, x, y, options) {
    var opts = options || {};
    var kind = String(type).toUpperCase().replace('-', '');
    var encoded;
    var moduleWidth = option(opts.moduleWidth, option(opts.width, 0.4));
    var height = option(opts.height, 12);
    var quiet = option(opts.quietZone, 10);
    var color = opts.color || [0, 0, 0];
    var i;
    var run;
    var cursor;
    if (kind === 'CODE128' || kind === 'CODE128AUTO') {
        encoded = code128.encode(text);
    } else if (kind === 'EAN13' || kind === 'EAN8') {
        encoded = ean.encode(kind, text);
        quiet = option(opts.quietZone, 9);
    } else {
        throw new Error('barcode type must be CODE128, EAN13, or EAN8');
    }
    doc.setFillColor(color[0], color[1], color[2]);
    cursor = x + (quiet * moduleWidth);
    i = 0;
    while (i < encoded.bits.length) {
        run = 1;
        while (i + run < encoded.bits.length && encoded.bits.charAt(i + run) === encoded.bits.charAt(i)) {
            run += 1;
        }
        if (encoded.bits.charAt(i) === '1') {
            doc.rect(cursor, y, run * moduleWidth, height, 'F');
        }
        cursor += run * moduleWidth;
        i += run;
    }
    if (opts.displayValue !== false) {
        doc.setFontSize(option(opts.fontSize, 8));
        doc.text(encoded.text, x + (quiet * moduleWidth), y + height + 4);
    }
    encoded.moduleWidth = moduleWidth;
    encoded.height = height;
    return encoded;
}

/**
 * Attach qrCode and barcode to a jsPDF constructor.
 * @param {Function} jsPDF - jsPDF constructor
 * @returns {void}
 */
function applyPlugin(jsPDF) {
    var api = jsPDF.API;

    /**
     * Draw a QR code.
     * @param {string} text - payload
     * @param {number} x - left
     * @param {number} y - top
     * @param {number} size - outer size
     * @param {Object} options - ecc, moduleSize, quietZone, color
     * @returns {Object} this document
     */
    api.qrCode = function (text, x, y, size, options) {
        drawQr(this, text, x, y, size, options);
        return this;
    };

    /**
     * Draw a 1D barcode.
     * @param {string} type - CODE128, EAN13, or EAN8
     * @param {string} text - payload
     * @param {number} x - left
     * @param {number} y - top
     * @param {Object} options - drawing options
     * @returns {Object} this document
     */
    api.barcode = function (type, text, x, y, options) {
        drawBarcode(this, type, text, x, y, options);
        return this;
    };
}

module.exports = applyPlugin;
module.exports.qr = qr;
module.exports.code128 = code128;
module.exports.ean = ean;
module.exports.encodeQr = qr.encode;
module.exports.encodeCode128 = code128.encode;
module.exports.encodeEan = ean.encode;
