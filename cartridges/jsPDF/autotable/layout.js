'use strict';

/**
 * Table construction and column widths for AutoTable 3.5.6.
 * Copyright (c) 2014 Simon Bengtsson. MIT license. See LICENSE.
 */

var assign = require('./common').assign;
var isArray = require('./common').isArray;
var getStringWidth = require('./common').getStringWidth;
var warn = require('./common').warn;
var DocHandler = require('./document');
var models = require('./models');

var FONT_ROW_RATIO = models.FONT_ROW_RATIO;

/**
 * Base styles for every theme.
 * @param {number} scaleFactor - document scale
 * @returns {Object} styles
 */
function defaultStyles(scaleFactor) {
    return {
        font: 'helvetica',
        fontStyle: 'normal',
        overflow: 'linebreak',
        fillColor: false,
        textColor: 20,
        halign: 'left',
        valign: 'top',
        fontSize: 10,
        cellPadding: 5 / scaleFactor,
        lineColor: 200,
        lineWidth: 0,
        cellWidth: 'auto',
        minCellHeight: 0,
        minCellWidth: 0
    };
}

/**
 * Theme overrides.
 * @param {string} name - striped, grid, or plain
 * @returns {Object} theme styles
 */
function getTheme(name) {
    var themes = {
        striped: {
            table: { fillColor: 255, textColor: 80, fontStyle: 'normal' },
            head: { textColor: 255, fillColor: [41, 128, 185], fontStyle: 'bold' },
            body: {},
            foot: { textColor: 255, fillColor: [41, 128, 185], fontStyle: 'bold' },
            alternateRow: { fillColor: 245 }
        },
        grid: {
            table: {
                fillColor: 255,
                textColor: 80,
                fontStyle: 'normal',
                lineWidth: 0.1
            },
            head: {
                textColor: 255,
                fillColor: [26, 188, 156],
                fontStyle: 'bold',
                lineWidth: 0
            },
            body: {},
            foot: {
                textColor: 255,
                fillColor: [26, 188, 156],
                fontStyle: 'bold',
                lineWidth: 0
            },
            alternateRow: {}
        },
        plain: {
            table: {},
            head: { fontStyle: 'bold' },
            body: {},
            foot: { fontStyle: 'bold' },
            alternateRow: {}
        }
    };
    return themes[name] || themes.striped;
}

/**
 * Header or footer title from a column definition.
 * @param {string} section - head or foot
 * @param {*} column - column input
 * @returns {*} title or null
 */
function getSectionTitle(section, column) {
    if (section === 'head') {
        if (typeof column === 'object' && column) {
            return column.header || column.title || null;
        }
        if (typeof column === 'string' || typeof column === 'number') {
            return column;
        }
    } else if (section === 'foot' && typeof column === 'object' && column) {
        return column.footer;
    }
    return null;
}

/**
 * Build a head or foot row from column titles.
 * @param {Array<Object>} columns - columns
 * @param {string} section - head or foot
 * @returns {Object|null} row object
 */
function generateSectionRow(columns, section) {
    var sectionRow = {};
    var index;
    var col;
    var title;
    var keys;
    for (index = 0; index < columns.length; index += 1) {
        col = columns[index];
        if (col.raw != null) {
            title = getSectionTitle(section, col.raw);
            if (title != null) {
                sectionRow[col.dataKey] = title;
            }
        }
    }
    keys = Object.keys(sectionRow);
    return keys.length > 0 ? sectionRow : null;
}

/**
 * Create Column models from column input.
 * @param {Array} columns - column input
 * @returns {Array<Object>} columns
 */
function createColumns(columns) {
    var result = [];
    var index;
    var input;
    var key;
    for (index = 0; index < columns.length; index += 1) {
        input = columns[index];
        if (typeof input === 'object' && input) {
            if (input.dataKey != null) {
                key = input.dataKey;
            } else if (input.key != null) {
                key = input.key;
            } else {
                key = index;
            }
        } else {
            key = index;
        }
        result.push(new models.Column(key, input, index));
    }
    return result;
}

/**
 * Resolve styles for one cell.
 * @param {string} sectionName - head, body, or foot
 * @param {Object} column - column model
 * @param {number} rowIndex - row index
 * @param {string} themeName - theme
 * @param {Object} styles - style props
 * @param {number} scaleFactor - scale
 * @param {Object} cellInputStyles - styles on the cell input
 * @returns {Object} resolved styles
 */
