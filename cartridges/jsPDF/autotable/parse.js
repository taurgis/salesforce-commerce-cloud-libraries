'use strict';

/**
 * Option parsing for AutoTable 3.5.6.
 * The html option is ignored: SFCC has no DOM table to read.
 * Copyright (c) 2014 Simon Bengtsson. MIT license. See LICENSE.
 */

var assign = require('./common').assign;
var parseSpacing = require('./common').parseSpacing;
var isArray = require('./common').isArray;
var warn = require('./common').warn;
var DocHandler = require('./document');

/**
 * Rename deprecated style keys.
 * @param {Object} styles - style object
 * @returns {void}
 */
function checkStyles(styles) {
    var next = styles;
    if (next.rowHeight) {
        warn('Use of deprecated style rowHeight. It is renamed to minCellHeight.');
        if (!next.minCellHeight) {
            next.minCellHeight = next.rowHeight;
        }
    } else if (next.columnWidth) {
        warn('Use of deprecated style columnWidth. It is renamed to cellWidth.');
        if (!next.cellWidth) {
            next.cellWidth = next.columnWidth;
        }
    }
}

/**
 * Map deprecated option names onto the 3.x names.
 * @param {Object} doc - document handler
 * @param {Object} options - option object
 * @returns {void}
 */
function validateOne(doc, options) {
    var opts = options;
    var deprecatedHooks;
    var aliases;
    var styleAliases;
    var index;
    var pair;
    var name;
    var deprecatedOption;
    var style;
    var styleProp;
    var columnStyles;
    var keys;
    var key;
    if (!opts) {
        return;
    }
    if (typeof opts !== 'object') {
        warn('The options parameter should be of type object, is: ' + typeof opts);
        return;
    }
    if (typeof opts.extendWidth !== 'undefined') {
        opts.tableWidth = opts.extendWidth ? 'auto' : 'wrap';
        warn('Use of deprecated option: extendWidth, use tableWidth instead.');
    }
    if (typeof opts.margins !== 'undefined') {
        if (typeof opts.margin === 'undefined') {
            opts.margin = opts.margins;
        }
        warn('Use of deprecated option: margins, use margin instead.');
    }
    if (opts.startY && typeof opts.startY !== 'number') {
        warn('Invalid value for startY option ' + opts.startY);
        delete opts.startY;
    }

    if (!opts.didDrawPage && (opts.afterPageContent || opts.beforePageContent || opts.afterPageAdd)) {
        warn('The afterPageContent, beforePageContent and afterPageAdd hooks are deprecated. Use didDrawPage instead');
        opts.didDrawPage = function (data) {
            doc.applyStyles(doc.userStyles);
            if (opts.beforePageContent) {
                opts.beforePageContent(data);
            }
            doc.applyStyles(doc.userStyles);
            if (opts.afterPageContent) {
                opts.afterPageContent(data);
            }
            doc.applyStyles(doc.userStyles);
            if (opts.afterPageAdd && data.pageNumber > 1) {
                opts.afterPageAdd(data);
            }
            doc.applyStyles(doc.userStyles);
        };
    }

    deprecatedHooks = ['createdHeaderCell', 'drawHeaderRow', 'drawRow', 'drawHeaderCell'];
    for (index = 0; index < deprecatedHooks.length; index += 1) {
        name = deprecatedHooks[index];
        if (opts[name]) {
            warn('The "' + name + '" hook has changed in version 3.0, check the changelog for how to migrate.');
        }
    }

    aliases = [
        ['showFoot', 'showFooter'],
        ['showHead', 'showHeader'],
        ['didDrawPage', 'addPageContent'],
        ['didParseCell', 'createdCell'],
        ['headStyles', 'headerStyles']
    ];
    for (index = 0; index < aliases.length; index += 1) {
        pair = aliases[index];
        if (opts[pair[1]]) {
            warn('Use of deprecated option ' + pair[1] + '. Use ' + pair[0] + ' instead');
            opts[pair[0]] = opts[pair[1]];
        }
    }

    styleAliases = [
        ['padding', 'cellPadding'],
        ['lineHeight', 'rowHeight'],
        'fontSize',
        'overflow'
    ];
    for (index = 0; index < styleAliases.length; index += 1) {
        pair = styleAliases[index];
        deprecatedOption = typeof pair === 'string' ? pair : pair[0];
        style = typeof pair === 'string' ? pair : pair[1];
        if (typeof opts[deprecatedOption] !== 'undefined') {
            if (!opts.styles) {
                opts.styles = {};
            }
            if (typeof opts.styles[style] === 'undefined') {
                opts.styles[style] = opts[deprecatedOption];
            }
            warn('Use of deprecated option: ' + deprecatedOption + ', use the style ' + style + ' instead.');
        }
    }

    for (index = 0; index < 4; index += 1) {
        styleProp = ['styles', 'bodyStyles', 'headStyles', 'footStyles'][index];
        checkStyles(opts[styleProp] || {});
    }

    columnStyles = opts.columnStyles || {};
    keys = Object.keys(columnStyles);
    for (index = 0; index < keys.length; index += 1) {
        key = keys[index];
        checkStyles(columnStyles[key] || {});
    }
}

