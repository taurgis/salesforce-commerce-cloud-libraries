'use strict';

/**
 * Lodash cases, group 1.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'difference',
            label: 'difference([2, 1], [2, 3])',
            input: 'difference([2, 1], [2, 3])',
            legacy: 'difference',
            run: function (fn) {
                return fn([2, 1], [2, 3]);
            },
            expected: function () {
                return [1];
            }
        },
        {
            name: 'differenceBy',
            label: 'differenceBy([2.1, 1.2], [2.3, 3.4], Math.floor)',
            input: 'differenceBy([2.1, 1.2], [2.3, 3.4], Math.floor)',
            legacy: 'differenceBy',
            run: function (fn) {
                return fn([2.1, 1.2], [2.3, 3.4], Math.floor);
            },
            expected: function () {
                return [1.2];
            }
        },
        {
            name: 'differenceWith',
            label: "differenceWith(objects, [{ 'x': 1, 'y': 2 }], isEqual)",
            input: "differenceWith(objects, [{ 'x': 1, 'y': 2 }], isEqual)",
            legacy: 'differenceWith',
            run: function (fn) {
                var isEqual = require('lodash/isEqual');
                var objects = [{ x: 1, y: 2 }, { x: 2, y: 1 }];
                return fn(objects, [{ x: 1, y: 2 }], isEqual);
            },
            expected: function () {
                return [{ x: 2, y: 1 }];
            }
        },
        {
            name: 'divide',
            label: 'divide(6, 4)',
            input: 'divide(6, 4)',
            legacy: 'divide',
            run: function (fn) {
                return fn(6, 4);
            },
            expected: function () {
                return 1.5;
            }
        },
        {
            name: 'drop',
            label: 'drop([1, 2, 3])',
            input: 'drop([1, 2, 3])',
            legacy: 'drop',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return [2, 3];
            }
        },
        {
            name: 'drop',
            legacy: 'drop',
            label: 'drop([1, 2, 3], 2)',
            input: 'drop([1, 2, 3], 2)',
            run: function (fn) {
                return fn([1, 2, 3], 2);
            },
            expected: function () {
                return [3];
            }
        },
        {
            name: 'dropRight',
            label: 'dropRight([1, 2, 3])',
            input: 'dropRight([1, 2, 3])',
            legacy: 'dropRight',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return [1, 2];
            }
        },
        {
            name: 'dropRight',
            legacy: 'dropRight',
            label: 'dropRight([1, 2, 3], 2)',
            input: 'dropRight([1, 2, 3], 2)',
            run: function (fn) {
                return fn([1, 2, 3], 2);
            },
            expected: function () {
                return [1];
            }
        },
        {
            name: 'dropRightWhile',
            label: 'dropRightWhile(1, 2)',
            input: 'dropRightWhile(1, 2)',
            legacy: 'dropRightWhile',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'dropWhile',
            label: 'dropWhile(1, 2)',
            input: 'dropWhile(1, 2)',
            legacy: 'dropWhile',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'each',
            label: 'each(1, 2)',
            input: 'each(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'eachRight',
            label: 'eachRight(1, 2)',
            input: 'eachRight(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'endsWith',
            label: "endsWith('abc', 'c')",
            input: "endsWith('abc', 'c')",
            legacy: 'endsWith',
            run: function (fn) {
                return fn('abc', 'c');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'endsWith',
            legacy: 'endsWith',
            label: "endsWith('abc', 'b')",
            input: "endsWith('abc', 'b')",
            run: function (fn) {
                return fn('abc', 'b');
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'entries',
            label: 'entries(1, 2)',
            input: 'entries(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'entriesIn',
            label: 'entriesIn(1, 2)',
            input: 'entriesIn(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'eq',
            label: 'eq(object, object)',
            input: 'eq(object, object)',
            legacy: 'eq',
            run: function (fn) {
                var object = { a: 1 };
                return fn(object, object);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'eq',
            legacy: 'eq',
            label: 'eq(object, other)',
            input: 'eq(object, other)',
            run: function (fn) {
                var object = { a: 1 };
                var other = { a: 1 };
                return fn(object, other);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'eqDeep',
            label: 'isEqual(object, other)',
            input: 'isEqual(object, other)',
            legacy: 'eqDeep',
            run: function () {
                var isEqual = require('lodash/isEqual');
                var object = { a: 1 };
                var other = { a: 1 };
                return isEqual(object, other);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'eqDeep',
            legacy: 'eqDeep',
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
        },
        {
            name: 'escape',
            label: 'escape(1, 2)',
            input: 'escape(1, 2)',
            legacy: 'escape',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return '1';
            }
        },
        {
            name: 'escapeRegExp',
            label: "escapeRegExp('[lodash](https://lodash.com/)')",
            input: "escapeRegExp('[lodash](https://lodash.com/)')",
            run: function (fn) {
                return fn('[lodash](https://lodash.com/)');
            },
            expected: function () {
                return '\\[lodash\\]\\(https://lodash\\.com/\\)';
            }
        },
        {
            name: 'every',
            label: "every([true, 1, null, 'yes'], Boolean)",
            input: "every([true, 1, null, 'yes'], Boolean)",
            legacy: 'every',
            run: function (fn) {
                return fn([true, 1, null, 'yes'], Boolean);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'everyValue',
            label: "everyValue({ 'a': 0, 'b': 'yes', 'c': false }, Boolean)",
            input: "everyValue({ 'a': 0, 'b': 'yes', 'c': false }, Boolean)",
            legacy: 'everyValue',
            run: function (fn) {
                return fn({ a: 0, b: 'yes', c: false }, Boolean);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'fill',
            label: 'fill(Array(3), 2)',
            input: 'fill(Array(3), 2)',
            legacy: 'fill',
            run: function (fn) {
                var fill = require('lodash/fill');
                var array = [1, 2, 3];
                fill(array, 'a');
                return fn(Array(3), 2);
            },
            expected: function () {
                return [2, 2, 2];
            }
        },
        {
            name: 'fill',
            legacy: 'fill',
            label: "fill([4, 6, 8, 10], '*', 1, 3)",
            input: "fill([4, 6, 8, 10], '*', 1, 3)",
            run: function (fn) {
                var fill = require('lodash/fill');
                var array = [1, 2, 3];
                fill(array, 'a');
                return fn([4, 6, 8, 10], '*', 1, 3);
            },
            expected: function () {
                return [4, '*', '*', 10];
            }
        },
        {
            name: 'filter',
            label: 'filter(1, 2)',
            input: 'filter(1, 2)',
            legacy: 'filter',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'filterObject',
            label: 'filterObject(1, 2)',
            input: 'filterObject(1, 2)',
            legacy: 'filterObject',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'find',
            label: 'find([1, 2, 3])',
            input: 'find([1, 2, 3])',
            legacy: 'find',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'findIndex',
            label: 'findIndex(1, 2)',
            input: 'findIndex(1, 2)',
            legacy: 'findIndex',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'findKey',
            label: 'findKey([1, 2, 3])',
            input: 'findKey([1, 2, 3])',
            legacy: 'findKey',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return '0';
            }
        },
        {
            name: 'findLast',
            label: 'findLast([1, 2, 3, 4], function(n) { return n % 2 == 1; })',
            input: 'findLast([1, 2, 3, 4], function(n) { return n % 2 == 1; })',
            legacy: 'findLast',
            run: function (fn) {
                return fn([1, 2, 3, 4], function (n) { return n % 2 === 1; });
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'findLastIndex',
            label: 'findLastIndex(1, 2)',
            input: 'findLastIndex(1, 2)',
            legacy: 'findLastIndex',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'findLastKey',
            label: 'findLastKey([1, 2, 3])',
            input: 'findLastKey([1, 2, 3])',
            legacy: 'findLastKey',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return '2';
            }
        },
        {
            name: 'words',
            legacy: 'words',
            label: "words('fred, barney, & pebbles', /[^, ]+/g)",
            input: "words('fred, barney, & pebbles', /[^, ]+/g)",
            run: function (fn) {
                return fn('fred, barney, & pebbles', /[^, ]+/g);
            },
            expected: function () {
                return ['fred', 'barney', '&', 'pebbles'];
            }
        },
        {
            name: 'wrap',
            label: "p('fred, barney, & pebbles')",
            input: "p('fred, barney, & pebbles')",
            legacy: 'wrap',
            run: function () {
                var wrap = require('lodash/wrap');
                var escape = require('lodash/escape');
                var p = wrap(escape, function (func, text) {
                    return '<p>' + func(text) + '</p>';
                });
                return p('fred, barney, & pebbles');
            },
            expected: function () {
                return '<p>fred, barney, &amp; pebbles</p>';
            }
        },
        {
            name: 'wrapperLodash',
            label: 'wrapperLodash(1, 2)',
            input: 'wrapperLodash(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {
                    __wrapped__: 1, __actions__: [], __chain__: false, __index__: 0
                };
            }
        },
        {
            name: 'xor',
            label: 'xor([2, 1], [2, 3])',
            input: 'xor([2, 1], [2, 3])',
            legacy: 'xor',
            run: function (fn) {
                return fn([2, 1], [2, 3]);
            },
            expected: function () {
                return [1, 3];
            }
        },
        {
            name: 'xorBy',
            label: 'xorBy([2.1, 1.2], [2.3, 3.4], Math.floor)',
            input: 'xorBy([2.1, 1.2], [2.3, 3.4], Math.floor)',
            legacy: 'xorBy',
            run: function (fn) {
                return fn([2.1, 1.2], [2.3, 3.4], Math.floor);
            },
            expected: function () {
                return [1.2, 3.4];
            }
        },
        {
            name: 'xorBy',
            legacy: 'xorBy',
            label: "xorBy([{ 'x': 1 }], [{ 'x': 2 }, { 'x': 1 }], 'x')",
            input: "xorBy([{ 'x': 1 }], [{ 'x': 2 }, { 'x': 1 }], 'x')",
            run: function (fn) {
                return fn([{ x: 1 }], [{ x: 2 }, { x: 1 }], 'x');
            },
            expected: function () {
                return [{ x: 2 }];
            }
        }
    ];
}

module.exports = cases;
