'use strict';

/*!
 * fast-json-patch 3.2.0 core, helpers, and compare, ported for Salesforce B2C Commerce Rhino.
 * https://github.com/Starcounter-Jack/JSON-Patch
 * MIT licensed. See LICENSE.
 *
 * Helpers live in this file so applyPatch, applyOperation, validate, and compare
 * load with the entry and this core only.
 */

var hasOwnPropertyFn = Object.prototype.hasOwnProperty;
var GET_OP = '_get';
var applyOperation;
var validator;
var validate;

/**
 * Whether obj has an own property named key.
 * @param {*} obj - object to inspect
 * @param {string} key - property name
 * @returns {boolean} true when the property is own
 */
function hasOwn(obj, key) {
    return hasOwnPropertyFn.call(obj, key);
}

/**
 * Own keys of an object, or "0" … for an array.
 * @param {*} obj - object or array
 * @returns {Array<string>} keys
 */
function objectKeys(obj) {
    var keys;
    var k;
    if (Array.isArray(obj)) {
        keys = new Array(obj.length);
        for (k = 0; k < keys.length; k += 1) {
            keys[k] = String(k);
        }
        return keys;
    }
    return Object.keys(obj);
}

/**
 * Deeply clone a JSON value. undefined becomes null, matching JSON.stringify.
 * @param {*} obj - value to clone
 * @returns {*} cloned value
 */
function deepClone(obj) {
    switch (typeof obj) {
        case 'object':
            return JSON.parse(JSON.stringify(obj));
        case 'undefined':
            return null;
        default:
            return obj;
    }
}

/**
 * Whether str is a non-empty string of decimal digits.
 * A number is treated as an integer index, matching the upstream helper.
 * @param {*} str - path segment
 * @returns {boolean} true when every character is a digit
 */
function isInteger(str) {
    var i = 0;
    var len = str.length;
    var charCode;
    while (i < len) {
        charCode = str.charCodeAt(i);
        if (charCode >= 48 && charCode <= 57) {
            i += 1;
        } else {
            return false;
        }
    }
    return true;
}

/**
 * Escape a JSON Pointer path component.
 * @param {string} path - raw component
 * @returns {string} escaped component
 */
