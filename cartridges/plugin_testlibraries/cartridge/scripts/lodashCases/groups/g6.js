'use strict';

/**
 * Lodash cases, group 6.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'mixin',
            label: 'mixin(1, 2)',
            input: 'mixin(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'multiply',
            label: 'multiply(6, 4)',
            input: 'multiply(6, 4)',
            legacy: 'multiply',
            run: function (fn) {
                return fn(6, 4);
            },
            expected: function () {
                return 24;
            }
        },
        {
            name: 'noop',
            label: 'times(2, noop)',
            input: 'times(2, noop)',
            legacy: 'noop',
            run: function () {
                var times = require('lodash/times');
                var noop = require('lodash/noop');
                return times(2, noop);
            },
            expected: function () {
                return [null, null];
            }
        },
        {
            name: 'nth',
            label: 'nth(array, 1)',
            input: 'nth(array, 1)',
            legacy: 'nth',
            run: function (fn) {
                var array = ['a', 'b', 'c', 'd'];
                return fn(array, 1);
            },
            expected: function () {
                return 'b';
            }
        },
        {
            name: 'nth',
            legacy: 'nth',
            label: 'nth(array, -2)',
            input: 'nth(array, -2)',
            run: function (fn) {
                var array = ['a', 'b', 'c', 'd'];
                return fn(array, -2);
            },
            expected: function () {
                return 'c';
            }
        },
        {
            name: 'nthArg',
            label: "func('a', 'b', 'c', 'd')",
            input: "func('a', 'b', 'c', 'd')",
            legacy: 'nthArg',
            run: function () {
                var nthArg = require('lodash/nthArg');
                var func = nthArg(1);
                return func('a', 'b', 'c', 'd');
            },
            expected: function () {
                return 'b';
            }
        },
        {
            name: 'nthArg',
            legacy: 'nthArg',
            label: "func('a', 'b', 'c', 'd')",
            input: "func('a', 'b', 'c', 'd')",
            run: function () {
                var nthArg = require('lodash/nthArg');
                var func = nthArg(1);
                func = nthArg(-2);
                return func('a', 'b', 'c', 'd');
            },
            expected: function () {
                return 'c';
            }
        },
        {
            name: 'omit',
            label: "omit(object, ['a', 'c'])",
            input: "omit(object, ['a', 'c'])",
            legacy: 'omit',
            run: function (fn) {
                var object = { a: 1, b: '2', c: 3 };
                return fn(object, ['a', 'c']);
            },
            expected: function () {
                return { b: '2' };
            }
        },
        {
            name: 'omitBy',
            label: 'omitBy(object, isNumber)',
            input: 'omitBy(object, isNumber)',
            legacy: 'omitBy',
            run: function (fn) {
                var isNumber = require('lodash/isNumber');
                var object = { a: 1, b: '2', c: 3 };
                return fn(object, isNumber);
            },
            expected: function () {
                return { b: '2' };
            }
        },
        {
            name: 'orderBy',
            label: 'orderBy(1, 2)',
            input: 'orderBy(1, 2)',
            legacy: 'orderBy',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'over',
            label: 'func(1, 2, 3, 4)',
            input: 'func(1, 2, 3, 4)',
            legacy: 'over',
            run: function () {
                var over = require('lodash/over');
                var func = over([Math.max, Math.min]);
                return func(1, 2, 3, 4);
            },
            expected: function () {
                return [4, 1];
            }
        },
        {
            name: 'overEvery',
            legacy: 'overEvery',
            label: 'func(null)',
            input: 'func(null)',
            run: function () {
                var overEvery = require('lodash/overEvery');
                var func = overEvery([Boolean, isFinite]);
                return func(null);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'overSome',
            label: "func('1')",
            input: "func('1')",
            legacy: 'overSome',
            run: function () {
                var overSome = require('lodash/overSome');
                var func = overSome([Boolean, isFinite]);
                return func('1');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'pad',
            label: "pad('abc', 8)",
            input: "pad('abc', 8)",
            legacy: 'pad',
            run: function (fn) {
                return fn('abc', 8);
            },
            expected: function () {
                return '  abc   ';
            }
        },
        {
            name: 'pad',
            legacy: 'pad',
            label: "pad('abc', 8, '_-')",
            input: "pad('abc', 8, '_-')",
            run: function (fn) {
                return fn('abc', 8, '_-');
            },
            expected: function () {
                return '_-abc_-_';
            }
        },
        {
            name: 'padEnd',
            label: "padEnd('abc', 6)",
            input: "padEnd('abc', 6)",
            legacy: 'padEnd',
            run: function (fn) {
                return fn('abc', 6);
            },
            expected: function () {
                return 'abc   ';
            }
        },
        {
            name: 'padEnd',
            legacy: 'padEnd',
            label: "padEnd('abc', 6, '_-')",
            input: "padEnd('abc', 6, '_-')",
            run: function (fn) {
                return fn('abc', 6, '_-');
            },
            expected: function () {
                return 'abc_-_';
            }
        },
        {
            name: 'padStart',
            label: "padStart('abc', 6)",
            input: "padStart('abc', 6)",
            legacy: 'padStart',
            run: function (fn) {
                return fn('abc', 6);
            },
            expected: function () {
                return '   abc';
            }
        },
        {
            name: 'padStart',
            legacy: 'padStart',
            label: "padStart('abc', 6, '_-')",
            input: "padStart('abc', 6, '_-')",
            run: function (fn) {
                return fn('abc', 6, '_-');
            },
            expected: function () {
                return '_-_abc';
            }
        },
        {
            name: 'parseInt',
            label: "parseInt('08')",
            input: "parseInt('08')",
            legacy: 'parseInt',
            run: function (fn) {
                return fn('08');
            },
            expected: function () {
                return 8;
            }
        },
        {
            name: 'partition',
            label: 'partition(1, 2)',
            input: 'partition(1, 2)',
            legacy: 'partition',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [[], []];
            }
        },
        {
            name: 'pick',
            label: "pick(object, ['a', 'c'])",
            input: "pick(object, ['a', 'c'])",
            legacy: 'pick',
            run: function (fn) {
                var object = { a: 1, b: '2', c: 3 };
                return fn(object, ['a', 'c']);
            },
            expected: function () {
                return { a: 1, c: 3 };
            }
        },
        {
            name: 'pickBy',
            label: 'pickBy(object, isNumber)',
            input: 'pickBy(object, isNumber)',
            legacy: 'pickBy',
            run: function (fn) {
                var isNumber = require('lodash/isNumber');
                var object = { a: 1, b: '2', c: 3 };
                return fn(object, isNumber);
            },
            expected: function () {
                return { a: 1, c: 3 };
            }
        },
        {
            name: 'propertyOf',
            label: "map(['a[2]', 'c[0]'], propertyOf(object))",
            input: "map(['a[2]', 'c[0]'], propertyOf(object))",
            legacy: 'propertyOf',
            run: function (fn) {
                var map = require('lodash/map');
                var array = [0, 1, 2];
                var object = { a: array, b: array, c: array };
                return map(['a[2]', 'c[0]'], fn(object));
            },
            expected: function () {
                return [2, 0];
            }
        },
        {
            name: 'propertyOf',
            legacy: 'propertyOf',
            label: "map([['a', '2'], ['c', '0']], propertyOf(object))",
            input: "map([['a', '2'], ['c', '0']], propertyOf(object))",
            run: function (fn) {
                var map = require('lodash/map');
                var array = [0, 1, 2];
                var object = { a: array, b: array, c: array };
                return map([['a', '2'], ['c', '0']], fn(object));
            },
            expected: function () {
                return [2, 0];
            }
        },
        {
            name: 'pull',
            label: 'pull(1, 2)',
            input: 'pull(1, 2)',
            legacy: 'pull',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'pullAll',
            label: 'pullAll(1, 2)',
            input: 'pullAll(1, 2)',
            legacy: 'pullAll',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'pullAllBy',
            label: 'pullAllBy(1, 2)',
            input: 'pullAllBy(1, 2)',
            legacy: 'pullAllBy',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'pullAllWith',
            label: 'pullAllWith(1, 2)',
            input: 'pullAllWith(1, 2)',
            legacy: 'pullAllWith',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'pullAt',
            label: 'pullAt(1, 2)',
            input: 'pullAt(1, 2)',
            legacy: 'pullAt',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [null];
            }
        },
        {
            name: 'range',
            label: 'range(4)',
            input: 'range(4)',
            legacy: 'range',
            run: function (fn) {
                return fn(4);
            },
            expected: function () {
                return [0, 1, 2, 3];
            }
        },
        {
            name: 'range',
            legacy: 'range',
            label: 'range(-4)',
            input: 'range(-4)',
            run: function (fn) {
                return fn(-4);
            },
            expected: function () {
                return [0, -1, -2, -3];
            }
        },
        {
            name: 'rangeRight',
            label: 'rangeRight(4)',
            input: 'rangeRight(4)',
            legacy: 'rangeRight',
            run: function (fn) {
                return fn(4);
            },
            expected: function () {
                return [3, 2, 1, 0];
            }
        },
        {
            name: 'rangeRight',
            legacy: 'rangeRight',
            label: 'rangeRight(-4)',
            input: 'rangeRight(-4)',
            run: function (fn) {
                return fn(-4);
            },
            expected: function () {
                return [-3, -2, -1, 0];
            }
        },
        {
            name: 'rearg',
            label: "rearged('b', 'c', 'a')",
            input: "rearged('b', 'c', 'a')",
            legacy: 'rearg',
            run: function () {
                var rearg = require('lodash/rearg');
                var rearged = rearg(function (a, b, c) {
                    return [a, b, c];
                }, [2, 0, 1]);
                return rearged('b', 'c', 'a');
            },
            expected: function () {
                return ['a', 'b', 'c'];
            }
        },
        {
            name: 'reduce',
            label: 'reduce([1, 2, 3])',
            input: 'reduce([1, 2, 3])',
            legacy: 'reduce',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'reduceRight',
            label: 'reduceRight([1, 2, 3])',
            input: 'reduceRight([1, 2, 3])',
            legacy: 'reduceRight',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'reject',
            label: 'reject(1, 2)',
            input: 'reject(1, 2)',
            legacy: 'reject',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'remove',
            label: 'remove(1, 2)',
            input: 'remove(1, 2)',
            legacy: 'remove',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'repeat',
            label: "repeat('*', 3)",
            input: "repeat('*', 3)",
            legacy: 'repeat',
            run: function (fn) {
                return fn('*', 3);
            },
            expected: function () {
                return '***';
            }
        }
    ];
}

module.exports = cases;
