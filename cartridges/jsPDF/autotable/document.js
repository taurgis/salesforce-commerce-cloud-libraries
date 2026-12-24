'use strict';

/**
 * jsPDF document adapter for AutoTable 3.5.6.
 * Copyright (c) 2014 Simon Bengtsson. MIT license. See LICENSE.
 */

var globalDefaults = {};

/**
 * Wrap a jsPDF document with the helpers AutoTable needs.
 * @param {Object} jsPDFDocument - jsPDF instance
 * @constructor
 */
function DocHandler(jsPDFDocument) {
    this.jsPDFDocument = jsPDFDocument;
    this.userStyles = {
        textColor: jsPDFDocument.getTextColor ? jsPDFDocument.getTextColor() : 0,
        fontSize: jsPDFDocument.internal.getFontSize(),
        fontStyle: jsPDFDocument.internal.getFont().fontStyle,
        font: jsPDFDocument.internal.getFont().fontName
    };
}

/**
 * Store default AutoTable options for later tables.
 * @param {Object} defaults - option object
 * @param {Object} doc - jsPDF instance, or null for process-wide defaults
 * @returns {void}
 */
DocHandler.setDefaults = function (defaults, doc) {
    var target = doc;
    if (target) {
        target.autoTableDocumentDefaults = defaults;
    } else {
        globalDefaults = defaults;
    }
};

/**
 * Normalize a color to the argument list jsPDF expects.
 * @param {*} color - color value
 * @returns {Array|null} color parts
 */
function unifyColor(color) {
    if (Object.prototype.toString.call(color) === '[object Array]') {
        return color;
    }
    if (typeof color === 'number') {
        return [color, color, color];
    }
    if (typeof color === 'string') {
        return [color];
    }
    return null;
}

/**
 * Apply fill, stroke, and font styles to the document.
 * @param {Object} styles - style object
 * @param {boolean} fontOnly - skip colors and line width
 * @returns {void}
 */
DocHandler.prototype.applyStyles = function (styles, fontOnly) {
    var available;
    var fontStyle;
    var color;
    if (styles.fontStyle) {
        this.jsPDFDocument.setFontStyle(styles.fontStyle);
    }
    if (styles.font) {
        available = this.getFontList()[styles.font];
        fontStyle = styles.fontStyle;
        if (available && fontStyle && available.indexOf(fontStyle) === -1) {
            this.jsPDFDocument.setFontStyle(available[0]);
        }
        this.jsPDFDocument.setFont(styles.font);
    }
    if (styles.fontSize) {
        this.jsPDFDocument.setFontSize(styles.fontSize);
    }

    if (fontOnly) {
        return;
    }

    color = unifyColor(styles.fillColor);
    if (color) {
        this.jsPDFDocument.setFillColor.apply(this.jsPDFDocument, color);
    }

    color = unifyColor(styles.textColor);
    if (color) {
        this.jsPDFDocument.setTextColor.apply(this.jsPDFDocument, color);
    }

    color = unifyColor(styles.lineColor);
    if (color) {
        this.jsPDFDocument.setDrawColor.apply(this.jsPDFDocument, color);
    }

    if (typeof styles.lineWidth === 'number') {
        this.jsPDFDocument.setLineWidth(styles.lineWidth);
    }
};

/**
 * Split text to a width.
 * @param {string|Array<string>} text - text
 * @param {number} size - max width
 * @param {Object} opts - split options
 * @returns {Array<string>} lines
 */
DocHandler.prototype.splitTextToSize = function (text, size, opts) {
    return this.jsPDFDocument.splitTextToSize(text, size, opts);
};

/**
 * Draw a rectangle.
 * @param {number} x - left
 * @param {number} y - top
 * @param {number} width - width
 * @param {number} height - height
 * @param {string} fillStyle - PDF paint operator
 * @returns {*} jsPDF return value
 */
DocHandler.prototype.rect = function (x, y, width, height, fillStyle) {
    return this.jsPDFDocument.rect(x, y, width, height, fillStyle);
};

/**
 * Last table drawn on this document.
 * @returns {Object|null} table
 */
DocHandler.prototype.getLastAutoTable = function () {
    return this.jsPDFDocument.lastAutoTable || null;
};

/**
 * Width of text in document units.
 * @param {string} text - text
 * @returns {number} width
 */
DocHandler.prototype.getTextWidth = function (text) {
    var pdf = this.jsPDFDocument;
    if (typeof pdf.getTextWidth === 'function') {
        return pdf.getTextWidth(text);
    }
    return (pdf.getStringUnitWidth(text) * pdf.internal.getFontSize()) / pdf.internal.scaleFactor;
};

/**
 * Underlying jsPDF document.
 * @returns {Object} document
 */
DocHandler.prototype.getDocument = function () {
    return this.jsPDFDocument;
};

/**
 * Switch the active page.
 * @param {number} page - 1-based page number
 * @returns {void}
 */
DocHandler.prototype.setPage = function (page) {
    this.jsPDFDocument.setPage(page);
};

/**
 * Add a page.
 * @returns {*} jsPDF return value
 */
DocHandler.prototype.addPage = function () {
    return this.jsPDFDocument.addPage();
};

/**
 * Font family to style list.
 * @returns {Object} font list
 */
DocHandler.prototype.getFontList = function () {
    return this.jsPDFDocument.getFontList();
};

/**
 * Process-wide AutoTable defaults.
 * @returns {Object} defaults
 */
DocHandler.prototype.getGlobalOptions = function () {
    return globalDefaults || {};
};

/**
 * Defaults stored on this document.
 * @returns {Object} defaults
 */
DocHandler.prototype.getDocumentOptions = function () {
    return this.jsPDFDocument.autoTableDocumentDefaults || {};
};

/**
 * Page size in document units.
 * @returns {Object} width and height
 */
DocHandler.prototype.pageSize = function () {
    var pageSize = this.jsPDFDocument.internal.pageSize;
    if (pageSize.width == null) {
        return {
            width: pageSize.getWidth(),
            height: pageSize.getHeight()
        };
    }
    return pageSize;
};

/**
 * Document scale factor.
 * @returns {number} scale
 */
DocHandler.prototype.scaleFactor = function () {
    return this.jsPDFDocument.internal.scaleFactor;
};

/**
 * Current 1-based page number.
 * @returns {number} page number
 */
DocHandler.prototype.pageNumber = function () {
    var pageInfo = this.jsPDFDocument.internal.getCurrentPageInfo();
    if (!pageInfo) {
        return this.jsPDFDocument.internal.getNumberOfPages();
    }
    return pageInfo.pageNumber;
};

module.exports = DocHandler;
