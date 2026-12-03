'use strict';

/**
 * Lodash cases, group 3.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'hasPathIn',
            label: "hasPathIn({ 'a': { 'b': 2 } }, 'a.b')",
            input: "hasPathIn({ 'a': { 'b': 2 } }, 'a.b')",
            legacy: 'hasPathIn',
            run: function (fn) {
                return fn({ a: { b: 2 } }, 'a.b');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'hasPathIn',
            legacy: 'hasPathIn',
            label: "hasPathIn(object, ['a', 'b'])",
            input: "hasPathIn(object, ['a', 'b'])",
            run: function (fn) {
                var object = { a: { b: 2 } };
                return fn(object, ['a', 'b']);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'head',
            label: 'head([1, 2, 3])',
            input: 'head([1, 2, 3])',
            legacy: 'head',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'identity',
            label: 'identity(1, 2)',
            input: 'identity(1, 2)',
            legacy: 'identity',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'inRange',
            label: 'inRange(3, 2, 4)',
            input: 'inRange(3, 2, 4)',
            legacy: 'inRange',
            run: function (fn) {
                return fn(3, 2, 4);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'inRange',
            legacy: 'inRange',
            label: 'inRange(4, 8)',
            input: 'inRange(4, 8)',
            run: function (fn) {
                return fn(4, 8);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'includes',
            label: 'includes([1, 2, 3], 1)',
            input: 'includes([1, 2, 3], 1)',
            legacy: 'includes',
            run: function (fn) {
                return fn([1, 2, 3], 1);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'includes',
            legacy: 'includes',
            label: 'includes([1, 2, 3], 1, 2)',
            input: 'includes([1, 2, 3], 1, 2)',
            run: function (fn) {
                return fn([1, 2, 3], 1, 2);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'indexOf',
            label: 'indexOf([1, 2, 1, 2], 2)',
            input: 'indexOf([1, 2, 1, 2], 2)',
            legacy: 'indexOf',
            run: function (fn) {
                return fn([1, 2, 1, 2], 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'indexOf',
            legacy: 'indexOf',
            label: 'indexOf([1, 2, 1, 2], 2, 2)',
            input: 'indexOf([1, 2, 1, 2], 2, 2)',
            run: function (fn) {
                return fn([1, 2, 1, 2], 2, 2);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'initial',
            label: 'initial([1, 2, 3])',
            input: 'initial([1, 2, 3])',
            legacy: 'initial',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return [1, 2];
            }
        },
        {
            name: 'intersection',
            label: 'intersection([2, 1], [2, 3])',
            input: 'intersection([2, 1], [2, 3])',
            legacy: 'intersection',
            run: function (fn) {
                return fn([2, 1], [2, 3]);
            },
            expected: function () {
                return [2];
            }
        },
        {
            name: 'intersectionBy',
            label: 'intersectionBy([2.1, 1.2], [2.3, 3.4], Math.floor)',
            input: 'intersectionBy([2.1, 1.2], [2.3, 3.4], Math.floor)',
            legacy: 'intersectionBy',
            run: function (fn) {
                return fn([2.1, 1.2], [2.3, 3.4], Math.floor);
            },
            expected: function () {
                return [2.1];
            }
        },
        {
            name: 'intersectionBy',
            legacy: 'intersectionBy',
            label: "intersectionBy([{ 'x': 1 }], [{ 'x': 2 }, { 'x': 1 }], 'x')",
            input: "intersectionBy([{ 'x': 1 }], [{ 'x': 2 }, { 'x': 1 }], 'x')",
            run: function (fn) {
                return fn([{ x: 1 }], [{ x: 2 }, { x: 1 }], 'x');
            },
            expected: function () {
                return [{ x: 1 }];
            }
        },
        {
            name: 'intersectionWith',
            label: "intersectionWith([{ 'x': 1, 'y': 2 }, { 'x': 2, 'y': 1 }], [{ 'x': 1, 'y': 1 }, { 'x': 1, 'y': 2 }], isEqual)",
            input: "intersectionWith([{ 'x': 1, 'y': 2 }, { 'x': 2, 'y': 1 }], [{ 'x': 1, 'y': 1 }, { 'x': 1, 'y': 2 }], isEqual)",
            legacy: 'intersectionWith',
            run: function (fn) {
                var isEqual = require('lodash/isEqual');
                return fn([{ x: 1, y: 2 }, { x: 2, y: 1 }], [{ x: 1, y: 1 }, { x: 1, y: 2 }], isEqual);
            },
            expected: function () {
                return [{ x: 1, y: 2 }];
            }
        },
        {
            name: 'invert',
            label: 'invert(object)',
            input: 'invert(object)',
            legacy: 'invert',
            run: function (fn) {
                var object = { a: 1, b: 2, c: 1 };
                return fn(object);
            },
            expected: function () {
                return { 1: 'c', 2: 'b' };
            }
        },
        {
            name: 'invertBy',
            label: 'invertBy(object)',
            input: 'invertBy(object)',
            legacy: 'invertBy',
            run: function (fn) {
                var object = { a: 1, b: 2, c: 1 };
                return fn(object);
            },
            expected: function () {
                return { 1: ['a', 'c'], 2: ['b'] };
            }
        },
        {
            name: 'invoke',
            label: "invoke(object, 'a[0].b.c.slice', 1, 3)",
            input: "invoke(object, 'a[0].b.c.slice', 1, 3)",
            legacy: 'invoke',
            run: function (fn) {
                var object = { a: [{ b: { c: [1, 2, 3, 4] } }] };
                return fn(object, 'a[0].b.c.slice', 1, 3);
            },
            expected: function () {
                return [2, 3];
            }
        },
        {
            name: 'invokeMap',
            label: "invokeMap([[5, 1, 7], [3, 2, 1]], 'sort')",
            input: "invokeMap([[5, 1, 7], [3, 2, 1]], 'sort')",
            legacy: 'invokeMap',
            run: function (fn) {
                return fn([[5, 1, 7], [3, 2, 1]], 'sort');
            },
            expected: function () {
                return [[1, 5, 7], [1, 2, 3]];
            }
        },
        {
            name: 'invokeMap',
            legacy: 'invokeMap',
            label: "invokeMap([123, 456], String.prototype.split, '')",
            input: "invokeMap([123, 456], String.prototype.split, '')",
            run: function (fn) {
                return fn([123, 456], String.prototype.split, '');
            },
            expected: function () {
                return [['1', '2', '3'], ['4', '5', '6']];
            }
        },
        {
            name: 'isArguments',
            label: 'isArguments(function() { return arguments; }())',
            input: 'isArguments(function() { return arguments; }())',
            legacy: 'isArguments',
            run: function (fn) {
                return fn(function () { return arguments; }());
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isArguments',
            legacy: 'isArguments',
            label: 'isArguments([1, 2, 3])',
            input: 'isArguments([1, 2, 3])',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isArray',
            label: 'isArray([1, 2, 3])',
            input: 'isArray([1, 2, 3])',
            legacy: 'isArray',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isArray',
            legacy: 'isArray',
            label: "isArray('abc')",
            input: "isArray('abc')",
            run: function (fn) {
                return fn('abc');
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isArrayBuffer',
            label: 'isArrayBuffer(new ArrayBuffer(2))',
            input: 'isArrayBuffer(new ArrayBuffer(2))',
            run: function (fn) {
                return fn(new ArrayBuffer(2));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isArrayBuffer',
            label: 'isArrayBuffer(new Array(2))',
            input: 'isArrayBuffer(new Array(2))',
            run: function (fn) {
                return fn(new Array(2));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isArrayLike',
            label: 'isArrayLike([1, 2, 3])',
            input: 'isArrayLike([1, 2, 3])',
            legacy: 'isArrayLike',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isArrayLike',
            legacy: 'isArrayLike',
            label: "isArrayLike('abc')",
            input: "isArrayLike('abc')",
            run: function (fn) {
                return fn('abc');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isArrayLikeObject',
            label: 'isArrayLikeObject([1, 2, 3])',
            input: 'isArrayLikeObject([1, 2, 3])',
            legacy: 'isArrayLikeObject',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isArrayLikeObject',
            legacy: 'isArrayLikeObject',
            label: "isArrayLikeObject('abc')",
            input: "isArrayLikeObject('abc')",
            run: function (fn) {
                return fn('abc');
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isBoolean',
            label: 'isBoolean(false)',
            input: 'isBoolean(false)',
            legacy: 'isBoolean',
            run: function (fn) {
                return fn(false);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isBoolean',
            legacy: 'isBoolean',
            label: 'isBoolean(null)',
            input: 'isBoolean(null)',
            run: function (fn) {
                return fn(null);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isBuffer',
            label: 'isBuffer(new Uint8Array(2))',
            input: 'isBuffer(new Uint8Array(2))',
            legacy: 'isBuffer',
            run: function (fn) {
                return fn(new Uint8Array(2));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isDate',
            label: 'isDate(new Date)',
            input: 'isDate(new Date)',
            legacy: 'isDate',
            run: function (fn) {
                return fn(new Date());
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isDate',
            legacy: 'isDate',
            label: "isDate('Mon April 23 2012')",
            input: "isDate('Mon April 23 2012')",
            run: function (fn) {
                return fn('Mon April 23 2012');
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isElement',
            label: "isElement('<body>')",
            input: "isElement('<body>')",
            run: function (fn) {
                return fn('<body>');
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isEmpty',
            label: 'isEmpty(null)',
            input: 'isEmpty(null)',
            legacy: 'isEmpty',
            run: function (fn) {
                return fn(null);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isEmpty',
            legacy: 'isEmpty',
            label: 'isEmpty(true)',
            input: 'isEmpty(true)',
            run: function (fn) {
                return fn(true);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isEqual',
            label: 'isEqual(object, other)',
            input: 'isEqual(object, other)',
            legacy: 'isEqual',
            run: function (fn) {
                var object = { a: 1 };
                var other = { a: 1 };
                return fn(object, other);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isEqual',
            legacy: 'isEqual',
            label: 'object === other',
            input: 'object === other',
            run: function () {
                var object = { a: 1 };
                var other = { a: 1 };
                return object === other;
            },
            expected: function () {
                return false;
            }
        }
    ];
}

module.exports = cases;
