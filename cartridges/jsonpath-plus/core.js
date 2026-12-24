'use strict';

/*!
 * jsonpath-plus 11.3.0 core evaluator, ported for Salesforce B2C Commerce Rhino.
 * https://github.com/JSONPath-Plus/JSONPath
 * MIT licensed. See LICENSE.
 *
 * Path helpers load on first evaluate. The safe evaluator loads on the first
 * filter or script expression. eval "native" is rejected on this port.
 */

var hasOwn = Object.prototype.hasOwnProperty;
var pathModule;
var safeEvalModule;
var scriptCache = {};
var sandboxPrefix = '_';

/**
 * Build a sandbox key such as the rewritten current-value name.
 * @param {string} name - suffix after the dollar sign
 * @returns {string} sandbox key
 */
function sandboxKey(name) {
    return sandboxPrefix + '$_' + name;
}

/**
 * Load path helpers once.
 * @returns {Object} path helpers
 */
function loadPath() {
    if (!pathModule) {
        pathModule = require('./path.js');
    }
    return pathModule;
}

/**
 * Load the safe evaluator once.
 * @returns {Object} safe evaluator exports
 */
function loadSafeEval() {
    if (!safeEvalModule) {
        safeEvalModule = require('./safe-eval.js');
    }
    return safeEvalModule;
}

/**
 * Whether Number.isFinite would accept the value. Rhino may lack Number.isFinite.
 * @param {*} value - candidate
 * @returns {boolean} true for a finite number
 */
function isFiniteNumber(value) {
    return typeof value === 'number' && isFinite(value);
}

/**
 * Object.prototype.toString tag without the wrapper text.
 * @param {*} val - value
 * @returns {string} tag
 */
function toStringTag(val) {
    return Object.prototype.toString.call(val).slice(8, -1);
}

/**
 * Copy an array and append one item.
 * @param {Array} arr - source
 * @param {*} item - item
 * @returns {Array} copy
 */
function pushCopy(arr, item) {
    var copy = arr.slice();
    copy.push(item);
    return copy;
}

/**
 * Copy an array and prepend one item.
 * @param {*} item - item
 * @param {Array} arr - source
 * @returns {Array} copy
 */
function unshiftCopy(item, arr) {
    var copy = arr.slice();
    copy.unshift(item);
    return copy;
}

/**
 * Whether a character can start or continue a JavaScript identifier.
 * @param {string} ch - character
 * @returns {boolean} true for identifier chars
 */
function isIdentChar(ch) {
    return (/[\w$]/).test(ch);
}

/**
 * Whether a slash at this position starts a regex literal rather than division.
 * @param {string} code - expression
 * @param {number} index - slash index
 * @returns {boolean} true when a regex is expected
 */
function regexAllowed(code, index) {
    var i = index - 1;
    var ch;
    while (i >= 0 && (code.charAt(i) === ' ' || code.charAt(i) === '\t' || code.charAt(i) === '\n' || code.charAt(i) === '\r')) {
        i -= 1;
    }
    if (i < 0) return true;
    ch = code.charAt(i);
    return '([,=:!|&?{};+-*%<>~^'.indexOf(ch) !== -1;
}

/**
 * Skip a quoted string, returning the index after the closing quote.
 * @param {string} code - expression
 * @param {number} start - opening quote index
 * @returns {number} index after the string
 */
function skipString(code, start) {
    var quote = code.charAt(start);
    var i = start + 1;
    while (i < code.length) {
        if (code.charAt(i) === '\\') {
            i += 2;
        } else if (code.charAt(i) === quote) {
            return i + 1;
        } else {
            i += 1;
        }
    }
    return code.length;
}

/**
 * Skip a regex literal, returning the index after flags.
 * @param {string} code - expression
 * @param {number} start - slash index
 * @returns {number} index after the regex
 */
function skipRegex(code, start) {
    var i = start + 1;
    var inClass = false;
    while (i < code.length) {
        if (code.charAt(i) === '\\') {
            i += 2;
        } else if (code.charAt(i) === '[') {
            inClass = true;
            i += 1;
        } else if (code.charAt(i) === ']' && inClass) {
            inClass = false;
            i += 1;
        } else if (code.charAt(i) === '/' && !inClass) {
            i += 1;
            while (i < code.length && (/[A-Za-z0-9]/).test(code.charAt(i))) {
                i += 1;
            }
            return i;
        } else {
            i += 1;
        }
    }
    return code.length;
}

