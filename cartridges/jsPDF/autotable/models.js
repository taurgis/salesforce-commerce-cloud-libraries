'use strict';

/**
 * Table, row, cell, column, and hook payloads for AutoTable 3.5.6.
 * Copyright (c) 2014 Simon Bengtsson. MIT license. See LICENSE.
 */

var parseSpacing = require('./common').parseSpacing;
var isArray = require('./common').isArray;

var FONT_ROW_RATIO = 1.15;

/**
 * Page-level hook payload.
 * @param {Object} doc - document handler
 * @param {Object} table - table model
 * @param {Object|null} cursor - current cursor
 * @constructor
 */
function HookData(doc, table, cursor) {
    this.table = table;
    this.pageNumber = table.pageNumber;
    this.pageCount = this.pageNumber;
    this.settings = table.settings;
    this.cursor = cursor;
    this.doc = doc.getDocument();
}

/**
 * Cell-level hook payload.
 * @param {Object} doc - document handler
 * @param {Object} table - table model
 * @param {Object} cell - cell model
 * @param {Object} row - row model
 * @param {Object} column - column model
 * @param {Object|null} cursor - current cursor
 * @constructor
 */
function CellHookData(doc, table, cell, row, column, cursor) {
    this.table = table;
    this.pageNumber = table.pageNumber;
    this.pageCount = this.pageNumber;
    this.settings = table.settings;
    this.cursor = cursor;
    this.doc = doc.getDocument();
    this.cell = cell;
    this.row = row;
    this.column = column;
    this.section = row.section;
}

/**
 * One table to draw.
 * @param {Object} input - parsed input
 * @param {Object} content - columns and section rows
 * @constructor
 */
function Table(input, content) {
    this.id = input.id;
    this.settings = input.settings;
    this.styles = input.styles;
    this.hooks = input.hooks;
    this.columns = content.columns;
    this.head = content.head;
    this.body = content.body;
    this.foot = content.foot;
    this.pageNumber = 1;
    this.pageCount = 1;
}

/**
 * Combined height of the head rows.
 * @param {Array<Object>} columns - table columns
 * @returns {number} height
 */
Table.prototype.getHeadHeight = function (columns) {
    var acc = 0;
    var index;
    for (index = 0; index < this.head.length; index += 1) {
        acc += this.head[index].getMaxCellHeight(columns);
    }
    return acc;
};

/**
 * Combined height of the foot rows.
 * @param {Array<Object>} columns - table columns
 * @returns {number} height
 */
Table.prototype.getFootHeight = function (columns) {
    var acc = 0;
    var index;
    for (index = 0; index < this.foot.length; index += 1) {
        acc += this.foot[index].getMaxCellHeight(columns);
    }
    return acc;
};

/**
 * Head, body, and foot rows in draw order.
 * @returns {Array<Object>} rows
 */
Table.prototype.allRows = function () {
    return this.head.concat(this.body).concat(this.foot);
};

/**
 * Run cell hooks. Returning false from a hook skips drawing that cell.
 * @param {Object} doc - document handler
 * @param {Array<Function>} handlers - hook functions
 * @param {Object} cell - cell model
 * @param {Object} row - row model
 * @param {Object} column - column model
 * @param {Object|null} cursor - current cursor
 * @returns {boolean} false when a hook cancelled the draw
 */
Table.prototype.callCellHooks = function (doc, handlers, cell, row, column, cursor) {
    var index;
    var data;
    var result;
    var current = cell;
    for (index = 0; index < handlers.length; index += 1) {
        data = new CellHookData(doc, this, current, row, column, cursor);
        result = handlers[index](data) === false;
        current.text = isArray(current.text) ? current.text : [current.text];
        if (result) {
            return false;
        }
    }
    return true;
};

/**
 * Run didDrawPage hooks after a page fragment is finished.
 * @param {Object} doc - document handler
 * @param {Object} cursor - current cursor
 * @returns {void}
 */
Table.prototype.callEndPageHooks = function (doc, cursor) {
    var index;
    doc.applyStyles(doc.userStyles);
    for (index = 0; index < this.hooks.didDrawPage.length; index += 1) {
        this.hooks.didDrawPage[index](new HookData(doc, this, cursor));
    }
};

/**
 * Table width for the current page.
 * @param {number} pageWidth - page width
 * @returns {number} width in document units
 */
Table.prototype.getWidth = function (pageWidth) {
    var wrappedWidth = 0;
    var index;
    var margin;
    if (typeof this.settings.tableWidth === 'number') {
        return this.settings.tableWidth;
    }
    if (this.settings.tableWidth === 'wrap') {
        for (index = 0; index < this.columns.length; index += 1) {
            wrappedWidth += this.columns[index].wrappedWidth;
        }
        return wrappedWidth;
    }
    margin = this.settings.margin;
    return pageWidth - margin.left - margin.right;
};

/**
 * One table row.
 * @param {*} raw - original row input
 * @param {number} index - row index in the section
 * @param {string} section - head, body, or foot
 * @param {Object} cells - cells keyed by column index and dataKey
 * @param {boolean} spansMultiplePages - true when the row was split
 * @constructor
 */
function Row(raw, index, section, cells, spansMultiplePages) {
    this.raw = raw;
    this.index = index;
    this.section = section;
    this.cells = cells;
    this.spansMultiplePages = spansMultiplePages === true;
    this.height = 0;
}

/**
 * Tallest cell in the row.
 * @param {Array<Object>} columns - table columns
 * @returns {number} height
 */
Row.prototype.getMaxCellHeight = function (columns) {
    var acc = 0;
    var index;
    var cell;
    var height;
    for (index = 0; index < columns.length; index += 1) {
        cell = this.cells[columns[index].index];
        height = cell && cell.height ? cell.height : 0;
        if (height > acc) {
            acc = height;
        }
    }
    return acc;
};