function cellStyles(sectionName, column, rowIndex, themeName, styles, scaleFactor, cellInputStyles) {
    var theme = getTheme(themeName);
    var sectionStyles;
    var otherStyles;
    var columnStyles;
    var colStyles;
    var rowStyles;
    var defaultStyle;
    var themeStyles;
    if (sectionName === 'head') {
        sectionStyles = styles.headStyles;
    } else if (sectionName === 'body') {
        sectionStyles = styles.bodyStyles;
    } else {
        sectionStyles = styles.footStyles;
    }
    otherStyles = assign({}, theme.table, theme[sectionName], styles.styles, sectionStyles);
    columnStyles = styles.columnStyles[column.dataKey] || styles.columnStyles[column.index] || {};
    colStyles = sectionName === 'body' ? columnStyles : {};
    rowStyles = sectionName === 'body' && rowIndex % 2 === 0
        ? assign({}, theme.alternateRow, styles.alternateRowStyles)
        : {};
    defaultStyle = defaultStyles(scaleFactor);
    themeStyles = assign({}, defaultStyle, otherStyles, rowStyles, colStyles);
    return assign(themeStyles, cellInputStyles);
}

/**
 * Parse one section into Row models, honouring rowspan and colspan.
 * @param {string} sectionName - head, body, or foot
 * @param {Array} sectionRows - raw rows
 * @param {Array<Object>} columns - columns
 * @param {Object} styleProps - styles
 * @param {string} theme - theme name
 * @param {number} scaleFactor - scale
 * @returns {Array<Object>} rows
 */
function parseSection(sectionName, sectionRows, columns, styleProps, theme, scaleFactor) {
    var rowSpansLeftForColumn = {};
    var result = [];
    var rowIndex;
    var rawRow;
    var skippedRowForRowSpans;
    var cells;
    var colSpansAdded;
    var columnSpansLeft;
    var columnIndex;
    var column;
    var rawCell;
    var cellInputStyles;
    var styles;
    var cell;
    for (rowIndex = 0; rowIndex < sectionRows.length; rowIndex += 1) {
        rawRow = sectionRows[rowIndex];
        skippedRowForRowSpans = 0;
        cells = {};
        colSpansAdded = 0;
        columnSpansLeft = 0;
        for (columnIndex = 0; columnIndex < columns.length; columnIndex += 1) {
            column = columns[columnIndex];
            if (rowSpansLeftForColumn[column.index] == null || rowSpansLeftForColumn[column.index].left === 0) {
                if (columnSpansLeft === 0) {
                    if (isArray(rawRow)) {
                        rawCell = rawRow[column.index - colSpansAdded - skippedRowForRowSpans];
                    } else {
                        rawCell = rawRow[column.dataKey];
                    }
                    cellInputStyles = {};
                    if (rawCell && typeof rawCell === 'object' && !isArray(rawCell)) {
                        cellInputStyles = rawCell.styles || {};
                    }
                    styles = cellStyles(
                        sectionName,
                        column,
                        rowIndex,
                        theme,
                        styleProps,
                        scaleFactor,
                        cellInputStyles
                    );
                    cell = new models.Cell(rawCell, styles, sectionName);
                    cells[column.dataKey] = cell;
                    cells[column.index] = cell;
                    columnSpansLeft = cell.colSpan - 1;
                    rowSpansLeftForColumn[column.index] = {
                        left: cell.rowSpan - 1,
                        times: columnSpansLeft
                    };
                } else {
                    columnSpansLeft -= 1;
                    colSpansAdded += 1;
                }
            } else {
                rowSpansLeftForColumn[column.index].left -= 1;
                columnSpansLeft = rowSpansLeftForColumn[column.index].times;
                skippedRowForRowSpans += 1;
            }
        }
        result.push(new models.Row(rawRow, rowIndex, sectionName, cells));
    }
    return result;
}

/**
 * Build columns and section rows, generating head/foot from columns when needed.
 * @param {Object} input - parsed input
 * @param {number} sf - scale factor
 * @returns {Object} content
 */
function parseContent(input, sf) {
    var content = input.content;
    var columns = createColumns(content.columns);
    var sectionRow;
    if (content.head.length === 0) {
        sectionRow = generateSectionRow(columns, 'head');
        if (sectionRow) {
            content.head.push(sectionRow);
        }
    }
    if (content.foot.length === 0) {
        sectionRow = generateSectionRow(columns, 'foot');
        if (sectionRow) {
            content.foot.push(sectionRow);
        }
    }
    return {
        columns: columns,
        head: parseSection('head', content.head, columns, input.styles, input.settings.theme, sf),
        body: parseSection('body', content.body, columns, input.styles, input.settings.theme, sf),
        foot: parseSection('foot', content.foot, columns, input.styles, input.settings.theme, sf)
    };
}

