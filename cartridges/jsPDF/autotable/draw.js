'use strict';

/**
 * Table drawing and page breaks for AutoTable 3.5.6.
 * Copyright (c) 2014 Simon Bengtsson. MIT license. See LICENSE.
 */

var assign = require('./common').assign;
var isArray = require('./common').isArray;
var getFillStyle = require('./common').getFillStyle;
var addTableBorder = require('./common').addTableBorder;
var warn = require('./common').warn;
var DocHandler = require('./document');
var models = require('./models');

var FONT_ROW_RATIO = models.FONT_ROW_RATIO;

/**
 * Draw text with AutoTable alignment.
 * @param {string|Array<string>} text - text
 * @param {number} x - x
 * @param {number} y - y
 * @param {Object} styles - alignment styles
 * @param {Object} doc - jsPDF document
 * @returns {Object} document
 */
function autoTableText(text, x, y, styles, doc) {
    var textStyles = styles || {};
    var k = doc.internal.scaleFactor;
    var fontSize = doc.internal.getFontSize() / k;
    var splitRegex = /\r\n|\r|\n/g;
    var splitText = '';
    var lineCount = 1;
    var alignSize;
    var iLine;
    var cursorY = y;
    var cursorX = x;

    if (textStyles.valign === 'middle'
        || textStyles.valign === 'bottom'
        || textStyles.halign === 'center'
        || textStyles.halign === 'right') {
        splitText = typeof text === 'string' ? text.split(splitRegex) : text;
        lineCount = splitText.length || 1;
    }

    cursorY += fontSize * (2 - FONT_ROW_RATIO);

    if (textStyles.valign === 'middle') {
        cursorY -= (lineCount / 2) * fontSize * FONT_ROW_RATIO;
    } else if (textStyles.valign === 'bottom') {
        cursorY -= lineCount * fontSize * FONT_ROW_RATIO;
    }

    if (textStyles.halign === 'center' || textStyles.halign === 'right') {
        alignSize = fontSize;
        if (textStyles.halign === 'center') {
            alignSize *= 0.5;
        }

        if (splitText && lineCount >= 1) {
            for (iLine = 0; iLine < splitText.length; iLine += 1) {
                doc.text(
                    splitText[iLine],
                    cursorX - (doc.getStringUnitWidth(splitText[iLine]) * alignSize),
                    cursorY
                );
                cursorY += fontSize * FONT_ROW_RATIO;
            }
            return doc;
        }
        cursorX -= doc.getStringUnitWidth(text) * alignSize;
    }

    if (textStyles.halign === 'justify') {
        doc.text(text, cursorX, cursorY, {
            maxWidth: textStyles.maxWidth || 100,
            align: 'justify'
        });
    } else {
        doc.text(text, cursorX, cursorY);
    }

    return doc;
}

/**
 * Move to the next page, adding one when needed.
 * @param {Object} doc - document handler
 * @returns {void}
 */
function nextPage(doc) {
    var current = doc.pageNumber();
    var newCurrent;
    doc.setPage(current + 1);
    newCurrent = doc.pageNumber();
    if (newCurrent === current) {
        doc.addPage();
    }
}

/**
 * How many text lines of a cell fit in the remaining page space.
 * @param {Object} cell - cell
 * @param {number} remainingPageSpace - remaining height
 * @param {Object} doc - document handler
 * @returns {number} line count
 */
function getRemainingLineCount(cell, remainingPageSpace, doc) {
    var fontHeight = (cell.styles.fontSize / doc.scaleFactor()) * FONT_ROW_RATIO;
    var vPadding = cell.padding('vertical');
    var remainingLines = Math.floor((remainingPageSpace - vPadding) / fontHeight);
    return Math.max(0, remainingLines);
}

/**
 * Remaining height on the current page for body rows.
 * @param {Object} doc - document handler
 * @param {Object} table - table
 * @param {boolean} isLastRow - true for the last body row
 * @param {Object} cursor - cursor
 * @returns {number} remaining space
 */
function getRemainingPageSpace(doc, table, isLastRow, cursor) {
    var bottomContentHeight = table.settings.margin.bottom;
    var showFoot = table.settings.showFoot;
    if (showFoot === 'everyPage' || (showFoot === 'lastPage' && isLastRow)) {
        bottomContentHeight += table.getFootHeight(table.columns);
    }
    return doc.pageSize().height - cursor.y - bottomContentHeight;
}

/**
 * Draw one row of cells.
 * @param {Object} doc - document handler
 * @param {Object} table - table
 * @param {Object} row - row
 * @param {Object} cursor - cursor
 * @returns {void}
 */