function escapePathComponent(path) {
    if (path.indexOf('/') === -1 && path.indexOf('~') === -1) {
        return path;
    }
    return path.replace(/~/g, '~0').replace(/\//g, '~1');
}

/**
 * Unescape a JSON Pointer path component.
 * @param {string} path - escaped component
 * @returns {string} raw component
 */
function unescapePathComponent(path) {
    return path.replace(/~1/g, '/').replace(/~0/g, '~');
}

/**
 * Recursively checks whether a value contains undefined.
 * @param {*} obj - value to inspect
 * @returns {boolean} true when undefined is present
 */
function hasUndefined(obj) {
    var i;
    var len;
    var objKeys;
    var objKeysLength;
    if (obj === undefined) {
        return true;
    }
    if (obj) {
        if (Array.isArray(obj)) {
            for (i = 0, len = obj.length; i < len; i += 1) {
                if (hasUndefined(obj[i])) {
                    return true;
                }
            }
        } else if (typeof obj === 'object') {
            objKeys = objectKeys(obj);
            objKeysLength = objKeys.length;
            for (i = 0; i < objKeysLength; i += 1) {
                if (hasUndefined(obj[objKeys[i]])) {
                    return true;
                }
            }
        }
    }
    return false;
}

/**
 * Format a JsonPatchError message with the error fields.
 * @param {string} message - short message
 * @param {Object} args - fields to append
 * @returns {string} formatted message
 */
function patchErrorMessageFormatter(message, args) {
    var messageParts = [message];
    var keys = Object.keys(args);
    var i;
    var key;
    var value;
    for (i = 0; i < keys.length; i += 1) {
        key = keys[i];
        value = typeof args[key] === 'object' ? JSON.stringify(args[key], null, 2) : args[key];
        if (typeof value !== 'undefined') {
            messageParts.push(key + ': ' + value);
        }
    }
    return messageParts.join('\n');
}

/**
 * JSON Patch error. name is the RFC error code, not "Error".
 * @param {string} message - short message
 * @param {string} name - error code
 * @param {number} [index] - operation index
 * @param {*} [operation] - operation that failed
 * @param {*} [tree] - document at the failure
 * @constructor
 */
function JsonPatchError(message, name, index, operation, tree) {
    var formatted = patchErrorMessageFormatter(message, {
        name: name,
        index: index,
        operation: operation,
        tree: tree
    });
    this.name = name;
    this.index = index;
    this.operation = operation;
    this.tree = tree;
    this.message = formatted;
    if (typeof Error.captureStackTrace === 'function') {
        Error.captureStackTrace(this, JsonPatchError);
    } else {
        this.stack = (new Error(formatted)).stack;
    }
}

JsonPatchError.prototype = new Error();
JsonPatchError.prototype.constructor = JsonPatchError;

/**
 * The value at key, or undefined if it cannot be reached.
 * @param {*} obj - current node
 * @param {string} key - property name
 * @param {boolean} canReach - whether the property is part of the document
 * @returns {*} the value
 */
function ownValue(obj, key, canReach) {
    return canReach ? obj[key] : undefined;
}

/**
 * Whether a write should be skipped. Upstream CommonJS is not strict, so a
 * write through a number, string, or boolean is a silent no-op.
 * @param {*} obj - current node
 * @returns {boolean} true when the node is a primitive value
 */
function isPrimitiveValue(obj) {
    var type = typeof obj;
    return type === 'number' || type === 'string' || type === 'boolean';
}

/**
 * Deep equality used by test and by the duplex matcher.
 * Based on fast-deep-equal, copyright 2017 Evgeny Poberezkin, MIT.
 * @param {*} a - first value
 * @param {*} b - second value
 * @returns {boolean} true when the values match
 */
function areEquals(a, b) {
    var arrA;
    var arrB;
    var i;
    var length;
    var key;
    var keys;
    if (a === b) {
        return true;
    }
    if (a && b && typeof a === 'object' && typeof b === 'object') {
        arrA = Array.isArray(a);
        arrB = Array.isArray(b);
        if (arrA && arrB) {
            length = a.length;
            if (length !== b.length) {
                return false;
            }
            for (i = length; i !== 0;) {
                i -= 1;
                if (!areEquals(a[i], b[i])) {
                    return false;
                }
            }
            return true;
        }
        if (arrA !== arrB) {
            return false;
        }
        keys = Object.keys(a);
        length = keys.length;
        if (length !== Object.keys(b).length) {
            return false;
        }
        for (i = length; i !== 0;) {
            i -= 1;
            if (!hasOwnPropertyFn.call(b, keys[i])) {
                return false;
            }
        }
        for (i = length; i !== 0;) {
            i -= 1;
            key = keys[i];
            if (!areEquals(a[key], b[key])) {
                return false;
            }
        }
        return true;
    }
    return typeof a === 'number' && typeof b === 'number' && String(a) === 'NaN' && String(b) === 'NaN';
}

/**
 * Retrieves a value from a JSON document by a JSON pointer.
 * @param {*} document - document to read
 * @param {string} pointer - escaped JSON pointer
 * @param {boolean} [banPrototypeAccess] - treat inherited properties as missing, default true
 * @returns {*} the retrieved value
 */
function getValueByPointer(document, pointer, banPrototypeAccess) {
    var banAccess = banPrototypeAccess;
    var getOriginalDestination;
    if (banAccess === undefined) {
        banAccess = true;
    }
    if (pointer === '') {
        return document;
    }
    getOriginalDestination = { op: GET_OP, path: pointer };
    applyOperation(document, getOriginalDestination, false, true, banAccess);
    return getOriginalDestination.value;
}

var objOps = {
    add: function (obj, key, document) {
        var node = obj;
        if (!isPrimitiveValue(node)) {
            node[key] = this.value;
        }
        return { newDocument: document };
    },
    remove: function (obj, key, document, canReach) {
        var node = obj;
        var removed = ownValue(node, key, canReach);
        if (!isPrimitiveValue(node)) {
            delete node[key];
        }
        return { newDocument: document, removed: removed };
    },
    replace: function (obj, key, document, canReach) {
        var node = obj;
        var removed = ownValue(node, key, canReach);
        if (!isPrimitiveValue(node)) {
            node[key] = this.value;
        }
        return { newDocument: document, removed: removed };
    },
    move: function (obj, key, document, canReach, banPrototypeModifications) {
        var removed = getValueByPointer(document, this.path, banPrototypeModifications);
        var originalValue;
        if (removed) {
            removed = deepClone(removed);
        }
        originalValue = applyOperation(document, { op: 'remove', path: this.from }, false, true, banPrototypeModifications).removed;
        applyOperation(document, { op: 'add', path: this.path, value: originalValue }, false, true, banPrototypeModifications);
        return { newDocument: document, removed: removed };
    },
    copy: function (obj, key, document, canReach, banPrototypeModifications) {
        var valueToCopy = getValueByPointer(document, this.from, banPrototypeModifications);
        applyOperation(document, { op: 'add', path: this.path, value: deepClone(valueToCopy) }, false, true, banPrototypeModifications);
        return { newDocument: document };
    },
    test: function (obj, key, document, canReach) {
        return { newDocument: document, test: areEquals(ownValue(obj, key, canReach), this.value) };
    }
};

/**
 * Read the value at key into the operation. Used by getValueByPointer.
 * @param {*} obj - current node
 * @param {string} key - property name
 * @param {*} document - root document
 * @param {boolean} canReach - whether the property is part of the document
 * @returns {Object} operation result
 */
objOps[GET_OP] = function (obj, key, document, canReach) {
    var operation = this;
    operation.value = ownValue(obj, key, canReach);
    return { newDocument: document };
};

var arrOps = {
    add: function (arr, i, document) {
        var list = arr;
        if (isInteger(i)) {
            list.splice(i, 0, this.value);
        } else {
            list[i] = this.value;
        }
        return { newDocument: document, index: i };
    },
    remove: function (arr, i, document) {
        var removedList = arr.splice(i, 1);
        return { newDocument: document, removed: removedList[0] };
    },
    replace: function (arr, i, document, canReach) {
        var list = arr;
        var removed = ownValue(list, i, canReach);
        list[i] = this.value;
        return { newDocument: document, removed: removed };
    },
    move: objOps.move,
    copy: objOps.copy,
    test: objOps.test
};

arrOps[GET_OP] = objOps[GET_OP];

/**
 * Apply a single JSON Patch operation on a JSON document.
 * @param {*} document - document to patch
 * @param {Object} operation - operation to apply
 * @param {boolean|Function} [validateOperation] - false, true, or a validator callback
 * @param {boolean} [mutateDocument] - mutate the original document, default true
 * @param {boolean} [banPrototypeModifications] - ban prototype writes, default true
 * @param {number} [index] - operation index for error messages
 * @returns {Object} { newDocument, removed?, test?, index? }
 */
applyOperation = function (document, operation, validateOperation, mutateDocument, banPrototypeModifications, index) {
    var shouldValidate = validateOperation;
    var shouldMutate = mutateDocument;
    var banProto = banPrototypeModifications;
    var opIndex = index;
    var doc = document;
    var op = operation;
    var returnValue;
    var path;
    var keys;
    var obj;
    var t;
    var len;
    var existingPathFragment;
    var key;
    var validateFunction;
    var canReach;
    if (shouldValidate === undefined) {
        shouldValidate = false;
    }
    if (shouldMutate === undefined) {
        shouldMutate = true;
    }
    if (banProto === undefined) {
        banProto = true;
    }
    if (opIndex === undefined) {
        opIndex = 0;
    }
    if (shouldValidate) {
        if (typeof shouldValidate === 'function') {
            shouldValidate(op, 0, doc, op.path);
        } else {
            validator(op, 0);
        }
    }
    if (op.path === '') {
        returnValue = { newDocument: doc };
        if (op.op === 'add') {
            returnValue.newDocument = op.value;
            return returnValue;
        }
        if (op.op === 'replace') {
            returnValue.newDocument = op.value;
            returnValue.removed = doc;
            return returnValue;
        }
        if (op.op === 'move' || op.op === 'copy') {
            returnValue.newDocument = getValueByPointer(doc, op.from, banProto);
            if (op.op === 'move') {
                returnValue.removed = doc;
            }
            return returnValue;
        }
        if (op.op === 'test') {
            returnValue.test = areEquals(doc, op.value);
            if (returnValue.test === false) {
                throw new JsonPatchError('Test operation failed', 'TEST_OPERATION_FAILED', opIndex, op, doc);
            }
            returnValue.newDocument = doc;
            return returnValue;
        }
        if (op.op === 'remove') {
            returnValue.removed = doc;
            returnValue.newDocument = null;
            return returnValue;
        }
        if (op.op === GET_OP) {
            op.value = doc;
            return returnValue;
        }
        if (shouldValidate) {
            throw new JsonPatchError('Operation `op` property is not one of operations defined in RFC-6902', 'OPERATION_OP_INVALID', opIndex, op, doc);
        }
        return returnValue;
    }
    if (!shouldMutate) {
        doc = deepClone(doc);
    }
    path = op.path || '';
    keys = path.split('/');
    obj = doc;
    t = 1;
    len = keys.length;
    existingPathFragment = undefined;
    if (typeof shouldValidate === 'function') {
        validateFunction = shouldValidate;
    } else {
        validateFunction = validator;
    }
    while (t < len) {
        key = keys[t];
        if (key && key.indexOf('~') !== -1) {
            key = unescapePathComponent(key);
        }
        if (banProto
            && (key === '__proto__'
                || (key === 'prototype' && t > 0 && keys[t - 1] === 'constructor'))) {
            throw new TypeError('JSON-Patch: modifying `__proto__` or `constructor/prototype` prop is banned for security reasons, if this was on purpose, please set `banPrototypeModifications` flag false and pass it to this function. More info in fast-json-patch README');
        }
        canReach = !banProto || obj == null || hasOwn(obj, key);
        if (shouldValidate) {
            if (existingPathFragment === undefined) {
                if (!canReach || obj[key] === undefined) {
                    existingPathFragment = keys.slice(0, t).join('/');
                } else if (t === len - 1) {
                    existingPathFragment = op.path;
                }
                if (existingPathFragment !== undefined) {
                    validateFunction(op, 0, doc, existingPathFragment);
                }
            }
        }
        t += 1;
        if (Array.isArray(obj)) {
            if (key === '-') {
                key = obj.length;
            } else if (shouldValidate && !isInteger(key)) {
                throw new JsonPatchError('Expected an unsigned base-10 integer value, making the new referenced value the array element with the zero-based index', 'OPERATION_PATH_ILLEGAL_ARRAY_INDEX', opIndex, op, doc);
            } else if (isInteger(key)) {
                key = ~~key;
                canReach = canReach || hasOwn(obj, key);
            }
            if (t >= len) {
                if (shouldValidate && op.op === 'add' && key > obj.length) {
                    throw new JsonPatchError('The specified index MUST NOT be greater than the number of elements in the array', 'OPERATION_VALUE_OUT_OF_BOUNDS', opIndex, op, doc);
                }
                returnValue = arrOps[op.op].call(op, obj, key, doc, canReach, banProto);
                if (returnValue.test === false) {
                    throw new JsonPatchError('Test operation failed', 'TEST_OPERATION_FAILED', opIndex, op, doc);
                }
                return returnValue;
            }
        } else if (t >= len) {
            returnValue = objOps[op.op].call(op, obj, key, doc, canReach, banProto);
            if (returnValue.test === false) {
                throw new JsonPatchError('Test operation failed', 'TEST_OPERATION_FAILED', opIndex, op, doc);
            }
            return returnValue;
        }
        if (!canReach && !shouldValidate && obj != null && key in Object(obj)) {
            throw new TypeError('JSON-Patch: the path goes through "' + key + '", which is inherited, not part of the document. To read or patch through it on purpose, set `banPrototypeModifications` or `banPrototypeAccess` to false. More info in fast-json-patch README');
        }
        obj = ownValue(obj, key, canReach);
        if (shouldValidate && t < len && (!obj || typeof obj !== 'object')) {
            throw new JsonPatchError('Cannot perform operation at the desired path', 'OPERATION_PATH_UNRESOLVABLE', opIndex, op, doc);
        }
    }
    return undefined;
};

/**
 * Apply a full JSON Patch array on a JSON document.
 * @param {*} document - document to patch
 * @param {Array<Object>} patch - operations to apply
 * @param {boolean|Function} [validateOperation] - false, true, or a validator callback
 * @param {boolean} [mutateDocument] - mutate the original document, default true
 * @param {boolean} [banPrototypeModifications] - ban prototype writes, default true
 * @returns {Array<Object>} results, with newDocument on the array
 */
function applyPatch(document, patch, validateOperation, mutateDocument, banPrototypeModifications) {
    var shouldMutate = mutateDocument;
    var banProto = banPrototypeModifications;
    var doc = document;
    var results;
    var i;
    var length;
    if (shouldMutate === undefined) {
        shouldMutate = true;
    }
    if (banProto === undefined) {
        banProto = true;
    }
    if (validateOperation) {
        if (!Array.isArray(patch)) {
            throw new JsonPatchError('Patch sequence must be an array', 'SEQUENCE_NOT_AN_ARRAY');
        }
    }
    if (!shouldMutate) {
        doc = deepClone(doc);
    }
    results = new Array(patch.length);
    for (i = 0, length = patch.length; i < length; i += 1) {
        results[i] = applyOperation(doc, patch[i], validateOperation, true, banProto, i);
        doc = results[i].newDocument;
    }
    results.newDocument = doc;
    return results;
}

/**
 * Apply one operation and return the updated document. Suitable as a reducer.
 * @param {*} document - document to patch
 * @param {Object} operation - operation to apply
 * @param {number} index - operation index
 * @returns {*} the updated document
 */
function applyReducer(document, operation, index) {
    var operationResult = applyOperation(document, operation);
    if (operationResult.test === false) {
        throw new JsonPatchError('Test operation failed', 'TEST_OPERATION_FAILED', index, operation, document);
    }
    return operationResult.newDocument;
}

/**
 * Validate a single operation. Throws JsonPatchError on failure.
 * @param {Object} operation - operation object
 * @param {number} index - index of the operation in the sequence
 * @param {*} [document] - document the operation is applied to
 * @param {string} [existingPathFragment] - path that exists on the document
 * @returns {void}
 */
validator = function (operation, index, document, existingPathFragment) {
    var pathLen;
    var existingPathLen;
    var existingValue;
    var error;
    if (typeof operation !== 'object' || operation === null || Array.isArray(operation)) {
        throw new JsonPatchError('Operation is not an object', 'OPERATION_NOT_AN_OBJECT', index, operation, document);
    } else if (!objOps[operation.op]) {
        throw new JsonPatchError('Operation `op` property is not one of operations defined in RFC-6902', 'OPERATION_OP_INVALID', index, operation, document);
    } else if (typeof operation.path !== 'string') {
        throw new JsonPatchError('Operation `path` property is not a string', 'OPERATION_PATH_INVALID', index, operation, document);
    } else if (operation.path.indexOf('/') !== 0 && operation.path.length > 0) {
        throw new JsonPatchError('Operation `path` property must start with "/"', 'OPERATION_PATH_INVALID', index, operation, document);
    } else if ((operation.op === 'move' || operation.op === 'copy') && typeof operation.from !== 'string') {
        throw new JsonPatchError('Operation `from` property is not present (applicable in `move` and `copy` operations)', 'OPERATION_FROM_REQUIRED', index, operation, document);
    } else if ((operation.op === 'add' || operation.op === 'replace' || operation.op === 'test') && operation.value === undefined) {
        throw new JsonPatchError('Operation `value` property is not present (applicable in `add`, `replace` and `test` operations)', 'OPERATION_VALUE_REQUIRED', index, operation, document);
    } else if ((operation.op === 'add' || operation.op === 'replace' || operation.op === 'test') && hasUndefined(operation.value)) {
        throw new JsonPatchError('Operation `value` property is not present (applicable in `add`, `replace` and `test` operations)', 'OPERATION_VALUE_CANNOT_CONTAIN_UNDEFINED', index, operation, document);
    } else if (document) {
        if (operation.op === 'add') {
            pathLen = operation.path.split('/').length;
            existingPathLen = existingPathFragment.split('/').length;
            if (pathLen !== existingPathLen + 1 && pathLen !== existingPathLen) {
                throw new JsonPatchError('Cannot perform an `add` operation at the desired path', 'OPERATION_PATH_CANNOT_ADD', index, operation, document);
            }
        } else if (operation.op === 'replace' || operation.op === 'remove' || operation.op === GET_OP) {
            if (operation.path !== existingPathFragment) {
                throw new JsonPatchError('Cannot perform the operation at a path that does not exist', 'OPERATION_PATH_UNRESOLVABLE', index, operation, document);
            }
        } else if (operation.op === 'move' || operation.op === 'copy') {
            existingValue = { op: GET_OP, path: operation.from, value: undefined };
            error = validate([existingValue], document);
            if (error && error.name === 'OPERATION_PATH_UNRESOLVABLE') {
                throw new JsonPatchError('Cannot perform the operation from a path that does not exist', 'OPERATION_FROM_UNRESOLVABLE', index, operation, document);
            }
        }
    }
};

/**
 * Validate a sequence of operations. Returns a JsonPatchError, or undefined when valid.
 * @param {Array<Object>} sequence - patch sequence
 * @param {*} [document] - document to validate against
 * @param {Function} [externalValidator] - custom validator
 * @returns {Error|undefined} the error, or undefined
 */
validate = function (sequence, document, externalValidator) {
    var check = externalValidator;
    var i;
    try {
        if (!Array.isArray(sequence)) {
            throw new JsonPatchError('Patch sequence must be an array', 'SEQUENCE_NOT_AN_ARRAY');
        }
        if (document) {
            applyPatch(deepClone(document), deepClone(sequence), check || true);
        } else {
            check = check || validator;
            for (i = 0; i < sequence.length; i += 1) {
                check(sequence[i], i, document, undefined);
            }
        }
    } catch (e) {
        if (e instanceof JsonPatchError) {
            return e;
        }
        throw e;
    }
    return undefined;
};

/**
 * Dirty-check obj against mirror and append patches.
 * @param {*} mirror - previous value
 * @param {*} obj - current value
 * @param {Array<Object>} patches - patch list to append to
 * @param {string} path - JSON pointer of this node
 * @param {boolean} invertible - whether to emit test operations
 * @returns {void}
 */
function generateDiff(mirror, obj, patches, path, invertible) {
    var current = obj;
    var newKeys;
    var oldKeys;
    var deleted = false;
    var t;
    var key;
    var oldVal;
    var newVal;
    if (current === mirror) {
        return;
    }
    if (typeof current.toJSON === 'function') {
        current = current.toJSON();
    }
    newKeys = objectKeys(current);
    oldKeys = objectKeys(mirror);
    for (t = oldKeys.length - 1; t >= 0; t -= 1) {
        key = oldKeys[t];
        oldVal = mirror[key];
        if (hasOwn(current, key)
            && !(current[key] === undefined && oldVal !== undefined && Array.isArray(current) === false)) {
            newVal = current[key];
            if (typeof oldVal === 'object' && oldVal != null
                && typeof newVal === 'object' && newVal != null
                && Array.isArray(oldVal) === Array.isArray(newVal)) {
                generateDiff(oldVal, newVal, patches, path + '/' + escapePathComponent(key), invertible);
            } else if (oldVal !== newVal) {
                if (invertible) {
                    patches.push({ op: 'test', path: path + '/' + escapePathComponent(key), value: deepClone(oldVal) });
                }
                patches.push({ op: 'replace', path: path + '/' + escapePathComponent(key), value: deepClone(newVal) });
            }
        } else if (Array.isArray(mirror) === Array.isArray(current)) {
            if (invertible) {
                patches.push({ op: 'test', path: path + '/' + escapePathComponent(key), value: deepClone(oldVal) });
            }
            patches.push({ op: 'remove', path: path + '/' + escapePathComponent(key) });
            deleted = true;
        } else {
            if (invertible) {
                patches.push({ op: 'test', path: path, value: mirror });
            }
            patches.push({ op: 'replace', path: path, value: current });
        }
    }
    if (!deleted && newKeys.length === oldKeys.length) {
        return;
    }
    for (t = 0; t < newKeys.length; t += 1) {
        key = newKeys[t];
        if (!hasOwn(mirror, key) && current[key] !== undefined) {
            patches.push({ op: 'add', path: path + '/' + escapePathComponent(key), value: deepClone(current[key]) });
        }
    }
}

/**
 * Create a patch from the differences between two objects.
 * @param {*} tree1 - original document
 * @param {*} tree2 - changed document
 * @param {boolean} [invertible] - emit test operations, default false
 * @returns {Array<Object>} patches
 */
function compare(tree1, tree2, invertible) {
    var patches = [];
    var emitTests = invertible;
    if (emitTests === undefined) {
        emitTests = false;
    }
    generateDiff(tree1, tree2, patches, '', emitTests);
    return patches;
}

module.exports = {
    JsonPatchError: JsonPatchError,
    deepClone: deepClone,
    getValueByPointer: getValueByPointer,
    applyOperation: applyOperation,
    applyPatch: applyPatch,
    applyReducer: applyReducer,
    validator: validator,
    validate: validate,
    areEquals: areEquals,
    compare: compare,
    generateDiff: generateDiff,
    escapePathComponent: escapePathComponent,
    unescapePathComponent: unescapePathComponent,
    hasOwn: hasOwn,
    objectKeys: objectKeys,
    isInteger: isInteger
};