/**
 * Shorten one string until it fits, then append overflow.
 * @param {string} text - source
 * @param {number} width - max width
 * @param {Object} styles - styles
 * @param {Object} doc - document handler
 * @param {string} overflow - suffix
 * @returns {string} shortened text
 */
function ellipsizeStr(text, width, styles, doc, overflow) {
    var precision = 10000 * doc.scaleFactor();
    var nextWidth = Math.ceil(width * precision) / precision;
    var value = text;
    if (nextWidth >= getStringWidth(value, styles, doc)) {
        return value;
    }
    while (nextWidth < getStringWidth(value + overflow, styles, doc)) {
        if (value.length <= 1) {
            break;
        }
        value = value.substring(0, value.length - 1);
    }
    return value.replace(/^\s+|\s+$/g, '') + overflow;
}

/**
 * Ellipsize every line.
 * @param {Array<string>} text - lines
 * @param {number} width - max width
 * @param {Object} styles - styles
 * @param {Object} doc - document handler
 * @param {string} overflow - suffix
 * @returns {Array<string>} lines
 */
function ellipsize(text, width, styles, doc, overflow) {
    var result = [];
    var index;
    for (index = 0; index < text.length; index += 1) {
        result.push(ellipsizeStr(text[index], width, styles, doc, overflow));
    }
    return result;
}

/**
 * Distribute extra or missing width across columns.
 * @param {Array<Object>} columns - columns
 * @param {number} resizeWidth - delta to apply
 * @param {Function} getMinWidth - minimum width for a column
 * @returns {number} leftover width
 */
function resizeColumns(columns, resizeWidth, getMinWidth) {
    var initialResizeWidth = resizeWidth;
    var sumWrappedWidth = 0;
    var index;
    var column;
    var ratio;
    var suggestedChange;
    var suggestedWidth;
    var minWidth;
    var newWidth;
    var remaining = resizeWidth;
    var resizableColumns;
    for (index = 0; index < columns.length; index += 1) {
        sumWrappedWidth += columns[index].wrappedWidth;
    }

    for (index = 0; index < columns.length; index += 1) {
        column = columns[index];
        ratio = sumWrappedWidth ? column.wrappedWidth / sumWrappedWidth : 0;
        suggestedChange = initialResizeWidth * ratio;
        suggestedWidth = column.width + suggestedChange;
        minWidth = getMinWidth(column);
        newWidth = suggestedWidth < minWidth ? minWidth : suggestedWidth;
        remaining -= newWidth - column.width;
        column.width = newWidth;
    }

    remaining = Math.round(remaining * 1e10) / 1e10;

    if (remaining) {
        resizableColumns = [];
        for (index = 0; index < columns.length; index += 1) {
            column = columns[index];
            if (remaining < 0) {
                if (column.width > getMinWidth(column)) {
                    resizableColumns.push(column);
                }
            } else {
                resizableColumns.push(column);
            }
        }
        if (resizableColumns.length) {
            remaining = resizeColumns(resizableColumns, remaining, getMinWidth);
        }
    }

    return remaining;
}

/**
 * Measure cells and seed column widths.
 * @param {Object} doc - document handler
 * @param {Object} table - table model
 * @returns {void}
 */