/**
 * Rewrite @, @root, @parent, @property, @parentProperty, and @path outside
 * string and regex literals.
 * @param {string} code - filter expression
 * @returns {string} rewritten expression
 */
function rewriteAtSigns(code) {
    var out = '';
    var i = 0;
    var ch;
    var name;
    var names = ['parentProperty', 'parent', 'property', 'root', 'path'];
    var n;
    var matched;
    while (i < code.length) {
        ch = code.charAt(i);
        if (ch === '\'' || ch === '"') {
            n = skipString(code, i);
            out += code.slice(i, n);
            i = n;
        } else if (ch === '/' && regexAllowed(code, i)) {
            n = skipRegex(code, i);
            out += code.slice(i, n);
            i = n;
        } else if (ch === '@') {
            matched = false;
            for (n = 0; n < names.length; n += 1) {
                name = names[n];
                if (code.slice(i + 1, i + 1 + name.length) === name
                    && !isIdentChar(code.charAt(i + 1 + name.length))) {
                    out += sandboxKey(name);
                    i += 1 + name.length;
                    matched = true;
                    break;
                }
            }
            if (!matched) {
                if (!isIdentChar(code.charAt(i + 1))) {
                    out += sandboxKey('v');
                    i += 1;
                } else {
                    out += '@';
                    i += 1;
                }
            }
        } else {
            out += ch;
            i += 1;
        }
    }
    return out;
}

/**
 * Default @other() handler.
 * @returns {void}
 */
function defaultOtherTypeCallback() {
    throw new TypeError(
        'You must supply an otherTypeCallback callback option '
        + 'with the @other() operator.'
    );
}

/**
 * Native eval is not available on this Rhino port.
 * @constructor
 */
function NativeScript() {
    throw new Error('eval "native" is not available on SFCC Rhino; use eval "safe"');
}

/**
 * JSONPath evaluator instance.
 * @param {Object|string} opts - options object or path
 * @param {*} expr - path or json, depending on the call form
 * @param {*} obj - json or callback
 * @param {Function} callback - result callback
 * @param {Function} otherTypeCallback - @other() callback
 * @constructor
 */
function JSONPathClass(opts, expr, obj, callback, otherTypeCallback) {
    var optObj;
    var args;
    var ret;
    var err;
    var options = opts;
    var pathExpr = expr;
    var jsonObj = obj;
    var cb = callback;
    var otherCb = otherTypeCallback;

    if (typeof options === 'string') {
        otherCb = cb;
        cb = jsonObj;
        jsonObj = pathExpr;
        pathExpr = options;
        options = null;
    }
    optObj = options && typeof options === 'object';
    if (!options || typeof options !== 'object') {
        options = {};
    }

    this.currResultType = undefined;
    this.currEval = undefined;
    this.currOtherTypeCallback = undefined;
    this.currCustomTypes = undefined;
    this.currSandbox = undefined;
    this.hasParentSelector = false;

    this.json = options.json || jsonObj;
    this.path = options.path || pathExpr;
    this.resultType = options.resultType || 'value';
    this.flatten = hasOwn.call(options, 'flatten') && options.flatten;
    this.wrap = !hasOwn.call(options, 'wrap') || options.wrap;
    this.sandbox = options.sandbox || {};
    this.eval = options.eval === undefined ? 'safe' : options.eval;
    this.ignoreEvalErrors = (typeof options.ignoreEvalErrors !== 'undefined') && options.ignoreEvalErrors;
    this.parent = hasOwn.call(options, 'parent') ? options.parent : null;
    this.parentProperty = hasOwn.call(options, 'parentProperty') ? options.parentProperty : null;
    this.callback = options.callback || cb || null;
    this.otherTypeCallback = options.otherTypeCallback || otherCb || defaultOtherTypeCallback;
    this.customTypes = options.customTypes || {};

    if (options.autostart === false) {
        return undefined;
    }

    args = {
        path: (optObj ? options.path : pathExpr)
    };
    if (!optObj && jsonObj !== undefined) {
        args.json = jsonObj;
    } else if ('json' in options) {
        args.json = options.json;
    }
    ret = this.evaluate(args);
    if (!ret || typeof ret !== 'object') {
        err = new Error(
            'JSONPath should not be called with "new" (it '
            + 'prevents return of (unwrapped) scalar values)'
        );
        err.value = ret;
        throw err;
    }
    return ret;
}

