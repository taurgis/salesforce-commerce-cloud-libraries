'use strict';

// require('assert') loads a file of that name from the code version, which is
// the parent of the test/kite cartridge. The lodash suite on Kite uses that.



function AssertionError(message) {
    var err = new Error(message || 'assertion failed');
    err.name = 'AssertionError';
    return err;
}

function sameValue(a, b) {
    if (a === b) {
        return a !== 0 || 1 / a === 1 / b;
    }
    return a !== a && b !== b;
}

function isArray(value) {
    return Object.prototype.toString.call(value) === '[object Array]';
}

function deepEqual(a, b, strict, seen) {
    if (strict ? sameValue(a, b) : sameValue(a, b) || (Number(a) === Number(b) && typeof a !== 'object' && typeof b !== 'object' && a != null && b != null)) {
        return true;
    }
    if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') {
        return false;
    }
    if (!seen) {
        seen = [];
    }
    for (var s = 0; s < seen.length; s++) {
        if (seen[s][0] === a && seen[s][1] === b) {
            return true;
        }
    }
    seen.push([a, b]);
    if (a instanceof Date || b instanceof Date) {
        return a instanceof Date && b instanceof Date && a.getTime() === b.getTime();
    }
    if (a instanceof RegExp || b instanceof RegExp) {
        return String(a) === String(b);
    }
    var aArr = isArray(a);
    var bArr = isArray(b);
    if (aArr || bArr) {
        if (!aArr || !bArr || a.length !== b.length) {
            return false;
        }
        for (var i = 0; i < a.length; i++) {
            if (!deepEqual(a[i], b[i], strict, seen)) {
                return false;
            }
        }
        return true;
    }
    var aKeys = Object.keys(a);
    var bKeys = Object.keys(b);
    if (aKeys.length !== bKeys.length) {
        return false;
    }
    for (var k = 0; k < aKeys.length; k++) {
        if (!Object.prototype.hasOwnProperty.call(b, aKeys[k]) || !deepEqual(a[aKeys[k]], b[aKeys[k]], strict, seen)) {
            return false;
        }
    }
    return true;
}

function preview(value) {
    try {
        var text = JSON.stringify(value);
        if (text && text.length > 180) {
            return text.substring(0, 180) + '...';
        }
        return text;
    } catch (e) {
        return String(value);
    }
}

function assert() {}

assert.ok = function (value, message) {
    if (!value) {
        throw AssertionError(message || 'expected truthy, got ' + preview(value));
    }
};

assert.strictEqual = function (actual, expected, message) {
    if (!sameValue(actual, expected)) {
        throw AssertionError(message || 'strictEqual ' + preview(actual) + ' !== ' + preview(expected));
    }
};

assert.notStrictEqual = function (actual, expected, message) {
    if (sameValue(actual, expected)) {
        throw AssertionError(message || 'notStrictEqual both ' + preview(actual));
    }
};

assert.deepStrictEqual = function (actual, expected, message) {
    if (!deepEqual(actual, expected, true)) {
        throw AssertionError(message || 'deepStrictEqual ' + preview(actual) + ' !== ' + preview(expected));
    }
};

assert.deepEqual = function (actual, expected, message) {
    if (!deepEqual(actual, expected, false)) {
        throw AssertionError(message || 'deepEqual ' + preview(actual) + ' !== ' + preview(expected));
    }
};

assert.equal = assert.deepEqual;

assert.throws = function (fn, error, message) {
    var threw = false;
    var caught;
    try {
        if (typeof fn === 'function') {
            fn();
        } else {
            fn;
        }
    } catch (e) {
        threw = true;
        caught = e;
    }
    if (!threw) {
        throw AssertionError(message || 'expected function to throw');
    }
    if (typeof error === 'function' && !(caught instanceof error)) {
        throw AssertionError(message || 'expected ' + (error.name || 'error type') + ', got ' + (caught && caught.name));
    }
};

module.exports = assert;
