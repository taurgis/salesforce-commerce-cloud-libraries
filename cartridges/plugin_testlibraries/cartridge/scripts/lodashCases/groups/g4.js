'use strict';

/**
 * Lodash cases, group 4.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'isEqualWith',
            label: 'isEqualWith(1, 2)',
            input: 'isEqualWith(1, 2)',
            legacy: 'isEqualWith',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isError',
            label: 'isError(new Error)',
            input: 'isError(new Error)',
            legacy: 'isError',
            run: function (fn) {
                return fn(new Error());
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isError',
            legacy: 'isError',
            label: 'isError(Error)',
            input: 'isError(Error)',
            run: function (fn) {
                return fn(Error);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isFinite',
            label: 'isFinite(3)',
            input: 'isFinite(3)',
            legacy: 'isFinite',
            run: function (fn) {
                return fn(3);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isFinite',
            legacy: 'isFinite',
            label: 'isFinite(Number.MIN_VALUE)',
            input: 'isFinite(Number.MIN_VALUE)',
            run: function (fn) {
                return fn(Number.MIN_VALUE);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isFunction',
            label: 'isFunction(/abc/)',
            input: 'isFunction(/abc/)',
            legacy: 'isFunction',
            run: function (fn) {
                return fn(/abc/);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isInteger',
            label: 'isInteger(3)',
            input: 'isInteger(3)',
            legacy: 'isInteger',
            run: function (fn) {
                return fn(3);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isInteger',
            legacy: 'isInteger',
            label: 'isInteger(Number.MIN_VALUE)',
            input: 'isInteger(Number.MIN_VALUE)',
            run: function (fn) {
                return fn(Number.MIN_VALUE);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isLength',
            label: 'isLength(3)',
            input: 'isLength(3)',
            legacy: 'isLength',
            run: function (fn) {
                return fn(3);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isLength',
            legacy: 'isLength',
            label: 'isLength(Number.MIN_VALUE)',
            input: 'isLength(Number.MIN_VALUE)',
            run: function (fn) {
                return fn(Number.MIN_VALUE);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isMap',
            label: 'isMap(new Map)',
            input: 'isMap(new Map)',
            legacy: 'isMap',
            run: function (fn) {
                return fn(new Map());
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isMap',
            legacy: 'isMap',
            label: 'isMap(new WeakMap)',
            input: 'isMap(new WeakMap)',
            run: function (fn) {
                return fn(new WeakMap());
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isMatch',
            label: "isMatch({ 'a': 1, 'b': 2 }, { 'b': 2 })",
            input: "isMatch({ 'a': 1, 'b': 2 }, { 'b': 2 })",
            legacy: 'isMatch',
            run: function (fn) {
                return fn({ a: 1, b: 2 }, { b: 2 });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isMatch',
            legacy: 'isMatch',
            label: "isMatch(object, { 'b': 1 })",
            input: "isMatch(object, { 'b': 1 })",
            run: function (fn) {
                var object = { a: 1, b: 2 };
                return fn(object, { b: 1 });
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isMatchWith',
            label: 'isMatchWith(1, 2)',
            input: 'isMatchWith(1, 2)',
            legacy: 'isMatchWith',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isNaN',
            label: 'isNaN(NaN)',
            input: 'isNaN(NaN)',
            legacy: 'isNaN',
            run: function (fn) {
                return fn(NaN);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isNaN',
            legacy: 'isNaN',
            label: 'isNaN(new Number(NaN))',
            input: 'isNaN(new Number(NaN))',
            run: function (fn) {
                return fn(Number(NaN));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isNative',
            label: 'isNative(Array.prototype.push)',
            input: 'isNative(Array.prototype.push)',
            legacy: 'isNative',
            run: function (fn) {
                return fn(Array.prototype.push);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isNative',
            legacy: 'isNative',
            label: 'isNative(isDate)',
            input: 'isNative(isDate)',
            run: function (fn) {
                var isDate = require('lodash/isDate');
                return fn(isDate);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isNil',
            label: 'isNil(null)',
            input: 'isNil(null)',
            legacy: 'isNil',
            run: function (fn) {
                return fn(null);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isNil',
            legacy: 'isNil',
            label: 'isNil(void 0)',
            input: 'isNil(void 0)',
            run: function (fn) {
                return fn(undefined);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isNull',
            label: 'isNull(null)',
            input: 'isNull(null)',
            legacy: 'isNull',
            run: function (fn) {
                return fn(null);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isNull',
            legacy: 'isNull',
            label: 'isNull(void 0)',
            input: 'isNull(void 0)',
            run: function (fn) {
                return fn(undefined);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isNumber',
            label: 'isNumber(3)',
            input: 'isNumber(3)',
            legacy: 'isNumber',
            run: function (fn) {
                return fn(3);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isNumber',
            legacy: 'isNumber',
            label: 'isNumber(Number.MIN_VALUE)',
            input: 'isNumber(Number.MIN_VALUE)',
            run: function (fn) {
                return fn(Number.MIN_VALUE);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isObject',
            label: 'isObject({})',
            input: 'isObject({})',
            legacy: 'isObject',
            run: function (fn) {
                return fn({});
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isObject',
            legacy: 'isObject',
            label: 'isObject([1, 2, 3])',
            input: 'isObject([1, 2, 3])',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isObjectLike',
            label: 'isObjectLike({})',
            input: 'isObjectLike({})',
            legacy: 'isObjectLike',
            run: function (fn) {
                return fn({});
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isObjectLike',
            legacy: 'isObjectLike',
            label: 'isObjectLike([1, 2, 3])',
            input: 'isObjectLike([1, 2, 3])',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isPlainObject',
            label: 'isPlainObject(1, 2)',
            input: 'isPlainObject(1, 2)',
            legacy: 'isPlainObject',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isRegExp',
            label: 'isRegExp(/abc/)',
            input: 'isRegExp(/abc/)',
            legacy: 'isRegExp',
            run: function (fn) {
                return fn(/abc/);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isRegExp',
            legacy: 'isRegExp',
            label: "isRegExp('/abc/')",
            input: "isRegExp('/abc/')",
            run: function (fn) {
                return fn('/abc/');
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSafeInteger',
            label: 'isSafeInteger(3)',
            input: 'isSafeInteger(3)',
            legacy: 'isSafeInteger',
            run: function (fn) {
                return fn(3);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSafeInteger',
            legacy: 'isSafeInteger',
            label: 'isSafeInteger(Number.MIN_VALUE)',
            input: 'isSafeInteger(Number.MIN_VALUE)',
            run: function (fn) {
                return fn(Number.MIN_VALUE);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSet',
            label: 'isSet(new Set)',
            input: 'isSet(new Set)',
            legacy: 'isSet',
            run: function (fn) {
                return fn(new Set());
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSet',
            legacy: 'isSet',
            label: 'isSet(new WeakSet)',
            input: 'isSet(new WeakSet)',
            run: function (fn) {
                return fn(new WeakSet());
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isString',
            label: "isString('abc')",
            input: "isString('abc')",
            legacy: 'isString',
            run: function (fn) {
                return fn('abc');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isString',
            legacy: 'isString',
            label: 'isString(1)',
            input: 'isString(1)',
            run: function (fn) {
                return fn(1);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSymbol',
            label: 'isSymbol(1, 2)',
            input: 'isSymbol(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isTypedArray',
            label: 'isTypedArray(new Uint8Array)',
            input: 'isTypedArray(new Uint8Array)',
            run: function (fn) {
                return fn(new Uint8Array());
            },
            expected: function () {
                return true;
            }
        }
    ];
}

module.exports = cases;
