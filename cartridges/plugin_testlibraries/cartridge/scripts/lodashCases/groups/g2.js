'use strict';

/**
 * Lodash cases, group 2.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'xorWith',
            label: 'xorWith(objects, others, isEqual)',
            input: 'xorWith(objects, others, isEqual)',
            legacy: 'xorWith',
            run: function (fn) {
                var isEqual = require('lodash/isEqual');
                var objects = [{ x: 1, y: 2 }, { x: 2, y: 1 }];
                var others = [{ x: 1, y: 1 }, { x: 1, y: 2 }];
                return fn(objects, others, isEqual);
            },
            expected: function () {
                return [{ x: 2, y: 1 }, { x: 1, y: 1 }];
            }
        },
        {
            name: 'zip',
            label: "zip(['a', 'b'], [1, 2], [true, false])",
            input: "zip(['a', 'b'], [1, 2], [true, false])",
            legacy: 'zip',
            run: function (fn) {
                return fn(['a', 'b'], [1, 2], [true, false]);
            },
            expected: function () {
                return [['a', 1, true], ['b', 2, false]];
            }
        },
        {
            name: 'zipObject',
            label: "zipObject(['a', 'b'], [1, 2])",
            input: "zipObject(['a', 'b'], [1, 2])",
            legacy: 'zipObject',
            run: function (fn) {
                return fn(['a', 'b'], [1, 2]);
            },
            expected: function () {
                return { a: 1, b: 2 };
            }
        },
        {
            name: 'zipObjectDeep',
            label: "zipObjectDeep(['a.b[0].c', 'a.b[1].d'], [1, 2])",
            input: "zipObjectDeep(['a.b[0].c', 'a.b[1].d'], [1, 2])",
            legacy: 'zipObjectDeep',
            run: function (fn) {
                return fn(['a.b[0].c', 'a.b[1].d'], [1, 2]);
            },
            expected: function () {
                return { a: { b: [{ c: 1 }, { d: 2 }] } };
            }
        },
        {
            name: 'zipWith',
            label: 'zipWith([1, 2], [10, 20], [100, 200], function(a, b, c) { return a + b + c; })',
            input: 'zipWith([1, 2], [10, 20], [100, 200], function(a, b, c) { return a + b + c; })',
            legacy: 'zipWith',
            run: function (fn) {
                return fn([1, 2], [10, 20], [100, 200], function (a, b, c) { return a + b + c; });
            },
            expected: function () {
                return [111, 222];
            }
        },
        {
            name: 'first',
            label: 'first([1, 2, 3])',
            input: 'first([1, 2, 3])',
            legacy: 'first',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'flatMap',
            label: 'flatMap(1, 2)',
            input: 'flatMap(1, 2)',
            legacy: 'flatMap',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'flatMapDeep',
            label: 'flatMapDeep(1, 2)',
            input: 'flatMapDeep(1, 2)',
            legacy: 'flatMapDeep',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'flatMapDepth',
            label: 'flatMapDepth(1, 2)',
            input: 'flatMapDepth(1, 2)',
            legacy: 'flatMapDepth',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'flatten',
            label: 'flatten([1, [2, [3, [4]], 5]])',
            input: 'flatten([1, [2, [3, [4]], 5]])',
            legacy: 'flatten',
            run: function (fn) {
                return fn([1, [2, [3, [4]], 5]]);
            },
            expected: function () {
                return [1, 2, [3, [4]], 5];
            }
        },
        {
            name: 'flattenDeep',
            label: 'flattenDeep([1, [2, [3, [4]], 5]])',
            input: 'flattenDeep([1, [2, [3, [4]], 5]])',
            legacy: 'flattenDeep',
            run: function (fn) {
                return fn([1, [2, [3, [4]], 5]]);
            },
            expected: function () {
                return [1, 2, 3, 4, 5];
            }
        },
        {
            name: 'flattenDepth',
            label: 'flattenDepth(array, 1)',
            input: 'flattenDepth(array, 1)',
            legacy: 'flattenDepth',
            run: function (fn) {
                var array = [1, [2, [3, [4]], 5]];
                return fn(array, 1);
            },
            expected: function () {
                return [1, 2, [3, [4]], 5];
            }
        },
        {
            name: 'flattenDepth',
            legacy: 'flattenDepth',
            label: 'flattenDepth(array, 2)',
            input: 'flattenDepth(array, 2)',
            run: function (fn) {
                var array = [1, [2, [3, [4]], 5]];
                return fn(array, 2);
            },
            expected: function () {
                return [1, 2, 3, [4], 5];
            }
        },
        {
            name: 'floor',
            label: 'floor(4.006)',
            input: 'floor(4.006)',
            legacy: 'floor',
            run: function (fn) {
                return fn(4.006);
            },
            expected: function () {
                return 4;
            }
        },
        {
            name: 'floor',
            legacy: 'floor',
            label: 'floor(0.046, 2)',
            input: 'floor(0.046, 2)',
            run: function (fn) {
                return fn(0.046, 2);
            },
            expected: function () {
                return 0.04;
            }
        },
        {
            name: 'forEach',
            label: 'forEach(1, 2)',
            input: 'forEach(1, 2)',
            legacy: 'forEach',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'forEachRight',
            label: 'forEachRight(1, 2)',
            input: 'forEachRight(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'forIn',
            label: 'forIn(1, 2)',
            input: 'forIn(1, 2)',
            legacy: 'forIn',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'forInRight',
            label: 'forInRight(1, 2)',
            input: 'forInRight(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'forOwn',
            label: 'forOwn(1, 2)',
            input: 'forOwn(1, 2)',
            legacy: 'forOwn',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'forOwnRight',
            label: 'forOwnRight(1, 2)',
            input: 'forOwnRight(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'fromEntries',
            label: "fromEntries([['a', 1], ['b', 2]])",
            input: "fromEntries([['a', 1], ['b', 2]])",
            legacy: 'fromEntries',
            run: function (fn) {
                return fn([['a', 1], ['b', 2]]);
            },
            expected: function () {
                return { a: 1, b: 2 };
            }
        },
        {
            name: 'fromPairs',
            label: "fromPairs([['a', 1], ['b', 2]])",
            input: "fromPairs([['a', 1], ['b', 2]])",
            legacy: 'fromPairs',
            run: function (fn) {
                return fn([['a', 1], ['b', 2]]);
            },
            expected: function () {
                return { a: 1, b: 2 };
            }
        },
        {
            name: 'functions',
            label: 'functions(1, 2)',
            input: 'functions(1, 2)',
            legacy: 'functions',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'functionsIn',
            label: 'functionsIn(1, 2)',
            input: 'functionsIn(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'get',
            label: "get(object, 'a[0].b.c')",
            input: "get(object, 'a[0].b.c')",
            legacy: 'get',
            run: function (fn) {
                var object = { a: [{ b: { c: 3 } }] };
                return fn(object, 'a[0].b.c');
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'get',
            legacy: 'get',
            label: "get(object, ['a', '0', 'b', 'c'])",
            input: "get(object, ['a', '0', 'b', 'c'])",
            run: function (fn) {
                var object = { a: [{ b: { c: 3 } }] };
                return fn(object, ['a', '0', 'b', 'c']);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'getCustomAttribute',
            label: 'getCustomAttribute(1, 2)',
            input: 'getCustomAttribute(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return null;
            }
        },
        {
            name: 'groupBy',
            label: 'groupBy([6.1, 4.2, 6.3], Math.floor)',
            input: 'groupBy([6.1, 4.2, 6.3], Math.floor)',
            legacy: 'groupBy',
            run: function (fn) {
                return fn([6.1, 4.2, 6.3], Math.floor);
            },
            expected: function () {
                return { 4: [4.2], 6: [6.1, 6.3] };
            }
        },
        {
            name: 'groupBy',
            legacy: 'groupBy',
            label: "groupBy(['one', 'two', 'three'], 'length')",
            input: "groupBy(['one', 'two', 'three'], 'length')",
            run: function (fn) {
                return fn(['one', 'two', 'three'], 'length');
            },
            expected: function () {
                return { 3: ['one', 'two'], 5: ['three'] };
            }
        },
        {
            name: 'gt',
            label: 'gt(3, 1)',
            input: 'gt(3, 1)',
            legacy: 'gt',
            run: function (fn) {
                return fn(3, 1);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'gt',
            legacy: 'gt',
            label: 'gt(3, 3)',
            input: 'gt(3, 3)',
            run: function (fn) {
                return fn(3, 3);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'gte',
            label: 'gte(3, 1)',
            input: 'gte(3, 1)',
            legacy: 'gte',
            run: function (fn) {
                return fn(3, 1);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'gte',
            legacy: 'gte',
            label: 'gte(3, 3)',
            input: 'gte(3, 3)',
            run: function (fn) {
                return fn(3, 3);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'has',
            label: "has(object, 'a')",
            input: "has(object, 'a')",
            legacy: 'has',
            run: function (fn) {
                var object = { a: { b: 2 } };
                return fn(object, 'a');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'has',
            legacy: 'has',
            label: "has(object, 'a.b')",
            input: "has(object, 'a.b')",
            run: function (fn) {
                var object = { a: { b: 2 } };
                return fn(object, 'a.b');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'hasIn',
            label: "hasIn(object, 'a')",
            input: "hasIn(object, 'a')",
            legacy: 'hasIn',
            run: function (fn) {
                var create = require('lodash/create');
                var object = create({ a: create({ b: 2 }) });
                return fn(object, 'a');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'hasIn',
            legacy: 'hasIn',
            label: "hasIn(object, 'a.b')",
            input: "hasIn(object, 'a.b')",
            run: function (fn) {
                var create = require('lodash/create');
                var object = create({ a: create({ b: 2 }) });
                return fn(object, 'a.b');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'hasPath',
            label: "hasPath({ 'a': { 'b': 2 } }, 'a.b')",
            input: "hasPath({ 'a': { 'b': 2 } }, 'a.b')",
            legacy: 'hasPath',
            run: function (fn) {
                return fn({ a: { b: 2 } }, 'a.b');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'hasPath',
            legacy: 'hasPath',
            label: "hasPath(object, ['a', 'b'])",
            input: "hasPath(object, ['a', 'b'])",
            run: function (fn) {
                var object = { a: { b: 2 } };
                return fn(object, ['a', 'b']);
            },
            expected: function () {
                return true;
            }
        }
    ];
}

module.exports = cases;
