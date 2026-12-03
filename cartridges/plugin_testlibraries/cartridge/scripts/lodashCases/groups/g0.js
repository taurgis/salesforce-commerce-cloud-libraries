'use strict';

/**
 * Lodash cases, group 0.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'add',
            label: 'add(6, 4)',
            input: 'add(6, 4)',
            legacy: 'add',
            run: function (fn) {
                return fn(6, 4);
            },
            expected: function () {
                return 10;
            }
        },
        {
            name: 'ary',
            label: "map(['6', '8', '10'], ary(parseInt, 1))",
            input: "map(['6', '8', '10'], ary(parseInt, 1))",
            legacy: 'ary',
            run: function (fn) {
                var map = require('lodash/map');
                return map(['6', '8', '10'], fn(parseInt, 1));
            },
            expected: function () {
                return [6, 8, 10];
            }
        },
        {
            name: 'at',
            label: "at(object, ['a[0].b.c', 'a[1]'])",
            input: "at(object, ['a[0].b.c', 'a[1]'])",
            legacy: 'at',
            run: function (fn) {
                var object = { a: [{ b: { c: 3 } }, 4] };
                return fn(object, ['a[0].b.c', 'a[1]']);
            },
            expected: function () {
                return [3, 4];
            }
        },
        {
            name: 'attempt',
            label: "attempt(function () { throw new Error('bad selector'); })",
            input: "attempt(function () { throw new Error('bad selector'); })",
            legacy: 'attempt',
            run: function (fn) {
                var caught = fn(function () {
                    throw new Error('bad selector');
                });
                return caught && caught.message;
            },
            expected: function () {
                return 'bad selector';
            }
        },
        {
            name: 'bindAll',
            label: 'bindAll([1, 2, 3])',
            input: 'bindAll([1, 2, 3])',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return [1, 2, 3];
            }
        },
        {
            name: 'camelCase',
            label: "camelCase('Foo Bar')",
            input: "camelCase('Foo Bar')",
            legacy: 'camelCase',
            run: function (fn) {
                return fn('Foo Bar');
            },
            expected: function () {
                return 'fooBar';
            }
        },
        {
            name: 'camelCase',
            legacy: 'camelCase',
            label: "camelCase('--foo-bar--')",
            input: "camelCase('--foo-bar--')",
            run: function (fn) {
                return fn('--foo-bar--');
            },
            expected: function () {
                return 'fooBar';
            }
        },
        {
            name: 'capitalize',
            label: "capitalize('FRED')",
            input: "capitalize('FRED')",
            legacy: 'capitalize',
            run: function (fn) {
                return fn('FRED');
            },
            expected: function () {
                return 'Fred';
            }
        },
        {
            name: 'castArray',
            label: 'castArray(1)',
            input: 'castArray(1)',
            legacy: 'castArray',
            run: function (fn) {
                return fn(1);
            },
            expected: function () {
                return [1];
            }
        },
        {
            name: 'castArray',
            legacy: 'castArray',
            label: "castArray({ 'a': 1 })",
            input: "castArray({ 'a': 1 })",
            run: function (fn) {
                return fn({ a: 1 });
            },
            expected: function () {
                return [{ a: 1 }];
            }
        },
        {
            name: 'ceil',
            label: 'ceil(4.006)',
            input: 'ceil(4.006)',
            legacy: 'ceil',
            run: function (fn) {
                return fn(4.006);
            },
            expected: function () {
                return 5;
            }
        },
        {
            name: 'ceil',
            legacy: 'ceil',
            label: 'ceil(6.004, 2)',
            input: 'ceil(6.004, 2)',
            run: function (fn) {
                return fn(6.004, 2);
            },
            expected: function () {
                return 6.01;
            }
        },
        {
            name: 'chain',
            label: 'chain(1, 2)',
            input: 'chain(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {
                    __wrapped__: 1, __actions__: [], __chain__: true, __index__: 0
                };
            }
        },
        {
            name: 'chunk',
            label: "chunk(['a', 'b', 'c', 'd'], 2)",
            input: "chunk(['a', 'b', 'c', 'd'], 2)",
            legacy: 'chunk',
            run: function (fn) {
                return fn(['a', 'b', 'c', 'd'], 2);
            },
            expected: function () {
                return [['a', 'b'], ['c', 'd']];
            }
        },
        {
            name: 'chunk',
            legacy: 'chunk',
            label: "chunk(['a', 'b', 'c', 'd'], 3)",
            input: "chunk(['a', 'b', 'c', 'd'], 3)",
            run: function (fn) {
                return fn(['a', 'b', 'c', 'd'], 3);
            },
            expected: function () {
                return [['a', 'b', 'c'], ['d']];
            }
        },
        {
            name: 'clamp',
            label: 'clamp(-10, -5, 5)',
            input: 'clamp(-10, -5, 5)',
            legacy: 'clamp',
            run: function (fn) {
                return fn(-10, -5, 5);
            },
            expected: function () {
                return -5;
            }
        },
        {
            name: 'clamp',
            legacy: 'clamp',
            label: 'clamp(10, -5, 5)',
            input: 'clamp(10, -5, 5)',
            run: function (fn) {
                return fn(10, -5, 5);
            },
            expected: function () {
                return 5;
            }
        },
        {
            name: 'clone',
            label: 'clone(1, 2)',
            input: 'clone(1, 2)',
            legacy: 'clone',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'cloneDeep',
            label: 'cloneDeep(1, 2)',
            input: 'cloneDeep(1, 2)',
            legacy: 'cloneDeep',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'cloneDeepWith',
            label: 'cloneDeepWith(1, 2)',
            input: 'cloneDeepWith(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'cloneJSON',
            label: 'cloneJSON(1, 2)',
            input: 'cloneJSON(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'cloneWith',
            label: 'cloneWith(1, 2)',
            input: 'cloneWith(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'compact',
            label: "compact([0, 1, false, 2, '', 3])",
            input: "compact([0, 1, false, 2, '', 3])",
            legacy: 'compact',
            run: function (fn) {
                return fn([0, 1, false, 2, '', 3]);
            },
            expected: function () {
                return [1, 2, 3];
            }
        },
        {
            name: 'concat',
            label: 'concat(1, 2)',
            input: 'concat(1, 2)',
            legacy: 'concat',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [1, 2];
            }
        },
        {
            name: 'conformsTo',
            label: "conformsTo(object, { 'b': function(n) { return n > 1; } })",
            input: "conformsTo(object, { 'b': function(n) { return n > 1; } })",
            legacy: 'conformsTo',
            run: function (fn) {
                var object = { a: 1, b: 2 };
                return fn(object, { b: function (n) { return n > 1; } });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'conformsTo',
            legacy: 'conformsTo',
            label: "conformsTo(object, { 'b': function(n) { return n > 2; } })",
            input: "conformsTo(object, { 'b': function(n) { return n > 2; } })",
            run: function (fn) {
                var object = { a: 1, b: 2 };
                return fn(object, { b: function (n) { return n > 2; } });
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'countBy',
            label: 'countBy([6.1, 4.2, 6.3], Math.floor)',
            input: 'countBy([6.1, 4.2, 6.3], Math.floor)',
            legacy: 'countBy',
            run: function (fn) {
                return fn([6.1, 4.2, 6.3], Math.floor);
            },
            expected: function () {
                return { 4: 1, 6: 2 };
            }
        },
        {
            name: 'countBy',
            legacy: 'countBy',
            label: "countBy(['one', 'two', 'three'], 'length')",
            input: "countBy(['one', 'two', 'three'], 'length')",
            run: function (fn) {
                return fn(['one', 'two', 'three'], 'length');
            },
            expected: function () {
                return { 3: 2, 5: 1 };
            }
        },
        {
            name: 'create',
            label: 'create(1, 2)',
            input: 'create(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'curry',
            label: 'curried(1)(2)(3)',
            input: 'curried(1)(2)(3)',
            legacy: 'curry',
            run: function () {
                var curry = require('lodash/curry');
                var abc = function (a, b, c) {
                    return [a, b, c];
                };
                var curried = curry(abc);
                return curried(1)(2)(3);
            },
            expected: function () {
                return [1, 2, 3];
            }
        },
        {
            name: 'curry',
            legacy: 'curry',
            label: 'curried(1, 2)(3)',
            input: 'curried(1, 2)(3)',
            run: function () {
                var curry = require('lodash/curry');
                var abc = function (a, b, c) {
                    return [a, b, c];
                };
                var curried = curry(abc);
                return curried(1, 2)(3);
            },
            expected: function () {
                return [1, 2, 3];
            }
        },
        {
            name: 'curryRight',
            label: 'curried(3)(2)(1)',
            input: 'curried(3)(2)(1)',
            run: function () {
                var curryRight = require('lodash/curryRight');
                var abc = function (a, b, c) {
                    return [a, b, c];
                };
                var curried = curryRight(abc);
                return curried(3)(2)(1);
            },
            expected: function () {
                return [1, 2, 3];
            }
        },
        {
            name: 'curryRight',
            label: 'curried(2, 3)(1)',
            input: 'curried(2, 3)(1)',
            run: function () {
                var curryRight = require('lodash/curryRight');
                var abc = function (a, b, c) {
                    return [a, b, c];
                };
                var curried = curryRight(abc);
                return curried(2, 3)(1);
            },
            expected: function () {
                return [1, 2, 3];
            }
        },
        {
            name: 'deburr',
            label: "deburr('déjà vu')",
            input: "deburr('déjà vu')",
            legacy: 'deburr',
            run: function (fn) {
                return fn('déjà vu');
            },
            expected: function () {
                return 'deja vu';
            }
        },
        {
            name: 'defaultTo',
            label: 'defaultTo(1, 10)',
            input: 'defaultTo(1, 10)',
            legacy: 'defaultTo',
            run: function (fn) {
                return fn(1, 10);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'defaultTo',
            legacy: 'defaultTo',
            label: 'defaultTo(undefined, 10)',
            input: 'defaultTo(undefined, 10)',
            run: function (fn) {
                return fn(undefined, 10);
            },
            expected: function () {
                return 10;
            }
        },
        {
            name: 'defaultToAny',
            label: 'defaultToAny(1, 10, 20)',
            input: 'defaultToAny(1, 10, 20)',
            legacy: 'defaultToAny',
            run: function (fn) {
                return fn(1, 10, 20);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'defaultToAny',
            legacy: 'defaultToAny',
            label: 'defaultToAny(undefined, [10, 20])',
            input: 'defaultToAny(undefined, [10, 20])',
            run: function (fn) {
                return fn(undefined, [10, 20]);
            },
            expected: function () {
                return 10;
            }
        },
        {
            name: 'defaults',
            label: "defaults({ 'a': 1 }, { 'b': 2 }, { 'a': 3 })",
            input: "defaults({ 'a': 1 }, { 'b': 2 }, { 'a': 3 })",
            legacy: 'defaults',
            run: function (fn) {
                return fn({ a: 1 }, { b: 2 }, { a: 3 });
            },
            expected: function () {
                return { a: 1, b: 2 };
            }
        },
        {
            name: 'defaultsDeep',
            label: "defaultsDeep({ 'a': { 'b': 2 } }, { 'a': { 'b': 1, 'c': 3 } })",
            input: "defaultsDeep({ 'a': { 'b': 2 } }, { 'a': { 'b': 1, 'c': 3 } })",
            legacy: 'defaultsDeep',
            run: function (fn) {
                return fn({ a: { b: 2 } }, { a: { b: 1, c: 3 } });
            },
            expected: function () {
                return { a: { b: 2, c: 3 } };
            }
        }
    ];
}

module.exports = cases;