/**
 * Preferred payload for the current resultType.
 * @param {Object} ea - trace result
 * @returns {*} preferred output
 */
JSONPathClass.prototype.getPreferredOutput = function (ea) {
    var resultType = this.currResultType;
    var pathHelpers = loadPath();
    var path;
    var pathArray;
    var result = ea;
    if (resultType === 'all') {
        path = Array.isArray(result.path) ? result.path : pathHelpers.toPathArray(result.path);
        result.pointer = pathHelpers.toPointer(path);
        result.path = typeof result.path === 'string' ? result.path : pathHelpers.toPathString(result.path);
        return result;
    }
    if (resultType === 'value' || resultType === 'parent' || resultType === 'parentProperty') {
        return ea[resultType];
    }
    if (resultType === 'path') {
        if (typeof ea.path === 'string') {
            return ea.path;
        }
        return pathHelpers.toPathString(ea.path);
    }
    if (resultType === 'pointer') {
        pathArray = Array.isArray(ea.path) ? ea.path : pathHelpers.toPathArray(ea.path);
        return pathHelpers.toPointer(pathArray);
    }
    throw new TypeError('Unknown result type');
};

/**
 * Invoke the result callback when one is set.
 * @param {Object} fullRetObj - full result
 * @param {Function} callback - callback
 * @param {string} type - value or property
 * @returns {void}
 */
JSONPathClass.prototype.handleCallback = function (fullRetObj, callback, type) {
    var preferredOutput;
    if (!callback) {
        return;
    }
    preferredOutput = this.getPreferredOutput(fullRetObj);
    if (Array.isArray(fullRetObj.path)) {
        callback(preferredOutput, type, {
            path: loadPath().toPathString(fullRetObj.path),
            value: fullRetObj.value,
            parent: fullRetObj.parent,
            parentProperty: fullRetObj.parentProperty,
            hasArrExpr: fullRetObj.hasArrExpr
        });
        return;
    }
    callback(preferredOutput, type, fullRetObj);
};

/**
 * Walk array indexes or object keys.
 * @param {*} val - current value
 * @param {Function} f - visitor
 * @returns {void}
 */
JSONPathClass.prototype.walk = function (val, f) {
    var n;
    var i;
    var keys;
    if (Array.isArray(val)) {
        n = val.length;
        for (i = 0; i < n; i += 1) {
            f(i);
        }
    } else if (val && typeof val === 'object') {
        keys = Object.keys(val);
        for (i = 0; i < keys.length; i += 1) {
            f(keys[i]);
        }
    }
};

/**
 * Evaluate a slice selector.
 * @param {string} loc - slice text
 * @param {Array} expr - remaining expression
 * @param {*} val - current value
 * @param {Array} path - current path
 * @param {*} parent - parent value
 * @param {*} parentPropName - parent property
 * @param {Function} callback - callback
 * @returns {Array|undefined} matches
 */
JSONPathClass.prototype.sliceValue = function (loc, expr, val, path, parent, parentPropName, callback) {
    var len;
    var parts;
    var step;
    var ret = [];
    var start;
    var end;
    var from;
    var to;
    var i;
    var tmp;
    var tmpArray;
    var t;
    var self = this;
    /**
     * Convert a negative index into a positive one.
     * @param {number} index - possibly negative index
     * @returns {number} normalized index
     */
    function normalize(index) {
        return index < 0 ? index + len : index;
    }
    if (!Array.isArray(val)) {
        return undefined;
    }
    len = val.length;
    parts = loc.split(':');
    step = parts[2] ? Number(parts[2]) : 1;
    if (step === 0) {
        return ret;
    }
    if (!parts[0]) {
        start = normalize(step > 0 ? 0 : len - 1);
    } else {
        start = normalize(Number(parts[0]));
    }
    if (!parts[1]) {
        end = normalize(step > 0 ? len : -len - 1);
    } else {
        end = normalize(Number(parts[1]));
    }
    if (step > 0) {
        from = Math.min(Math.max(start, 0), len);
        to = Math.min(Math.max(end, 0), len);
    } else {
        from = Math.min(Math.max(start, -1), len - 1);
        to = Math.min(Math.max(end, -1), len - 1);
    }
    for (i = from; step > 0 ? i < to : i > to; i += step) {
        tmp = self.trace(
            unshiftCopy(i, expr),
            val,
            path,
            parent,
            parentPropName,
            callback,
            true
        );
        tmpArray = Array.isArray(tmp) ? tmp : [tmp];
        for (t = 0; t < tmpArray.length; t += 1) {
            ret.push(tmpArray[t]);
        }
    }
    return ret;
};