function calculate(doc, table) {
    var sf = doc.scaleFactor();
    var rows = table.allRows();
    var rowIndex;
    var columnIndex;
    var row;
    var column;
    var cell;
    var padding;
    var longestWordWidth;
    var defaultMinWidth;
    var columnStyles;
    var cellWidth;
    for (rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
        row = rows[rowIndex];
        for (columnIndex = 0; columnIndex < table.columns.length; columnIndex += 1) {
            column = table.columns[columnIndex];
            cell = row.cells[column.index];
            if (cell) {
                table.callCellHooks(doc, table.hooks.didParseCell, cell, row, column, null);
                padding = cell.padding('horizontal');
                cell.contentWidth = getStringWidth(cell.text, cell.styles, doc) + padding;
                longestWordWidth = getStringWidth(cell.text.join(' ').split(/\s+/), cell.styles, doc);
                cell.minReadableWidth = longestWordWidth + cell.padding('horizontal');

                if (typeof cell.styles.cellWidth === 'number') {
                    cell.minWidth = cell.styles.cellWidth;
                    cell.wrappedWidth = cell.styles.cellWidth;
                } else if (cell.styles.cellWidth === 'wrap') {
                    cell.minWidth = cell.contentWidth;
                    cell.wrappedWidth = cell.contentWidth;
                } else {
                    defaultMinWidth = 10 / sf;
                    cell.minWidth = cell.styles.minCellWidth || defaultMinWidth;
                    cell.wrappedWidth = cell.contentWidth;
                    if (cell.minWidth > cell.wrappedWidth) {
                        cell.wrappedWidth = cell.minWidth;
                    }
                }
            }
        }
    }

    for (rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
        row = rows[rowIndex];
        for (columnIndex = 0; columnIndex < table.columns.length; columnIndex += 1) {
            column = table.columns[columnIndex];
            cell = row.cells[column.index];
            if (cell && cell.colSpan === 1) {
                column.wrappedWidth = Math.max(column.wrappedWidth, cell.wrappedWidth);
                column.minWidth = Math.max(column.minWidth, cell.minWidth);
                column.minReadableWidth = Math.max(column.minReadableWidth, cell.minReadableWidth);
            } else {
                columnStyles = table.styles.columnStyles[column.dataKey]
                    || table.styles.columnStyles[column.index]
                    || {};
                cellWidth = columnStyles.cellWidth;
                if (cellWidth && typeof cellWidth === 'number') {
                    column.minWidth = cellWidth;
                    column.wrappedWidth = cellWidth;
                }
            }

            if (cell) {
                if (cell.colSpan > 1 && !column.minWidth) {
                    column.minWidth = cell.minWidth;
                }
                if (cell.colSpan > 1 && !column.wrappedWidth) {
                    column.wrappedWidth = cell.minWidth;
                }
            }
        }
    }
}

/**
 * Expand colspan cells to the combined column width.
 * @param {Object} table - table model
 * @returns {void}
 */
function applyColSpans(table) {
    var all = table.allRows();
    var rowIndex;
    var row;
    var colSpanCell;
    var combinedColSpanWidth;
    var colSpansLeft;
    var columnIndex;
    var column;
    var cell;
    for (rowIndex = 0; rowIndex < all.length; rowIndex += 1) {
        row = all[rowIndex];
        colSpanCell = null;
        combinedColSpanWidth = 0;
        colSpansLeft = 0;
        for (columnIndex = 0; columnIndex < table.columns.length; columnIndex += 1) {
            column = table.columns[columnIndex];
            colSpansLeft -= 1;
            if (colSpansLeft > 1 && table.columns[columnIndex + 1]) {
                combinedColSpanWidth += column.width;
                delete row.cells[column.index];
            } else if (colSpanCell) {
                cell = colSpanCell;
                delete row.cells[column.index];
                colSpanCell = null;
                cell.width = column.width + combinedColSpanWidth;
            } else {
                cell = row.cells[column.index];
                if (cell) {
                    colSpansLeft = cell.colSpan;
                    combinedColSpanWidth = 0;
                    if (cell.colSpan > 1) {
                        colSpanCell = cell;
                        combinedColSpanWidth += column.width;
                    } else {
                        cell.width = column.width + combinedColSpanWidth;
                    }
                }
            }
        }
    }
}

/**
 * Expand rowspan cells and drop covered cells.
 * @param {Object} table - table model
 * @returns {void}
 */
function applyRowSpans(table) {
    var rowSpanCells = {};
    var colRowSpansLeft = 1;
    var all = table.allRows();
    var rowIndex;
    var row;
    var columnIndex;
    var column;
    var data;
    var cell;
    var remaining;
    var left;
    for (rowIndex = 0; rowIndex < all.length; rowIndex += 1) {
        row = all[rowIndex];
        for (columnIndex = 0; columnIndex < table.columns.length; columnIndex += 1) {
            column = table.columns[columnIndex];
            data = rowSpanCells[column.index];
            if (colRowSpansLeft > 1) {
                colRowSpansLeft -= 1;
                delete row.cells[column.index];
            } else if (data) {
                data.cell.height += row.height;
                colRowSpansLeft = data.cell.colSpan;
                delete row.cells[column.index];
                data.left -= 1;
                if (data.left <= 1) {
                    delete rowSpanCells[column.index];
                }
            } else {
                cell = row.cells[column.index];
                if (cell) {
                    cell.height = row.height;
                    if (cell.rowSpan > 1) {
                        remaining = all.length - rowIndex;
                        left = cell.rowSpan > remaining ? remaining : cell.rowSpan;
                        rowSpanCells[column.index] = { cell: cell, left: left, row: row };
                    }
                }
            }
        }
    }
}