/**
 * True when any cell in the row has rowspan greater than 1.
 * @param {Array<Object>} columns - table columns
 * @returns {boolean} whether a rowspan is present
 */
Row.prototype.hasRowSpan = function (columns) {
    var index;
    var cell;
    for (index = 0; index < columns.length; index += 1) {
        cell = this.cells[columns[index].index];
        if (cell && cell.rowSpan > 1) {
            return true;
        }
    }
    return false;
};

/**
 * True when the whole row fits in the remaining page space.
 * @param {number} height - remaining space
 * @param {Array<Object>} columns - table columns
 * @returns {boolean} whether the row fits
 */
Row.prototype.canEntireRowFit = function (height, columns) {
    return this.getMaxCellHeight(columns) <= height;
};

/**
 * Minimum height needed to print one line of every cell.
 * @param {Array<Object>} columns - table columns
 * @param {Object} doc - document handler
 * @returns {number} height
 */
Row.prototype.getMinimumRowHeight = function (columns, doc) {
    var acc = 0;
    var index;
    var cell;
    var fontHeight;
    var oneRowHeight;
    for (index = 0; index < columns.length; index += 1) {
        cell = this.cells[columns[index].index];
        if (cell) {
            fontHeight = (cell.styles.fontSize / doc.scaleFactor()) * FONT_ROW_RATIO;
            oneRowHeight = cell.padding('vertical') + fontHeight;
            if (oneRowHeight > acc) {
                acc = oneRowHeight;
            }
        }
    }
    return acc;
};

/**
 * One table cell.
 * @param {*} raw - original cell input
 * @param {Object} styles - resolved styles
 * @param {string} section - head, body, or foot
 * @constructor
 */
function Cell(raw, styles, section) {
    var content = raw;
    var text;
    this.styles = styles;
    this.section = section;
    this.raw = raw;
    this.contentHeight = 0;
    this.contentWidth = 0;
    this.wrappedWidth = 0;
    this.minReadableWidth = 0;
    this.minWidth = 0;
    this.width = 0;
    this.height = 0;
    this.x = 0;
    this.y = 0;

    if (raw != null && typeof raw === 'object' && !isArray(raw)) {
        this.rowSpan = raw.rowSpan || 1;
        this.colSpan = raw.colSpan || 1;
        if (raw.content != null) {
            content = raw.content;
        } else if (raw.title != null) {
            content = raw.title;
        } else {
            content = raw;
        }
    } else {
        this.rowSpan = 1;
        this.colSpan = 1;
    }

    text = content != null ? '' + content : '';
    this.text = text.split(/\r\n|\r|\n/g);
}

/**
 * Text origin inside the cell after alignment.
 * @returns {Object} x and y
 */
Cell.prototype.getTextPos = function () {
    var y;
    var x;
    var netHeight;
    var netWidth;
    if (this.styles.valign === 'top') {
        y = this.y + this.padding('top');
    } else if (this.styles.valign === 'bottom') {
        y = this.y + this.height - this.padding('bottom');
    } else {
        netHeight = this.height - this.padding('vertical');
        y = this.y + (netHeight / 2) + this.padding('top');
    }

    if (this.styles.halign === 'right') {
        x = this.x + this.width - this.padding('right');
    } else if (this.styles.halign === 'center') {
        netWidth = this.width - this.padding('horizontal');
        x = this.x + (netWidth / 2) + this.padding('left');
    } else {
        x = this.x + this.padding('left');
    }
    return { x: x, y: y };
};

/**
 * Height of the wrapped text plus padding.
 * @param {number} scaleFactor - document scale factor
 * @returns {number} height
 */
Cell.prototype.getContentHeight = function (scaleFactor) {
    var lineCount = isArray(this.text) ? this.text.length : 1;
    var fontHeight = (this.styles.fontSize / scaleFactor) * FONT_ROW_RATIO;
    var height = (lineCount * fontHeight) + this.padding('vertical');
    return Math.max(height, this.styles.minCellHeight);
};

/**
 * Cell padding for one side or axis.
 * @param {string} name - top, right, bottom, left, vertical, or horizontal
 * @returns {number} padding
 */
Cell.prototype.padding = function (name) {
    var padding = parseSpacing(this.styles.cellPadding, 0);
    if (name === 'vertical') {
        return padding.top + padding.bottom;
    }
    if (name === 'horizontal') {
        return padding.left + padding.right;
    }
    return padding[name];
};

/**
 * One table column.
 * @param {string|number} dataKey - column key
 * @param {*} raw - original column input
 * @param {number} index - column index
 * @constructor
 */
function Column(dataKey, raw, index) {
    this.raw = raw;
    this.dataKey = dataKey;
    this.index = index;
    this.wrappedWidth = 0;
    this.minReadableWidth = 0;
    this.minWidth = 0;
    this.width = 0;
}

/**
 * Widest numeric cellWidth set on a cell in this column.
 * @param {Object} table - table model
 * @returns {number} width, or 0
 */
Column.prototype.getMaxCustomCellWidth = function (table) {
    var max = 0;
    var rows = table.allRows();
    var index;
    var cell;
    for (index = 0; index < rows.length; index += 1) {
        cell = rows[index].cells[this.index];
        if (cell && typeof cell.styles.cellWidth === 'number' && cell.styles.cellWidth > max) {
            max = cell.styles.cellWidth;
        }
    }
    return max;
};

module.exports = {
    FONT_ROW_RATIO: FONT_ROW_RATIO,
    HookData: HookData,
    CellHookData: CellHookData,
    Table: Table,
    Row: Row,
    Cell: Cell,
    Column: Column
};
