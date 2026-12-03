'use strict';

/**
 * Ramda cases, group 4.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'isNotEmpty',
            label: 'R.isNotEmpty([1, 2, 3])',
            input: 'R.isNotEmpty([1, 2, 3])',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isNotEmpty',
            label: 'R.isNotEmpty([])',
            input: 'R.isNotEmpty([])',
            run: function (fn) {
                return fn([]);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isNotNil',
            label: 'R.isNotNil(null)',
            input: 'R.isNotNil(null)',
            run: function (fn) {
                return fn(null);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isNotNil',
            label: 'R.isNotNil(undefined)',
            input: 'R.isNotNil(undefined)',
            run: function (fn) {
                return fn(undefined);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'join',
            label: "R.join('|', [1, 2, 3])",
            input: "R.join('|', [1, 2, 3])",
            run: function (fn) {
                return fn('|', [1, 2, 3]);
            },
            expected: function () {
                return '1|2|3';
            }
        },
        {
            name: 'keys',
            legacy: 'keys',
            label: 'R.keys({a: 1, b: 2, c: 3})',
            input: 'R.keys({a: 1, b: 2, c: 3})',
            run: function (fn) {
                return fn({ a: 1, b: 2, c: 3 });
            },
            expected: function () {
                return ['a', 'b', 'c'];
            }
        },
        {
            name: 'keysIn',
            label: 'R.keysIn(f)',
            input: 'R.keysIn(f)',
            run: function (fn) {
                var F = function () { this.x = 'X'; };
                F.prototype.y = 'Y';
                var f = new F();
                return fn(f);
            },
            expected: function () {
                return ['x', 'y'];
            }
        },
        {
            name: 'last',
            label: 'R.last([1, 2, 3])',
            input: 'R.last([1, 2, 3])',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'last',
            label: 'R.last([1])',
            input: 'R.last([1])',
            run: function (fn) {
                return fn([1]);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'lastIndexOf',
            label: 'R.lastIndexOf(3, [-1,3,3,0,1,2,3,4])',
            input: 'R.lastIndexOf(3, [-1,3,3,0,1,2,3,4])',
            run: function (fn) {
                return fn(3, [-1, 3, 3, 0, 1, 2, 3, 4]);
            },
            expected: function () {
                return 6;
            }
        },
        {
            name: 'lastIndexOf',
            label: 'R.lastIndexOf(10, [1,2,3,4])',
            input: 'R.lastIndexOf(10, [1,2,3,4])',
            run: function (fn) {
                return fn(10, [1, 2, 3, 4]);
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'length',
            label: 'R.length([])',
            input: 'R.length([])',
            run: function (fn) {
                return fn([]);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'length',
            label: 'R.length([1, 2, 3])',
            input: 'R.length([1, 2, 3])',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'lensIndex',
            label: "R.set(R.lensIndex(3), 'x', ['a', 'b', 'c'])",
            input: "R.set(R.lensIndex(3), 'x', ['a', 'b', 'c'])",
            run: function (fn) {
                var R = require('ramda/index');
                return R.set(fn(3), 'x', ['a', 'b', 'c']);
            },
            expected: function () {
                return ['a', 'b', 'c'];
            }
        },
        {
            name: 'lt',
            label: 'R.lt(2, 1)',
            input: 'R.lt(2, 1)',
            run: function (fn) {
                return fn(2, 1);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'lt',
            label: 'R.lt(2, 2)',
            input: 'R.lt(2, 2)',
            run: function (fn) {
                return fn(2, 2);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'lte',
            label: 'R.lte(2, 1)',
            input: 'R.lte(2, 1)',
            run: function (fn) {
                return fn(2, 1);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'lte',
            label: 'R.lte(2, 2)',
            input: 'R.lte(2, 2)',
            run: function (fn) {
                return fn(2, 2);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'map',
            legacy: 'map',
            label: 'R.map(double, [1, 2, 3])',
            input: 'R.map(double, [1, 2, 3])',
            run: function (fn) {
                var double = function (x) { return x * 2; };
                return fn(double, [1, 2, 3]);
            },
            expected: function () {
                return [2, 4, 6];
            }
        },
        {
            name: 'map',
            label: 'R.map(double, {x: 1, y: 2, z: 3})',
            input: 'R.map(double, {x: 1, y: 2, z: 3})',
            run: function (fn) {
                var double = function (x) { return x * 2; };
                return fn(double, { x: 1, y: 2, z: 3 });
            },
            expected: function () {
                return { x: 2, y: 4, z: 6 };
            }
        },
        {
            name: 'match',
            label: "R.match(/([a-z]a)/g, 'bananas')",
            input: "R.match(/([a-z]a)/g, 'bananas')",
            run: function (fn) {
                return fn(/([a-z]a)/g, 'bananas');
            },
            expected: function () {
                return ['ba', 'na', 'na'];
            }
        },
        {
            name: 'match',
            label: "R.match(/a/, 'b')",
            input: "R.match(/a/, 'b')",
            run: function (fn) {
                return fn(/a/, 'b');
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'mathMod',
            label: 'R.mathMod(-17, 5)',
            input: 'R.mathMod(-17, 5)',
            run: function (fn) {
                return fn(-17, 5);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'mathMod',
            label: 'R.mathMod(17, 5)',
            input: 'R.mathMod(17, 5)',
            run: function (fn) {
                return fn(17, 5);
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'max',
            legacy: 'max',
            label: 'R.max(789, 123)',
            input: 'R.max(789, 123)',
            run: function (fn) {
                return fn(789, 123);
            },
            expected: function () {
                return 789;
            }
        },
        {
            name: 'max',
            label: "R.max('a', 'b')",
            input: "R.max('a', 'b')",
            run: function (fn) {
                return fn('a', 'b');
            },
            expected: function () {
                return 'b';
            }
        },
        {
            name: 'maxBy',
            label: 'R.maxBy(square, -3, 2)',
            input: 'R.maxBy(square, -3, 2)',
            run: function (fn) {
                var square = function (n) { return n * n; };
                return fn(square, -3, 2);
            },
            expected: function () {
                return -3;
            }
        },
        {
            name: 'maxBy',
            label: 'R.reduce(R.maxBy(square), 0, [3, -5, 4, 1, -2])',
            input: 'R.reduce(R.maxBy(square), 0, [3, -5, 4, 1, -2])',
            run: function (fn) {
                var R = require('ramda/index');
                var square = function (n) { return n * n; };
                return R.reduce(fn(square), 0, [3, -5, 4, 1, -2]);
            },
            expected: function () {
                return -5;
            }
        },
        {
            name: 'mean',
            legacy: 'mean',
            label: 'R.mean([2, 7, 9])',
            input: 'R.mean([2, 7, 9])',
            run: function (fn) {
                return fn([2, 7, 9]);
            },
            expected: function () {
                return 6;
            }
        },
        {
            name: 'median',
            label: 'R.median([2, 9, 7])',
            input: 'R.median([2, 9, 7])',
            run: function (fn) {
                return fn([2, 9, 7]);
            },
            expected: function () {
                return 7;
            }
        },
        {
            name: 'median',
            label: 'R.median([7, 2, 10, 9])',
            input: 'R.median([7, 2, 10, 9])',
            run: function (fn) {
                return fn([7, 2, 10, 9]);
            },
            expected: function () {
                return 8;
            }
        },
        {
            name: 'mergeAll',
            label: 'R.mergeAll([{foo:1},{bar:2},{baz:3}])',
            input: 'R.mergeAll([{foo:1},{bar:2},{baz:3}])',
            run: function (fn) {
                return fn([{ foo: 1 }, { bar: 2 }, { baz: 3 }]);
            },
            expected: function () {
                return { foo: 1, bar: 2, baz: 3 };
            }
        },
        {
            name: 'mergeAll',
            label: 'R.mergeAll([{foo:1},{foo:2},{bar:2}])',
            input: 'R.mergeAll([{foo:1},{foo:2},{bar:2}])',
            run: function (fn) {
                return fn([{ foo: 1 }, { foo: 2 }, { bar: 2 }]);
            },
            expected: function () {
                return { foo: 2, bar: 2 };
            }
        },
        {
            name: 'mergeLeft',
            label: "R.mergeLeft({ 'age': 40 }, { 'name': 'fred', 'age': 10 })",
            input: "R.mergeLeft({ 'age': 40 }, { 'name': 'fred', 'age': 10 })",
            run: function (fn) {
                return fn({ age: 40 }, { name: 'fred', age: 10 });
            },
            expected: function () {
                return { name: 'fred', age: 40 };
            }
        },
        {
            name: 'mergeRight',
            label: "R.mergeRight({ 'name': 'fred', 'age': 10 }, { 'age': 40 })",
            input: "R.mergeRight({ 'name': 'fred', 'age': 10 }, { 'age': 40 })",
            run: function (fn) {
                return fn({ name: 'fred', age: 10 }, { age: 40 });
            },
            expected: function () {
                return { name: 'fred', age: 40 };
            }
        },
        {
            name: 'min',
            label: 'R.min(789, 123)',
            input: 'R.min(789, 123)',
            run: function (fn) {
                return fn(789, 123);
            },
            expected: function () {
                return 123;
            }
        },
        {
            name: 'min',
            label: "R.min('a', 'b')",
            input: "R.min('a', 'b')",
            run: function (fn) {
                return fn('a', 'b');
            },
            expected: function () {
                return 'a';
            }
        },
        {
            name: 'minBy',
            label: 'R.minBy(square, -3, 2)',
            input: 'R.minBy(square, -3, 2)',
            run: function (fn) {
                var square = function (n) { return n * n; };
                return fn(square, -3, 2);
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'minBy',
            label: 'R.reduce(R.minBy(square), Infinity, [3, -5, 4, 1, -2])',
            input: 'R.reduce(R.minBy(square), Infinity, [3, -5, 4, 1, -2])',
            run: function (fn) {
                var R = require('ramda/index');
                var square = function (n) { return n * n; };
                return R.reduce(fn(square), Infinity, [3, -5, 4, 1, -2]);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'modify',
            label: "R.modify('age', R.add(1), person)",
            input: "R.modify('age', R.add(1), person)",
            run: function (fn) {
                var R = require('ramda/index');
                var person = { name: 'James', age: 20, pets: ['dog', 'cat'] };
                return fn('age', R.add(1), person);
            },
            expected: function () {
                return { name: 'James', age: 21, pets: ['dog', 'cat'] };
            }
        }
    ];
}

module.exports = cases;