function printRow(doc, table, row, cursor) {
    var pos = cursor;
    var columnIndex;
    var column;
    var cell;
    var result;
    var cellStyles;
    var fillStyle;
    var textPos;
    pos.x = table.settings.margin.left;

    for (columnIndex = 0; columnIndex < table.columns.length; columnIndex += 1) {
        column = table.columns[columnIndex];
        cell = row.cells[column.index];
        if (!cell) {
            pos.x += column.width;
        } else {
            doc.applyStyles(cell.styles);
            cell.x = pos.x;
            cell.y = pos.y;

            result = table.callCellHooks(
                doc,
                table.hooks.willDrawCell,
                cell,
                row,
                column,
                pos
            );
            if (result === false) {
                pos.x += column.width;
            } else {
                cellStyles = cell.styles;
                fillStyle = getFillStyle(cellStyles.lineWidth, cellStyles.fillColor);
                if (fillStyle) {
                    doc.rect(cell.x, pos.y, cell.width, cell.height, fillStyle);
                }
                textPos = cell.getTextPos();
                autoTableText(
                    cell.text,
                    textPos.x,
                    textPos.y,
                    {
                        halign: cell.styles.halign,
                        valign: cell.styles.valign,
                        maxWidth: Math.ceil(
                            cell.width - cell.padding('left') - cell.padding('right')
                        )
                    },
                    doc.getDocument()
                );

                table.callCellHooks(doc, table.hooks.didDrawCell, cell, row, column, pos);
                pos.x += column.width;
            }
        }
    }

    pos.y += row.height;
}

/**
 * Finish the current page fragment and start the next page.
 * @param {Object} doc - document handler
 * @param {Object} table - table
 * @param {Object} startPos - fragment origin
 * @param {Object} cursor - cursor
 * @returns {void}
 */
function addPage(doc, table, startPos, cursor) {
    var currentTable = table;
    var pos = cursor;
    var margin = currentTable.settings.margin;
    var index;
    doc.applyStyles(doc.userStyles);
    if (currentTable.settings.showFoot === 'everyPage') {
        for (index = 0; index < currentTable.foot.length; index += 1) {
            printRow(doc, currentTable, currentTable.foot[index], pos);
        }
    }

    currentTable.callEndPageHooks(doc, pos);
    addTableBorder(doc, currentTable, startPos, pos);
    nextPage(doc);
    currentTable.pageNumber += 1;
    currentTable.pageCount += 1;
    pos.x = margin.left;
    pos.y = margin.top;

    if (currentTable.settings.showHead === 'everyPage') {
        for (index = 0; index < currentTable.head.length; index += 1) {
            printRow(doc, currentTable, currentTable.head[index], pos);
        }
    }
}

/**
 * Split a row so the first part fits the remaining page space.
 * @param {Object} row - row
 * @param {number} remainingPageSpace - remaining height
 * @param {Object} table - table
 * @param {Object} doc - document handler
 * @returns {Object} remainder row
 */
function modifyRowToFit(row, remainingPageSpace, table, doc) {
    var cells = {};
    var rowHeight = 0;
    var columnIndex;
    var column;
    var cell;
    var remainderCell;
    var remainingLineCount;
    var scaleFactor;
    var currentRow = row;
    currentRow.spansMultiplePages = true;

    for (columnIndex = 0; columnIndex < table.columns.length; columnIndex += 1) {
        column = table.columns[columnIndex];
        cell = currentRow.cells[column.index];
        if (cell) {
            if (!isArray(cell.text)) {
                cell.text = [cell.text];
            }

            remainderCell = new models.Cell(cell.raw, cell.styles, cell.section);
            remainderCell = assign(remainderCell, cell);
            remainderCell.text = [];

            remainingLineCount = getRemainingLineCount(cell, remainingPageSpace, doc);
            if (cell.text.length > remainingLineCount) {
                remainderCell.text = cell.text.splice(remainingLineCount, cell.text.length);
            }

            scaleFactor = doc.scaleFactor();
            cell.contentHeight = cell.getContentHeight(scaleFactor);

            if (cell.contentHeight >= remainingPageSpace) {
                cell.contentHeight = remainingPageSpace;
                remainderCell.styles.minCellHeight -= remainingPageSpace;
            }
            if (cell.contentHeight > currentRow.height) {
                currentRow.height = cell.contentHeight;
            }

            remainderCell.contentHeight = remainderCell.getContentHeight(scaleFactor);
            if (remainderCell.contentHeight > rowHeight) {
                rowHeight = remainderCell.contentHeight;
            }

            cells[column.index] = remainderCell;
        }
    }

    remainderCell = new models.Row(currentRow.raw, -1, currentRow.section, cells, true);
    remainderCell.height = rowHeight;

    for (columnIndex = 0; columnIndex < table.columns.length; columnIndex += 1) {
        column = table.columns[columnIndex];
        cell = remainderCell.cells[column.index];
        if (cell) {
            cell.height = remainderCell.height;
        }
        cell = currentRow.cells[column.index];
        if (cell) {
            cell.height = currentRow.height;
        }
    }

    return remainderCell;
}

/**
 * Decide whether a row that does not fully fit should still start on this page.
 * @param {Object} doc - document handler
 * @param {Object} row - row
 * @param {number} remainingPageSpace - remaining height
 * @param {Object} table - table
 * @returns {boolean} true to print part of the row here
 */