/**
 * Merge style objects from global, document, and call options.
 * @param {Object} gInput - global defaults
 * @param {Object} dInput - document defaults
 * @param {Object} cInput - call options
 * @returns {Object} style props
 */
function parseStyles(gInput, dInput, cInput) {
    var styleOptions = {
        styles: {},
        headStyles: {},
        bodyStyles: {},
        footStyles: {},
        alternateRowStyles: {},
        columnStyles: {}
    };
    var props = ['styles', 'headStyles', 'bodyStyles', 'footStyles', 'alternateRowStyles', 'columnStyles'];
    var index;
    var prop;
    var allOptions;
    for (index = 0; index < props.length; index += 1) {
        prop = props[index];
        if (prop === 'columnStyles') {
            styleOptions.columnStyles = assign({}, gInput[prop], dInput[prop], cInput[prop]);
        } else {
            allOptions = [gInput, dInput, cInput];
            styleOptions[prop] = assign({}, allOptions[0][prop] || {}, allOptions[1][prop] || {}, allOptions[2][prop] || {});
        }
    }
    return styleOptions;
}

/**
 * Collect hooks from global, document, and call options.
 * @param {Object} global - global defaults
 * @param {Object} document - document defaults
 * @param {Object} current - call options
 * @returns {Object} hook lists
 */
function parseHooks(global, document, current) {
    var allOptions = [global, document, current];
    var result = {
        didParseCell: [],
        willDrawCell: [],
        didDrawCell: [],
        didDrawPage: []
    };
    var index;
    var options;
    for (index = 0; index < allOptions.length; index += 1) {
        options = allOptions[index];
        if (options.didParseCell) {
            result.didParseCell.push(options.didParseCell);
        }
        if (options.willDrawCell) {
            result.willDrawCell.push(options.willDrawCell);
        }
        if (options.didDrawCell) {
            result.didDrawCell.push(options.didDrawCell);
        }
        if (options.didDrawPage) {
            result.didDrawPage.push(options.didDrawPage);
        }
    }
    return result;
}

/**
 * Resolve startY from the caller or the previous table on this page.
 * @param {Object} doc - document handler
 * @param {*} userStartY - caller startY
 * @returns {number|null} start Y
 */
function getStartY(doc, userStartY) {
    var previous = doc.getLastAutoTable();
    var sf = doc.scaleFactor();
    var currentPage = doc.pageNumber();
    var isSamePageAsPreviousTable = false;
    var endingPage;
    if (previous && previous.startPageNumber) {
        endingPage = previous.startPageNumber + previous.pageNumber - 1;
        isSamePageAsPreviousTable = endingPage === currentPage;
    }

    if (typeof userStartY === 'number') {
        return userStartY;
    }
    if (userStartY == null || userStartY === false) {
        if (isSamePageAsPreviousTable && previous && previous.finalY != null) {
            return previous.finalY + (20 / sf);
        }
    }
    return null;
}

