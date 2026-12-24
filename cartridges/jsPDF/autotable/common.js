'use strict';

/**
 * Shared helpers for the jsPDF AutoTable 3.5.6 port.
 * Copyright (c) 2014 Simon Bengtsson. MIT license. See LICENSE.
 */

/**
 * Log a recoverable AutoTable warning through the B2C logger when it exists.
 * @param {string} message - warning text
 * @returns {void}
 */
function warn(message) {
    try {
        require('dw/system/Logger').warn(String(message));
    } catch (ignore) {
        // Node verification has no dw logger.
    }
}

/**
 * Copy own enumerable properties from sources onto target.
 * @param {Object} target - destination object
 * @returns {Object} the target
 */
function assign(target) {
    var to;
    var index;
    var source;
    var key;
    var keys;
    var keyIndex;
    if (target == null) {
        throw new TypeError('Cannot convert undefined or null to object');
    }
    to = Object(target);
    for (index = 1; index < arguments.length; index += 1) {
        source = arguments[index];
        if (source != null) {
            keys = Object.keys(source);
            for (keyIndex = 0; keyIndex < keys.length; keyIndex += 1) {
                key = keys[keyIndex];
                to[key] = source[key];
            }
        }
    }
    return to;
}

/**
 * True when value is an array.
 * @param {*} value - candidate
 * @returns {boolean} whether value is an array
 */
function isArray(value) {
    return Object.prototype.toString.call(value) === '[object Array]';
}

/**
 * Measure the widest line of text under the given styles.
 * @param {string|Array<string>} text - cell text
 * @param {Object} styles - font styles
 * @param {Object} doc - document handler
 * @returns {number} width in document units
 */
function getStringWidth(text, styles, doc) {
    var textArr;
    var widest;
    var index;
    var width;
    doc.applyStyles(styles, true);
    textArr = isArray(text) ? text : [text];
    widest = 0;
    for (index = 0; index < textArr.length; index += 1) {
        width = doc.getTextWidth(textArr[index]);
        if (width > widest) {
            widest = width;
        }
    }
    return widest;
}

/**
 * PDF fill/stroke operator for a cell or table border.
 * @param {number} lineWidth - stroke width
 * @param {*} fillColor - fill color, or false for none
 * @returns {string|null} DF, S, F, or null
 */
function getFillStyle(lineWidth, fillColor) {
    var drawLine = lineWidth > 0;
    var drawBackground = fillColor || fillColor === 0;
    if (drawLine && drawBackground) {
        return 'DF';
    }
    if (drawLine) {
        return 'S';
    }
    if (drawBackground) {
        return 'F';
    }
    return null;
}

/**
 * Draw the outer table border for the current page fragment.
 * @param {Object} doc - document handler
 * @param {Object} table - table model
 * @param {Object} startPos - top-left of the fragment
 * @param {Object} cursor - current cursor
 * @returns {void}
 */
function addTableBorder(doc, table, startPos, cursor) {
    var lineWidth = table.settings.tableLineWidth;
    var lineColor = table.settings.tableLineColor;
    var fillStyle;
    doc.applyStyles({ lineWidth: lineWidth, lineColor: lineColor });
    fillStyle = getFillStyle(lineWidth, false);
    if (fillStyle) {
        doc.rect(
            startPos.x,
            startPos.y,
            table.getWidth(doc.pageSize().width),
            cursor.y - startPos.y,
            fillStyle
        );
    }
}

/**
 * Normalize a margin or padding value to top/right/bottom/left.
 * @param {*} value - number, array, or object
 * @param {number} defaultValue - fallback for missing sides
 * @returns {Object} spacing with top, right, bottom, left
 */
function parseSpacing(value, defaultValue) {
    var input = value;
    var left;
    var top;
    var right;
    var bottom;
    if (input == null) {
        input = defaultValue;
    }
    if (isArray(input)) {
        if (input.length >= 4) {
            return {
                top: input[0],
                right: input[1],
                bottom: input[2],
                left: input[3]
            };
        }
        if (input.length === 3) {
            return {
                top: input[0],
                right: input[1],
                bottom: input[2],
                left: input[1]
            };
        }
        if (input.length === 2) {
            return {
                top: input[0],
                right: input[1],
                bottom: input[0],
                left: input[1]
            };
        }
        if (input.length === 1) {
            input = input[0];
        } else {
            input = defaultValue;
        }
    }

    if (input && typeof input === 'object') {
        if (typeof input.vertical === 'number') {
            input.top = input.vertical;
            input.bottom = input.vertical;
        }
        if (typeof input.horizontal === 'number') {
            input.right = input.horizontal;
            input.left = input.horizontal;
        }
        left = typeof input.left === 'number' ? input.left : defaultValue;
        top = typeof input.top === 'number' ? input.top : defaultValue;
        right = typeof input.right === 'number' ? input.right : defaultValue;
        bottom = typeof input.bottom === 'number' ? input.bottom : defaultValue;
        return {
            left: left,
            top: top,
            right: right,
            bottom: bottom
        };
    }

    if (typeof input !== 'number') {
        input = defaultValue;
    }

    return {
        top: input,
        right: input,
        bottom: input,
        left: input
    };
}

module.exports = {
    warn: warn,
    assign: assign,
    isArray: isArray,
    getStringWidth: getStringWidth,
    getFillStyle: getFillStyle,
    addTableBorder: addTableBorder,
    parseSpacing: parseSpacing
};