function shouldPrintOnCurrentPage(doc, row, remainingPageSpace, table) {
    var pageHeight = doc.pageSize().height;
    var margin = table.settings.margin;
    var marginHeight = margin.top + margin.bottom;
    var maxRowHeight = pageHeight - marginHeight;
    var minRowHeight;
    var minRowFits;
    var rowHasRowSpanCell;
    var rowHigherThanPage;
    if (row.section === 'body') {
        maxRowHeight -= table.getHeadHeight(table.columns) + table.getFootHeight(table.columns);
    }

    minRowHeight = row.getMinimumRowHeight(table.columns, doc);
    minRowFits = minRowHeight < remainingPageSpace;
    if (minRowHeight > maxRowHeight) {
        warn('Will not be able to print row ' + row.index + ' correctly since it\'s minimum height is larger than page height');
        return true;
    }

    if (!minRowFits) {
        return false;
    }

    rowHasRowSpanCell = row.hasRowSpan(table.columns);
    rowHigherThanPage = row.getMaxCellHeight(table.columns) > maxRowHeight;
    if (rowHigherThanPage) {
        if (rowHasRowSpanCell) {
            warn('The content of row ' + row.index + ' will not be drawn correctly since drawing rows with a height larger than the page height and has cells with rowspans is not supported.');
        }
        return true;
    }

    if (rowHasRowSpanCell) {
        return false;
    }

    if (table.settings.rowPageBreak === 'avoid') {
        return false;
    }

    return true;
}

/**
 * Draw a body row, splitting or paging as needed.
 * @param {Object} doc - document handler
 * @param {Object} table - table
 * @param {Object} row - row
 * @param {boolean} isLastRow - last body row
 * @param {Object} startPos - fragment origin
 * @param {Object} cursor - cursor
 * @returns {void}
 */
function printFullRow(doc, table, row, isLastRow, startPos, cursor) {
    var remainingSpace = getRemainingPageSpace(doc, table, isLastRow, cursor);
    var remainderRow;
    if (row.canEntireRowFit(remainingSpace, table.columns)) {
        printRow(doc, table, row, cursor);
    } else if (shouldPrintOnCurrentPage(doc, row, remainingSpace, table)) {
        remainderRow = modifyRowToFit(row, remainingSpace, table, doc);
        printRow(doc, table, row, cursor);
        addPage(doc, table, startPos, cursor);
        printFullRow(doc, table, remainderRow, isLastRow, startPos, cursor);
    } else {
        addPage(doc, table, startPos, cursor);
        printFullRow(doc, table, row, isLastRow, startPos, cursor);
    }
}

/**
 * Draw the table onto the document.
 * @param {Object} jsPDFDoc - jsPDF document
 * @param {Object} table - table model
 * @returns {void}
 */
function drawTable(jsPDFDoc, table) {
    var settings = table.settings;
    var startY = settings.startY;
    var margin = settings.margin;
    var cursor = {
        x: margin.left,
        y: startY
    };
    var sectionsHeight = table.getHeadHeight(table.columns) + table.getFootHeight(table.columns);
    var minTableBottomPos = startY + margin.bottom + sectionsHeight;
    var rows;
    var tableHeight;
    var index;
    var doc = new DocHandler(jsPDFDoc);
    var startPos;
    var drawn;
    var pdf;

    if (settings.pageBreak === 'avoid') {
        rows = table.allRows();
        tableHeight = 0;
        for (index = 0; index < rows.length; index += 1) {
            tableHeight += rows[index].height;
        }
        minTableBottomPos += tableHeight;
    }
    if (settings.pageBreak === 'always'
        || (settings.startY != null && minTableBottomPos > doc.pageSize().height)) {
        nextPage(doc);
        cursor.y = margin.top;
    }
    startPos = assign({}, cursor);

    drawn = table;
    pdf = jsPDFDoc;
    drawn.startPageNumber = doc.pageNumber();

    doc.applyStyles(doc.userStyles);
    if (settings.showHead === 'firstPage' || settings.showHead === 'everyPage') {
        for (index = 0; index < table.head.length; index += 1) {
            printRow(doc, table, table.head[index], cursor);
        }
    }
    doc.applyStyles(doc.userStyles);
    for (index = 0; index < table.body.length; index += 1) {
        printFullRow(doc, table, table.body[index], index === table.body.length - 1, startPos, cursor);
    }
    doc.applyStyles(doc.userStyles);
    if (settings.showFoot === 'lastPage' || settings.showFoot === 'everyPage') {
        for (index = 0; index < table.foot.length; index += 1) {
            printRow(doc, table, table.foot[index], cursor);
        }
    }

    addTableBorder(doc, table, startPos, cursor);
    table.callEndPageHooks(doc, cursor);

    drawn.finalY = cursor.y;
    pdf.lastAutoTable = drawn;
    pdf.previousAutoTable = drawn;
    if (pdf.autoTable) {
        pdf.autoTable.previous = drawn;
    }

    doc.applyStyles(doc.userStyles);
}

module.exports = {
    drawTable: drawTable,
    autoTableText: autoTableText
};