/**
 * Normalize showHead / showFoot values.
 * @param {*} value - caller value
 * @param {string} fallback - default when unset
 * @returns {string} everyPage, firstPage/lastPage, or never
 */
function parseShowSection(value, fallback) {
    if (value === true) {
        return 'everyPage';
    }
    if (value === false) {
        return 'never';
    }
    if (value == null) {
        return fallback;
    }
    return value;
}

/**
 * Build table settings from merged options.
 * @param {Object} doc - document handler
 * @param {Object} options - merged options
 * @returns {Object} settings
 */
function parseSettings(doc, options) {
    var margin = parseSpacing(options.margin, 40 / doc.scaleFactor());
    var startY = getStartY(doc, options.startY);
    if (startY == null) {
        startY = margin.top;
    }
    return {
        theme: options.theme || 'striped',
        startY: startY,
        margin: margin,
        pageBreak: options.pageBreak == null ? 'auto' : options.pageBreak,
        rowPageBreak: options.rowPageBreak == null ? 'auto' : options.rowPageBreak,
        tableWidth: options.tableWidth == null ? 'auto' : options.tableWidth,
        showHead: parseShowSection(options.showHead, 'everyPage'),
        showFoot: parseShowSection(options.showFoot, 'everyPage'),
        tableLineWidth: options.tableLineWidth == null ? 0 : options.tableLineWidth,
        tableLineColor: options.tableLineColor == null ? 200 : options.tableLineColor
    };
}

/**
 * Infer columns from the first content row.
 * @param {Array} head - head rows
 * @param {Array} body - body rows
 * @param {Array} foot - foot rows
 * @returns {Array<Object>} columns
 */
function parseColumns(head, body, foot) {
    var firstRow = head[0] || body[0] || foot[0] || [];
    var result = [];
    var keys = Object.keys(firstRow);
    var index;
    var key;
    var colSpan;
    var input;
    var span;
    var id;
    for (index = 0; index < keys.length; index += 1) {
        key = keys[index];
        if (key !== '_element') {
            colSpan = 1;
            if (isArray(firstRow)) {
                input = firstRow[parseInt(key, 10)];
            } else {
                input = firstRow[key];
            }
            if (input && typeof input === 'object' && !isArray(input)) {
                colSpan = input.colSpan || 1;
            }
            for (span = 0; span < colSpan; span += 1) {
                if (isArray(firstRow)) {
                    id = result.length;
                } else {
                    id = span > 0 ? key + '_' + span : key;
                }
                result.push({ dataKey: id });
            }
        }
    }
    return result;
}

/**
 * Read head, body, foot, and columns. The html option is not supported.
 * @param {Object} options - merged options
 * @returns {Object} content
 */
function parseContent(options) {
    var head = options.head || [];
    var body = options.body || [];
    var foot = options.foot || [];
    var columns;
    if (options.html) {
        warn('The html option needs a DOM table and is not available on SFCC.');
    }
    columns = options.columns || parseColumns(head, body, foot);
    return {
        columns: columns,
        head: head,
        body: body,
        foot: foot
    };
}

/**
 * Parse one autoTable call into table input.
 * @param {Object} d - jsPDF document
 * @param {Object} current - call options
 * @returns {Object} table input
 */
function parseInput(d, current) {
    var doc = new DocHandler(d);
    var document = doc.getDocumentOptions();
    var global = doc.getGlobalOptions();
    var options;
    validateOne(doc, global);
    validateOne(doc, document);
    validateOne(doc, current);
    options = assign({}, global, document, current);
    return {
        id: current.tableId,
        content: parseContent(options),
        hooks: parseHooks(global, document, current),
        styles: parseStyles(global, document, current),
        settings: parseSettings(doc, options)
    };
}

module.exports = {
    parseInput: parseInput
};
