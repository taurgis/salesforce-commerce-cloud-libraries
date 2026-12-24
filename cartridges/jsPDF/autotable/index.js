'use strict';

/**
 * jsPDF AutoTable 3.5.6 plugin for Salesforce B2C Commerce Rhino.
 * Copyright (c) 2014 Simon Bengtsson. MIT license. See LICENSE.
 *
 * require('jsPDF/main') loads this plugin. The html option is not supported:
 * SFCC has no DOM table to read.
 */

var parseInput = require('./parse').parseInput;
var createTable = require('./layout').createTable;
var drawTable = require('./draw').drawTable;
var autoTableText = require('./draw').autoTableText;
var DocHandler = require('./document');
var warn = require('./common').warn;

/**
 * Attach autoTable to a jsPDF constructor.
 * @param {Function} jsPDF - jsPDF constructor
 * @returns {void}
 */
function applyPlugin(jsPDF) {
    var api = jsPDF.API;

    /**
     * Draw a table on this document.
     * @param {Object} options - table options
     * @returns {Object} this document
     */
    api.autoTable = function (options) {
        var opts = options;
        var input;
        var table;
        if (arguments.length !== 1) {
            warn('Use of deprecated autoTable initiation');
            opts = arguments[2] || {};
            opts.columns = arguments[0];
            opts.body = arguments[1];
        }
        input = parseInput(this, opts || {});
        table = createTable(this, input);
        drawTable(this, table);
        return this;
    };

    api.lastAutoTable = false;
    api.previousAutoTable = false;
    api.autoTable.previous = false;

    /**
     * Draw text with AutoTable alignment.
     * @param {string|Array<string>} text - text
     * @param {number} x - x
     * @param {number} y - y
     * @param {Object} styles - alignment
     * @returns {void}
     */
    api.autoTableText = function (text, x, y, styles) {
        autoTableText(text, x, y, styles, this);
    };

    /**
     * Set AutoTable defaults for this document.
     * @param {Object} defaults - option defaults
     * @returns {Object} this document
     */
    api.autoTableSetDefaults = function (defaults) {
        DocHandler.setDefaults(defaults, this);
        return this;
    };

    /**
     * Set AutoTable defaults for later documents.
     * @param {Object} defaults - option defaults
     * @param {Object} doc - optional document
     * @returns {void}
     */
    var Ctor = jsPDF;
    Ctor.autoTableSetDefaults = function (defaults, doc) {
        DocHandler.setDefaults(defaults, doc);
    };
}

/**
 * Draw a table. Same as doc.autoTable(options).
 * @param {Object} doc - jsPDF document
 * @param {Object} options - table options
 * @returns {void}
 */
function autoTable(doc, options) {
    var input = parseInput(doc, options);
    var table = createTable(doc, input);
    drawTable(doc, table);
}

module.exports = applyPlugin;
module.exports.applyPlugin = applyPlugin;
module.exports.autoTable = autoTable;
module.exports.parseInput = parseInput;
module.exports.createTable = createTable;