/**
 * Compile or reuse a script for the current eval mode.
 * @param {string} script - rewritten expression
 * @returns {Object} script with runInNewContext
 */
JSONPathClass.prototype.compileScript = function (script) {
    var evalType = this.currEval;
    var CurrEval;
    var evalFunc;
    if (evalType === 'safe' || evalType === true || evalType === undefined) {
        return new this.safeVm.Script(script);
    }
    if (evalType === 'native') {
        return new NativeScript(script);
    }
    if (
        typeof evalType === 'function'
        && evalType.prototype
        && hasOwn.call(evalType.prototype, 'runInNewContext')
    ) {
        CurrEval = evalType;
        return new CurrEval(script);
    }
    if (typeof evalType === 'function') {
        evalFunc = evalType;
        return {
            /**
             * Run a caller-supplied eval callback.
             * @param {Object} context - sandbox
             * @returns {*} result
             */
            runInNewContext: function (context) {
                return evalFunc(script, context);
            }
        };
    }
    throw new TypeError('Unknown "eval" property "' + this.currEval + '"');
};

/**
 * Evaluate a filter or script expression.
 * @param {string} code - expression
 * @param {*} current - current value
 * @param {string|number} currentName - current property
 * @param {Array} path - path to the parent
 * @param {*} parent - parent value
 * @param {*} parentPropName - parent property
 * @returns {*} result
 */
JSONPathClass.prototype.evalExpression = function (code, current, currentName, path, parent, parentPropName) {
    var containsPath;
    var scriptCacheKey;
    var script;
    var error;
    if (this.currSandbox) {
        this.currSandbox[sandboxKey('parentProperty')] = parentPropName;
        this.currSandbox[sandboxKey('parent')] = parent;
        this.currSandbox[sandboxKey('property')] = currentName;
        this.currSandbox[sandboxKey('root')] = this.json;
        this.currSandbox[sandboxKey('v')] = current;
    }

    containsPath = code.indexOf('@path') !== -1;
    if (containsPath) {
        if (!this.currSandbox) this.currSandbox = {};
        this.currSandbox[sandboxKey('path')] = loadPath().toPathString(path.concat([currentName]));
    }

    scriptCacheKey = this.currEval + 'Script:' + code;
    if (!hasOwn.call(scriptCache, scriptCacheKey)) {
        script = rewriteAtSigns(code);
        scriptCache[scriptCacheKey] = this.compileScript(script);
    }

    try {
        return scriptCache[scriptCacheKey].runInNewContext(this.currSandbox);
    } catch (e) {
        if (this.ignoreEvalErrors) {
            return false;
        }
        error = e;
        throw new Error('jsonPath: ' + error.message + ': ' + code);
    }
};

/**
 * Parse quoted union members from a path segment.
 * @param {string} loc - segment
 * @returns {Array<string>} property names
 */
