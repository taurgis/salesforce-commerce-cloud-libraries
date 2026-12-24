'use strict';

/*!
 * jsonpath-plus 11.3.0 path helpers, ported for Salesforce B2C Commerce Rhino.
 * https://github.com/JSONPath-Plus/JSONPath
 * MIT licensed. See LICENSE.
 *
 * Loaded on the first evaluate() or toPathArray / toPathString / toPointer call.
 */

var hasOwn = Object.prototype.hasOwnProperty;
var pathCache = {};

/**
 * Replace every occurrence of a string or global regex.
 * @param {string} value - input string
 * @param {string|RegExp} pattern - search value
 * @param {string|Function} replacement - replacement
 * @returns {string} rewritten string
 */
function replaceAll(value, pattern, replacement) {
    var flags;
    var globalPattern;
    if (typeof pattern === 'string') {
        return value.split(pattern).join(replacement);
    }
    flags = pattern.ignoreCase ? 'gi' : 'g';
    if (pattern.multiline) flags += 'm';
    globalPattern = new RegExp(pattern.source, flags);
    return value.replace(globalPattern, replacement);
}

/**
 * Convert a path array to a normalized JSONPath string.
 * @param {Array<string|number>} pathArr - path segments
 * @returns {string} normalized path
 */
function toPathString(pathArr) {
    var x = pathArr;
    var n = x.length;
    var p = '$';
    var i;
    var part;
    for (i = 1; i < n; i += 1) {
        part = x[i];
        if (!(/^(~|\^|@.*?\(\))$/).test(part)) {
            p += (/^[0-9*]+$/).test(part)
                ? ('[' + part + ']')
                : ("['" + String(part).replace(/['\\]/g, '\\$&') + "']");
        }
    }
    return p;
}

/**
 * Convert a path array to a JSON Pointer.
 * @param {Array<string|number>} pointer - path segments
 * @returns {string} JSON Pointer
 */
function toPointer(pointer) {
    var x = pointer;
    var n = x.length;
    var p = '';
    var i;
    for (i = 1; i < n; i += 1) {
        if (!(/^(~|\^|@.*?\(\))$/).test(x[i])) {
            p += '/' + x[i].toString().split('~').join('~0').split('/')
                .join('~1');
        }
    }
    return p;
}

/**
 * Convert a JSONPath string to a path array. The returned array is a copy.
 * @param {string} expr - path expression
 * @returns {Array<string>} path segments
 */
function toPathArray(expr) {
    var subx = [];
    var normalized;
    var exprList;
    var cached;
    if (hasOwn.call(pathCache, expr)) {
        return pathCache[expr].concat();
    }
    normalized = expr;
    normalized = replaceAll(normalized, /@[\w$-]+\([^)]*\)/g, function (match) {
        return ';' + match + ';';
    });
    normalized = replaceAll(normalized, /[['](\??\(.*?\))[\]'](?!.\])/g, function ($0, $1) {
        subx.push($1);
        return '[#' + (subx.length - 1) + ']';
    });
    normalized = replaceAll(
        normalized,
        /\[\s*((?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")(?:\s*,\s*(?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"))*)\s*\]/g,
        function ($0, $1) {
            if (!(/[,\\]/).test($1)) {
                return $0;
            }
            subx.push($1);
            return '[#' + (subx.length - 1) + ']';
        }
    );
    normalized = replaceAll(normalized, /\[['"]([^'\]]*)['"]\]/g, function ($0, prop) {
        return "['" + prop
            .split('.').join('%@%')
            .split('~').join('%%@@%%')
            + "']";
    });
    normalized = replaceAll(normalized, '~', ';~;');
    normalized = replaceAll(normalized, /['"]?\.['"]?(?![^[]*\])|\[['"]?/g, ';');
    normalized = replaceAll(normalized, '%@%', '.');
    normalized = replaceAll(normalized, '%%@@%%', '~');
    normalized = replaceAll(normalized, /(?:;)?(\^+)(?:;)?/g, function ($0, ups) {
        return ';' + ups.split('').join(';') + ';';
    });
    normalized = replaceAll(normalized, /;;;|;;/g, ';..;');
    normalized = replaceAll(normalized, /;$|'?\]|'$/g, '');

    exprList = normalized.split(';').map(function (exp) {
        var match = exp.match(/#(\d+)/);
        return !match || !match[1] ? exp : subx[Number(match[1])];
    });
    pathCache[expr] = exprList;
    cached = pathCache[expr];
    return cached.concat();
}

/**
 * Drop cached parsed paths.
 * @returns {void}
 */
function clearPathCache() {
    pathCache = {};
}

module.exports = {
    toPathArray: toPathArray,
    toPathString: toPathString,
    toPointer: toPointer,
    clearPathCache: clearPathCache
};
