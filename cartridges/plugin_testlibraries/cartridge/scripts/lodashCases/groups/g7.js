'use strict';

/**
 * Lodash cases, group 7.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'repeat',
            legacy: 'repeat',
            label: "repeat('abc', 2)",
            input: "repeat('abc', 2)",
            run: function (fn) {
                return fn('abc', 2);
            },
            expected: function () {
                return 'abcabc';
            }
        },
        {
            name: 'replace',
            label: "replace('Hi Fred', 'Fred', 'Barney')",
            input: "replace('Hi Fred', 'Fred', 'Barney')",
            legacy: 'replace',
            run: function (fn) {
                return fn('Hi Fred', 'Fred', 'Barney');
            },
            expected: function () {
                return 'Hi Barney';
            }
        },
        {
            name: 'result',
            label: "result({ 'a': [{ 'b': { 'c1': 3, 'c2': function() { return 4; } } }] }, 'a[0].b.c1')",
            input: "result({ 'a': [{ 'b': { 'c1': 3, 'c2': function() { return 4; } } }] }, 'a[0].b.c1')",
            legacy: 'result',
            run: function (fn) {
                return fn({ a: [{ b: { c1: 3, c2: function () { return 4; } } }] }, 'a[0].b.c1');
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'result',
            legacy: 'result',
            label: "result(object, 'a[0].b.c2')",
            input: "result(object, 'a[0].b.c2')",
            run: function (fn) {
                var object = { a: [{ b: { c1: 3, c2: function () { return 4; } } }] };
                return fn(object, 'a[0].b.c2');
            },
            expected: function () {
                return 4;
            }
        },
        {
            name: 'reverse',
            label: 'reverse(array)',
            input: 'reverse(array)',
            legacy: 'reverse',
            run: function (fn) {
                var array = [1, 2, 3];
                return fn(array);
            },
            expected: function () {
                return [3, 2, 1];
            }
        },
        {
            name: 'round',
            label: 'round(4.006)',
            input: 'round(4.006)',
            legacy: 'round',
            run: function (fn) {
                return fn(4.006);
            },
            expected: function () {
                return 4;
            }
        },
        {
            name: 'round',
            legacy: 'round',
            label: 'round(4.006, 2)',
            input: 'round(4.006, 2)',
            run: function (fn) {
                return fn(4.006, 2);
            },
            expected: function () {
                return 4.01;
            }
        },
        {
            name: 'set',
            label: 'set(1, 2)',
            input: 'set(1, 2)',
            legacy: 'set',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'setCustomAttribute',
            label: 'setCustomAttribute(1, 2)',
            input: 'setCustomAttribute(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'setWith',
            label: "setWith(object, '[0][1]', 'a', Object)",
            input: "setWith(object, '[0][1]', 'a', Object)",
            legacy: 'setWith',
            run: function (fn) {
                var object = {};
                return fn(object, '[0][1]', 'a', Object);
            },
            expected: function () {
                return { 0: { 1: 'a' } };
            }
        },
        {
            name: 'size',
            label: 'size([1, 2, 3])',
            input: 'size([1, 2, 3])',
            legacy: 'size',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'size',
            legacy: 'size',
            label: "size({ 'a': 1, 'b': 2 })",
            input: "size({ 'a': 1, 'b': 2 })",
            run: function (fn) {
                return fn({ a: 1, b: 2 });
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'slice',
            label: 'slice(1, 2)',
            input: 'slice(1, 2)',
            legacy: 'slice',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'snakeCase',
            label: "snakeCase('Foo Bar')",
            input: "snakeCase('Foo Bar')",
            legacy: 'snakeCase',
            run: function (fn) {
                return fn('Foo Bar');
            },
            expected: function () {
                return 'foo_bar';
            }
        },
        {
            name: 'snakeCase',
            legacy: 'snakeCase',
            label: "snakeCase('fooBar')",
            input: "snakeCase('fooBar')",
            run: function (fn) {
                return fn('fooBar');
            },
            expected: function () {
                return 'foo_bar';
            }
        },
        {
            name: 'some',
            label: "some([null, 0, 'yes', false], Boolean)",
            input: "some([null, 0, 'yes', false], Boolean)",
            legacy: 'some',
            run: function (fn) {
                return fn([null, 0, 'yes', false], Boolean);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'someValues',
            label: "someValues({ 'a': 0, 'b': 'yes', 'c': false }, Boolean)",
            input: "someValues({ 'a': 0, 'b': 'yes', 'c': false }, Boolean)",
            legacy: 'someValues',
            run: function (fn) {
                return fn({ a: 0, b: 'yes', c: false }, Boolean);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'sortBy',
            label: 'sortBy(1, 2)',
            input: 'sortBy(1, 2)',
            legacy: 'sortBy',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'sortedIndex',
            label: 'sortedIndex([30, 50], 40)',
            input: 'sortedIndex([30, 50], 40)',
            legacy: 'sortedIndex',
            run: function (fn) {
                return fn([30, 50], 40);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'sortedIndexBy',
            label: "sortedIndexBy(objects, { 'x': 4 }, function(o) { return o.x; })",
            input: "sortedIndexBy(objects, { 'x': 4 }, function(o) { return o.x; })",
            legacy: 'sortedIndexBy',
            run: function (fn) {
                var objects = [{ x: 4 }, { x: 5 }];
                return fn(objects, { x: 4 }, function (o) { return o.x; });
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'sortedIndexBy',
            legacy: 'sortedIndexBy',
            label: "sortedIndexBy(objects, { 'x': 4 }, 'x')",
            input: "sortedIndexBy(objects, { 'x': 4 }, 'x')",
            run: function (fn) {
                var objects = [{ x: 4 }, { x: 5 }];
                return fn(objects, { x: 4 }, 'x');
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'sortedIndexOf',
            label: 'sortedIndexOf([4, 5, 5, 5, 6], 5)',
            input: 'sortedIndexOf([4, 5, 5, 5, 6], 5)',
            legacy: 'sortedIndexOf',
            run: function (fn) {
                return fn([4, 5, 5, 5, 6], 5);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'sortedLastIndex',
            label: 'sortedLastIndex([4, 5, 5, 5, 6], 5)',
            input: 'sortedLastIndex([4, 5, 5, 5, 6], 5)',
            run: function (fn) {
                return fn([4, 5, 5, 5, 6], 5);
            },
            expected: function () {
                return 4;
            }
        },
        {
            name: 'sortedLastIndexBy',
            label: "sortedLastIndexBy(objects, { 'x': 4 }, function(o) { return o.x; })",
            input: "sortedLastIndexBy(objects, { 'x': 4 }, function(o) { return o.x; })",
            legacy: 'sortedLastIndexBy',
            run: function (fn) {
                var objects = [{ x: 4 }, { x: 5 }];
                return fn(objects, { x: 4 }, function (o) { return o.x; });
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'sortedLastIndexBy',
            legacy: 'sortedLastIndexBy',
            label: "sortedLastIndexBy(objects, { 'x': 4 }, 'x')",
            input: "sortedLastIndexBy(objects, { 'x': 4 }, 'x')",
            run: function (fn) {
                var objects = [{ x: 4 }, { x: 5 }];
                return fn(objects, { x: 4 }, 'x');
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'sortedLastIndexOf',
            label: 'sortedLastIndexOf([4, 5, 5, 5, 6], 5)',
            input: 'sortedLastIndexOf([4, 5, 5, 5, 6], 5)',
            legacy: 'sortedLastIndexOf',
            run: function (fn) {
                return fn([4, 5, 5, 5, 6], 5);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'sortedUniq',
            label: 'sortedUniq([1, 1, 2])',
            input: 'sortedUniq([1, 1, 2])',
            legacy: 'sortedUniq',
            run: function (fn) {
                return fn([1, 1, 2]);
            },
            expected: function () {
                return [1, 2];
            }
        },
        {
            name: 'sortedUniqBy',
            label: 'sortedUniqBy([1.1, 1.2, 2.3, 2.4], Math.floor)',
            input: 'sortedUniqBy([1.1, 1.2, 2.3, 2.4], Math.floor)',
            legacy: 'sortedUniqBy',
            run: function (fn) {
                return fn([1.1, 1.2, 2.3, 2.4], Math.floor);
            },
            expected: function () {
                return [1.1, 2.3];
            }
        },
        {
            name: 'split',
            label: "split('a-b-c', '-', 2)",
            input: "split('a-b-c', '-', 2)",
            legacy: 'split',
            run: function (fn) {
                return fn('a-b-c', '-', 2);
            },
            expected: function () {
                return ['a', 'b'];
            }
        },
        {
            name: 'spread',
            label: "say(['fred', 'hello'])",
            input: "say(['fred', 'hello'])",
            legacy: 'spread',
            run: function () {
                var spread = require('lodash/spread');
                var say = spread(function (who, what) {
                    return who + ' says ' + what;
                });
                return say(['fred', 'hello']);
            },
            expected: function () {
                return 'fred says hello';
            }
        },
        {
            name: 'startCase',
            label: "startCase('--foo-bar--')",
            input: "startCase('--foo-bar--')",
            legacy: 'startCase',
            run: function (fn) {
                return fn('--foo-bar--');
            },
            expected: function () {
                return 'Foo Bar';
            }
        },
        {
            name: 'startCase',
            legacy: 'startCase',
            label: "startCase('fooBar')",
            input: "startCase('fooBar')",
            run: function (fn) {
                return fn('fooBar');
            },
            expected: function () {
                return 'Foo Bar';
            }
        },
        {
            name: 'startsWith',
            label: 'startsWith(1, 2)',
            input: 'startsWith(1, 2)',
            legacy: 'startsWith',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'stubArray',
            label: 'stubArray(1, 2)',
            input: 'stubArray(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'stubFalse',
            label: 'times(2, stubFalse)',
            input: 'times(2, stubFalse)',
            run: function () {
                var times = require('lodash/times');
                var stubFalse = require('lodash/stubFalse');
                return times(2, stubFalse);
            },
            expected: function () {
                return [false, false];
            }
        },
        {
            name: 'stubObject',
            label: 'stubObject(1, 2)',
            input: 'stubObject(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'stubString',
            label: 'times(2, stubString)',
            input: 'times(2, stubString)',
            run: function () {
                var times = require('lodash/times');
                var stubString = require('lodash/stubString');
                return times(2, stubString);
            },
            expected: function () {
                return ['', ''];
            }
        },
        {
            name: 'stubTrue',
            label: 'times(2, stubTrue)',
            input: 'times(2, stubTrue)',
            run: function () {
                var times = require('lodash/times');
                var stubTrue = require('lodash/stubTrue');
                return times(2, stubTrue);
            },
            expected: function () {
                return [true, true];
            }
        },
        {
            name: 'subtract',
            label: 'subtract(6, 4)',
            input: 'subtract(6, 4)',
            legacy: 'subtract',
            run: function (fn) {
                return fn(6, 4);
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'sum',
            label: 'sum([4, 2, 8, 6])',
            input: 'sum([4, 2, 8, 6])',
            legacy: 'sum',
            run: function (fn) {
                return fn([4, 2, 8, 6]);
            },
            expected: function () {
                return 20;
            }
        }
    ];
}

module.exports = cases;