function quotedMembers(loc) {
    var members = [];
    var re = /'((?:\\.|[^'\\])*)'|"((?:\\.|[^"\\])*)"/g;
    var match;
    var prop;
    match = re.exec(loc);
    while (match) {
        prop = (match[1] !== undefined ? match[1] : match[2]).replace(/\\(['"\\])/g, '$1');
        members.push(prop);
        match = re.exec(loc);
    }
    return members;
}

/**
 * Trace one path through the JSON value.
 * @param {Array} expr - remaining segments
 * @param {*} val - current value
 * @param {Array} path - current path
 * @param {*} parent - parent value
 * @param {*} parentPropName - parent property
 * @param {Function} callback - callback
 * @param {boolean} hasArrExpr - whether an array expression was seen
 * @param {boolean} literalPriority - treat loc as a literal key first
 * @returns {Object|Array} trace result
 */
JSONPathClass.prototype.trace = function (expr, val, path, parent, parentPropName, callback, hasArrExpr, literalPriority) {
    var retObj;
    var loc;
    var x;
    var ret = [];
    var self = this;
    var sliceResult;
    var safeLoc;
    var nested;
    var evalResult;
    var exprToUse;
    var parenthIndex;
    var valueType;
    var lastParenth;
    var argRaw;
    var arg;
    var addType;
    var locProp;
    var members;
    var mIndex;
    var prop;
    var parts;
    var pIndex;
    var t;
    var rett;
    var pathToUse;
    var tmp;
    var tl;
    var tt;

    /**
     * Append one result or a list of results.
     * @param {Object|Array} elems - trace output
     * @returns {void}
     */
    function addRet(elems) {
        var i;
        if (Array.isArray(elems)) {
            for (i = 0; i < elems.length; i += 1) {
                ret.push(elems[i]);
            }
        } else {
            ret.push(elems);
        }
    }

    if (!expr.length) {
        retObj = {
            path: path,
            value: val,
            parent: parent,
            parentProperty: parentPropName,
            hasArrExpr: hasArrExpr
        };
        this.handleCallback(retObj, callback, 'value');
        return retObj;
    }

    loc = expr[0];
    x = expr.slice(1);

    if (val && (typeof loc !== 'string' || literalPriority)
        && hasOwn.call(val, loc)
    ) {
        addRet(this.trace(
            x,
            val[loc],
            pushCopy(path, loc),
            val,
            loc,
            callback,
            hasArrExpr
        ));
    } else if (loc === '*') {
        this.walk(val, function (m) {
            addRet(self.trace(x, val[m], pushCopy(path, m), val, m, callback, true, true));
        });
    } else if (loc === '..') {
        addRet(
            this.trace(x, val, path, parent, parentPropName, callback, hasArrExpr)
        );
        this.walk(val, function (m) {
            if (typeof val[m] === 'object') {
                addRet(self.trace(
                    expr.slice(),
                    val[m],
                    pushCopy(path, m),
                    val,
                    m,
                    callback,
                    true
                ));
            }
        });
    } else if (loc === '^') {
        this.hasParentSelector = true;
        return {
            path: path.slice(0, -1),
            expr: x,
            isParentSelector: true,
            value: undefined,
            parent: undefined,
            parentProperty: null
        };
    } else if (loc === '~') {
        retObj = {
            path: pushCopy(path, loc),
            value: parentPropName,
            parent: parent,
            parentProperty: null
        };
        this.handleCallback(retObj, callback, 'property');
        return retObj;
    } else if (loc === '$') {
        addRet(this.trace(x, val, path, null, null, callback, hasArrExpr));
    } else if ((/^(-?\d*):(-?\d*):?(-?\d*)$/).test(loc)) {
        sliceResult = this.sliceValue(loc, x, val, path, parent, parentPropName, callback);
        if (sliceResult) {
            addRet(sliceResult);
        }
    } else if (typeof loc === 'string' && loc.indexOf('?(') === 0) {
        if (this.currEval === false) {
            throw new Error(
                'Eval [?(expr)] prevented in JSONPath expression.'
            );
        }
        safeLoc = loc.replace(/^\?\((.*?)\)$/, '$1');
        nested = (/@.?([^?]*)[['](\??\(.*?\))(?!.\)\])[\]']/).exec(safeLoc);
        if (nested) {
            this.walk(val, function (m) {
                var npath = [nested[2]];
                var nvalue = nested[1]
                    ? loadSafeEval().getSafeProperty(val[m], nested[1])
                    : val[m];
                var filterResults = self.trace(npath, nvalue, path, parent, parentPropName, callback, true);
                var filterArray = Array.isArray(filterResults) ? filterResults : [filterResults];
                if (filterArray.length > 0) {
                    addRet(self.trace(x, val[m], pushCopy(path, m), val, m, callback, true));
                }
            });
        } else {
            this.walk(val, function (m) {
                if (self.evalExpression(safeLoc, val[m], m, path, parent, parentPropName)) {
                    addRet(self.trace(x, val[m], pushCopy(path, m), val, m, callback, true));
                }
            });
        }
    } else if (typeof loc === 'string' && loc.charAt(0) === '(') {
        if (this.currEval === false) {
            throw new Error(
                'Eval [(expr)] prevented in JSONPath expression.'
            );
        }
        evalResult = this.evalExpression(
            loc,
            val,
            path[path.length - 1],
            path.slice(0, -1),
            parent,
            parentPropName
        );
        exprToUse = evalResult !== undefined ? evalResult : '';
        addRet(this.trace(unshiftCopy(
            exprToUse,
            x
        ), val, path, parent, parentPropName, callback, hasArrExpr));
    } else if (typeof loc === 'string' && loc.charAt(0) === '@') {
        addType = false;
        parenthIndex = loc.indexOf('(');
        valueType = loc.slice(1, parenthIndex);
        lastParenth = loc.lastIndexOf(')');
        argRaw = loc.slice(parenthIndex + 1, lastParenth);
        arg = argRaw ? JSON.parse(argRaw) : undefined;
        if (valueType === 'scalar') {
            addType = !val
                || !(typeof val === 'object' || typeof val === 'function');
        } else if (valueType === 'boolean') {
            addType = typeof val === 'boolean';
        } else if (valueType === 'string') {
            addType = typeof val === 'string';
        } else if (valueType === 'undefined') {
            addType = typeof val === 'undefined';
        } else if (valueType === 'function') {
            addType = typeof val === 'function';
        } else if (valueType === 'integer') {
            addType = isFiniteNumber(val) && !(val % 1);
        } else if (valueType === 'number') {
            addType = isFiniteNumber(val);
        } else if (valueType === 'nonFinite') {
            addType = typeof val === 'number' && !isFinite(val);
        } else if (valueType === 'object') {
            addType = Boolean(val) && typeof val === 'object';
        } else if (valueType === 'array') {
            addType = Array.isArray(val);
        } else if (valueType === 'other') {
            addType = this.currOtherTypeCallback(val, path, parent, parentPropName, arg) || false;
        } else if (valueType === 'null') {
            addType = val === null;
        } else if (valueType === 'symbol') {
            addType = typeof val === 'symbol';
        } else if (valueType === 'BigInt') {
            addType = typeof val === 'bigint';
        } else if (valueType === 'Promise') {
            addType = toStringTag(val) === 'Promise';
        } else if (valueType === 'jsonReference') {
            addType = Boolean(val) && typeof val === 'object'
                && hasOwn.call(val, '$ref');
        } else if (this.currCustomTypes && hasOwn.call(this.currCustomTypes, valueType)) {
            addType = this.currCustomTypes[valueType](val, path, parent, parentPropName, arg) || false;
        } else {
            throw new TypeError('Unknown value type ' + valueType);
        }
        if (addType) {
            retObj = {
                path: path,
                value: val,
                parent: parent,
                parentProperty: parentPropName
            };
            this.handleCallback(retObj, callback, 'value');
            return retObj;
        }
    } else if (val && typeof loc === 'string' && loc.charAt(0) === String.fromCharCode(96)
        && hasOwn.call(val, loc.slice(1))
    ) {
        locProp = loc.slice(1);
        addRet(this.trace(
            x,
            val[locProp],
            pushCopy(path, locProp),
            val,
            locProp,
            callback,
            hasArrExpr,
            true
        ));
    } else if (typeof loc === 'string' && (loc.charAt(0) === '\'' || loc.charAt(0) === '"')) {
        members = quotedMembers(loc);
        for (mIndex = 0; mIndex < members.length; mIndex += 1) {
            prop = members[mIndex];
            if (val && hasOwn.call(val, prop)) {
                addRet(this.trace(
                    x,
                    val[prop],
                    pushCopy(path, prop),
                    val,
                    prop,
                    callback,
                    true
                ));
            }
        }
    } else if (typeof loc === 'string' && loc.indexOf(',') !== -1) {
        parts = loc.split(',');
        for (pIndex = 0; pIndex < parts.length; pIndex += 1) {
            addRet(this.trace(
                unshiftCopy(parts[pIndex], x),
                val,
                path,
                parent,
                parentPropName,
                callback,
                true
            ));
        }
    } else if (
        !literalPriority && val && hasOwn.call(val, loc)
    ) {
        addRet(
            this.trace(
                x,
                val[loc],
                pushCopy(path, loc),
                val,
                loc,
                callback,
                hasArrExpr,
                true
            )
        );
    }

    if (this.hasParentSelector) {
        for (t = 0; t < ret.length; t += 1) {
            rett = ret[t];
            if (rett && rett.isParentSelector) {
                exprToUse = rett.expr;
                pathToUse = rett.path;
                tmp = this.trace(
                    exprToUse,
                    val,
                    pathToUse,
                    parent,
                    parentPropName,
                    callback,
                    hasArrExpr
                );
                if (Array.isArray(tmp)) {
                    ret[t] = tmp[0];
                    tl = tmp.length;
                    for (tt = 1; tt < tl; tt += 1) {
                        t += 1;
                        ret.splice(t, 0, tmp[tt]);
                    }
                } else {
                    ret[t] = tmp;
                }
            }
        }
    }
    return ret;
};

/**
 * Evaluate a path against JSON.
 * @param {Array|Object|string} expr - path or options
 * @param {*} json - JSON value
 * @param {Function} callback - callback
 * @param {Function} otherTypeCallback - @other callback
 * @returns {*} results
 */
JSONPathClass.prototype.evaluate = function (expr, json, callback, otherTypeCallback) {
    var currParent = this.parent;
    var currParentProperty = this.parentProperty;
    var flatten = this.flatten;
    var wrap = this.wrap;
    var exprObj;
    var exprList;
    var traceResult;
    var result;
    var reduced;
    var i;
    var valOrPath;
    var pathHelpers = loadPath();
    var jsonValue = json;
    var exprValue = expr;
    var cb = callback;

    this.currResultType = this.resultType;
    this.currEval = this.eval;
    this.currSandbox = this.sandbox;
    if (!cb) cb = this.callback;
    this.currOtherTypeCallback = otherTypeCallback || this.otherTypeCallback;
    this.currCustomTypes = this.customTypes;

    if (exprValue && typeof exprValue === 'object' && !Array.isArray(exprValue)) {
        exprObj = exprValue;
        if (!exprObj.path && exprObj.path !== '') {
            throw new TypeError(
                'You must supply a "path" property when providing an '
                + 'object argument to JSONPath.evaluate().'
            );
        }
        if (!(hasOwn.call(exprObj, 'json'))) {
            throw new TypeError(
                'You must supply a "json" property when providing an '
                + 'object argument to JSONPath.evaluate().'
            );
        }
        jsonValue = exprObj.json;
        flatten = hasOwn.call(exprObj, 'flatten') ? exprObj.flatten : flatten;
        this.currResultType = hasOwn.call(exprObj, 'resultType') ? exprObj.resultType : this.currResultType;
        this.currSandbox = hasOwn.call(exprObj, 'sandbox') ? exprObj.sandbox : this.currSandbox;
        wrap = hasOwn.call(exprObj, 'wrap') ? exprObj.wrap : wrap;
        this.currEval = hasOwn.call(exprObj, 'eval') ? exprObj.eval : this.currEval;
        cb = hasOwn.call(exprObj, 'callback') ? exprObj.callback : cb;
        this.currOtherTypeCallback = hasOwn.call(exprObj, 'otherTypeCallback')
            ? exprObj.otherTypeCallback
            : this.currOtherTypeCallback;
        this.currCustomTypes = hasOwn.call(exprObj, 'customTypes')
            ? exprObj.customTypes
            : this.currCustomTypes;
        currParent = hasOwn.call(exprObj, 'parent') ? exprObj.parent : currParent;
        currParentProperty = hasOwn.call(exprObj, 'parentProperty')
            ? exprObj.parentProperty
            : currParentProperty;
        exprValue = exprObj.path;
    } else {
        if (!jsonValue) jsonValue = this.json;
        if (!exprValue) exprValue = this.path;
    }
    if (!currParent) currParent = null;
    if (!currParentProperty) currParentProperty = null;

    if (Array.isArray(exprValue)) {
        exprValue = pathHelpers.toPathString(exprValue);
    }
    if (!jsonValue || (!exprValue && exprValue !== '')) {
        return undefined;
    }

    exprList = pathHelpers.toPathArray(exprValue);
    if (exprList[0] === '$' && exprList.length > 1) {
        exprList.shift();
    }
    this.hasParentSelector = false;
    traceResult = this.trace(
        exprList,
        jsonValue,
        ['$'],
        currParent,
        currParentProperty,
        cb,
        undefined
    );

    result = (Array.isArray(traceResult) ? traceResult : [traceResult]).filter(function (ea) {
        return ea && !ea.isParentSelector;
    });

    if (!result.length) {
        return wrap ? [] : undefined;
    }
    if (!wrap && result.length === 1 && !result[0].hasArrExpr) {
        return this.getPreferredOutput(result[0]);
    }
    reduced = [];
    for (i = 0; i < result.length; i += 1) {
        valOrPath = this.getPreferredOutput(result[i]);
        if (flatten && Array.isArray(valOrPath)) {
            reduced = reduced.concat(valOrPath);
        } else {
            reduced.push(valOrPath);
        }
    }
    return reduced;
};

JSONPathClass.prototype.safeVm = {
    Script: null
};

JSONPathClass.prototype.vm = {
    Script: NativeScript
};

/**
 * Public JSONPath function. Returns query results, or an instance when autostart is false.
 * @param {Object|string} opts - options or path
 * @param {*} expr - path or json
 * @param {*} obj - json or callback
 * @param {Function} callback - callback
 * @param {Function} otherTypeCallback - @other callback
 * @returns {*} results or instance
 */
function JSONPath(opts, expr, obj, callback, otherTypeCallback) {
    var calledWithNew = this instanceof JSONPath;
    var err;
    try {
        if (opts && typeof opts === 'object') {
            return new JSONPathClass(opts);
        }
        return new JSONPathClass(opts, expr, obj, callback, otherTypeCallback);
    } catch (e) {
        err = e;
        if (calledWithNew) {
            throw err;
        }
        if (err && typeof err === 'object' && 'value' in err) {
            return err.value;
        }
        throw err;
    }
}

JSONPath.prototype = JSONPathClass.prototype;

/**
 * Clear parsed-path and compiled-script caches.
 * @returns {void}
 */
JSONPath.clearCache = function () {
    scriptCache = {};
    if (pathModule) {
        pathModule.clearPathCache();
    }
};

/**
 * Convert a path string to an array.
 * @param {string} expr - path
 * @returns {Array<string>} segments
 */
JSONPath.toPathArray = function (expr) {
    return loadPath().toPathArray(expr);
};

/**
 * Convert a path array to a string.
 * @param {Array} pathArr - segments
 * @returns {string} path
 */
JSONPath.toPathString = function (pathArr) {
    return loadPath().toPathString(pathArr);
};

/**
 * Convert a path array to a JSON Pointer.
 * @param {Array} pointer - segments
 * @returns {string} pointer
 */
JSONPath.toPointer = function (pointer) {
    return loadPath().toPointer(pointer);
};

/**
 * Attach the safe Script constructor after the evaluator loads.
 * @returns {Function} SafeScript
 */
function safeScript() {
    var Script = loadSafeEval().SafeScript;
    JSONPathClass.prototype.safeVm.Script = Script;
    return Script;
}

JSONPathClass.prototype.safeVm = {
    /**
     * Safe script constructor. Loads the evaluator on first use.
     * @param {string} expr - expression
     * @returns {Object} script
     */
    Script: function (expr) {
        return new (safeScript())(expr);
    }
};

var privatePrefix = '_';
JSONPathClass.prototype[privatePrefix + 'handleCallback'] = JSONPathClass.prototype.handleCallback;
JSONPathClass.prototype[privatePrefix + 'getPreferredOutput'] = JSONPathClass.prototype.getPreferredOutput;
JSONPathClass.prototype[privatePrefix + 'trace'] = JSONPathClass.prototype.trace;
JSONPathClass.prototype[privatePrefix + 'eval'] = JSONPathClass.prototype.evalExpression;

module.exports = {
    JSONPath: JSONPath,
    JSONPathClass: JSONPathClass
};