/**
 * Wrap or ellipsize cell text and set row heights.
 * @param {Object} table - table model
 * @param {Object} doc - document handler
 * @returns {void}
 */
function fitContent(table, doc) {
    var rowSpanHeight = { count: 0, height: 0 };
    var rows = table.allRows();
    var rowIndex;
    var columnIndex;
    var row;
    var column;
    var cell;
    var textSpace;
    var realContentHeight;
    for (rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
        row = rows[rowIndex];
        for (columnIndex = 0; columnIndex < table.columns.length; columnIndex += 1) {
            column = table.columns[columnIndex];
            cell = row.cells[column.index];
            if (cell) {
                doc.applyStyles(cell.styles, true);
                textSpace = cell.width - cell.padding('horizontal');
                if (cell.styles.overflow === 'linebreak') {
                    cell.text = doc.splitTextToSize(
                        cell.text,
                        textSpace + (1 / doc.scaleFactor()),
                        { fontSize: cell.styles.fontSize }
                    );
                } else if (cell.styles.overflow === 'ellipsize') {
                    cell.text = ellipsize(cell.text, textSpace, cell.styles, doc, '...');
                } else if (cell.styles.overflow === 'hidden') {
                    cell.text = ellipsize(cell.text, textSpace, cell.styles, doc, '');
                } else if (typeof cell.styles.overflow === 'function') {
                    cell.text = cell.styles.overflow(cell.text, textSpace);
                }

                cell.contentHeight = cell.getContentHeight(doc.scaleFactor());
                realContentHeight = cell.contentHeight / cell.rowSpan;
                if (cell.rowSpan > 1
                    && rowSpanHeight.count * rowSpanHeight.height < realContentHeight * cell.rowSpan) {
                    rowSpanHeight = { height: realContentHeight, count: cell.rowSpan };
                } else if (rowSpanHeight && rowSpanHeight.count > 0) {
                    if (rowSpanHeight.height > realContentHeight) {
                        realContentHeight = rowSpanHeight.height;
                    }
                }
                if (realContentHeight > row.height) {
                    row.height = realContentHeight;
                }
            }
        }
        rowSpanHeight.count -= 1;
    }
}

/**
 * Compute final column widths and cell sizes.
 * @param {Object} doc - document handler
 * @param {Object} table - table model
 * @returns {void}
 */
function calculateWidths(doc, table) {
    var resizableColumns = [];
    var initialTableWidth = 0;
    var index;
    var column;
    var customWidth;
    var resizeWidth;
    calculate(doc, table);

    for (index = 0; index < table.columns.length; index += 1) {
        column = table.columns[index];
        customWidth = column.getMaxCustomCellWidth(table);
        if (customWidth) {
            column.width = customWidth;
        } else {
            column.width = column.wrappedWidth;
            resizableColumns.push(column);
        }
        initialTableWidth += column.width;
    }

    resizeWidth = table.getWidth(doc.pageSize().width) - initialTableWidth;

    if (resizeWidth) {
        resizeWidth = resizeColumns(resizableColumns, resizeWidth, function (col) {
            return Math.max(col.minReadableWidth, col.minWidth);
        });
    }

    if (resizeWidth) {
        resizeWidth = resizeColumns(resizableColumns, resizeWidth, function (col) {
            return col.minWidth;
        });
    }

    resizeWidth = Math.abs(resizeWidth);
    if (resizeWidth > 0.1 / doc.scaleFactor()) {
        resizeWidth = resizeWidth < 1 ? resizeWidth : Math.round(resizeWidth);
        warn('Of the table content, ' + resizeWidth + ' units width could not fit page');
    }

    applyColSpans(table);
    fitContent(table, doc);
    applyRowSpans(table);
}

/**
 * Build a table model from parsed input.
 * @param {Object} jsPDFDoc - jsPDF document
 * @param {Object} input - parsed input
 * @returns {Object} table
 */
function createTable(jsPDFDoc, input) {
    var doc = new DocHandler(jsPDFDoc);
    var content = parseContent(input, doc.scaleFactor());
    var table = new models.Table(input, content);
    calculateWidths(doc, table);
    doc.applyStyles(doc.userStyles);
    return table;
}

module.exports = {
    createTable: createTable,
    resizeColumns: resizeColumns,
    ellipsize: ellipsize,
    defaultStyles: defaultStyles,
    getTheme: getTheme,
    FONT_ROW_RATIO: FONT_ROW_RATIO
};
