'use strict';

/**
 * Ramda cases, group 2.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'concat',
            legacy: 'concat',
            label: 'R.concat([4, 5, 6], [1, 2, 3])',
            input: 'R.concat([4, 5, 6], [1, 2, 3])',
            run: function (fn) {
                return fn([4, 5, 6], [1, 2, 3]);
            },
            expected: function () {
                return [4, 5, 6, 1, 2, 3];
            }
        },
        {
            name: 'concat',
            label: 'R.concat([], [])',
            input: 'R.concat([], [])',
            run: function (fn) {
                return fn([], []);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'count',
            label: 'R.count(even, [1, 2, 3, 4, 5])',
            input: 'R.count(even, [1, 2, 3, 4, 5])',
            run: function (fn) {
                var even = function (x) { return x % 2 === 0; };
                return fn(even, [1, 2, 3, 4, 5]);
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'count',
            label: 'R.map(R.count(even), [[1, 1, 1], [2, 3, 4, 5], [6]])',
            input: 'R.map(R.count(even), [[1, 1, 1], [2, 3, 4, 5], [6]])',
            run: function (fn) {
                var R = require('ramda/index');
                var even = function (x) { return x % 2 === 0; };
                return R.map(fn(even), [[1, 1, 1], [2, 3, 4, 5], [6]]);
            },
            expected: function () {
                return [0, 2, 1];
            }
        },
        {
            name: 'countBy',
            legacy: 'countBy',
            label: 'R.countBy(Math.floor)(numbers)',
            input: 'R.countBy(Math.floor)(numbers)',
            run: function (fn) {
                var numbers = [1.0, 1.1, 1.2, 2.0, 3.0, 2.2];
                return fn(Math.floor)(numbers);
            },
            expected: function () {
                return { 1: 3, 2: 2, 3: 1 };
            }
        },
        {
            name: 'countBy',
            label: 'R.countBy(R.toLower)(letters)',
            input: 'R.countBy(R.toLower)(letters)',
            run: function (fn) {
                var R = require('ramda/index');
                var letters = ['a', 'b', 'A', 'a', 'B', 'c'];
                return fn(R.toLower)(letters);
            },
            expected: function () {
                return { a: 3, b: 2, c: 1 };
            }
        },
        {
            name: 'dec',
            label: 'R.dec(42)',
            input: 'R.dec(42)',
            run: function (fn) {
                return fn(42);
            },
            expected: function () {
                return 41;
            }
        },
        {
            name: 'descendNatural',
            label: "R.sort(R.descendNatural('en', R.identity), ['b', 'a', 'c'])",
            input: "R.sort(R.descendNatural('en', R.identity), ['b', 'a', 'c'])",
            run: function (fn) {
                var R = require('ramda/index');
                return R.sort(fn('en', R.identity), ['b', 'a', 'c']);
            },
            expected: function () {
                return ['c', 'b', 'a'];
            }
        },
        {
            name: 'descendNatural',
            label: "R.sort(R.descendNatural('sv', R.identity), ['b', 'a', 'c'])",
            input: "R.sort(R.descendNatural('sv', R.identity), ['b', 'a', 'c'])",
            run: function (fn) {
                var R = require('ramda/index');
                return R.sort(fn('sv', R.identity), ['b', 'a', 'c']);
            },
            expected: function () {
                return ['c', 'b', 'a'];
            }
        },
        {
            name: 'difference',
            label: 'R.difference([1,2,3,4], [7,6,5,4,3])',
            input: 'R.difference([1,2,3,4], [7,6,5,4,3])',
            run: function (fn) {
                return fn([1, 2, 3, 4], [7, 6, 5, 4, 3]);
            },
            expected: function () {
                return [1, 2];
            }
        },
        {
            name: 'difference',
            label: 'R.difference([7,6,5,4,3], [1,2,3,4])',
            input: 'R.difference([7,6,5,4,3], [1,2,3,4])',
            run: function (fn) {
                return fn([7, 6, 5, 4, 3], [1, 2, 3, 4]);
            },
            expected: function () {
                return [7, 6, 5];
            }
        },
        {
            name: 'dissoc',
            label: "R.dissoc('b', {a: 1, b: 2, c: 3})",
            input: "R.dissoc('b', {a: 1, b: 2, c: 3})",
            run: function (fn) {
                return fn('b', { a: 1, b: 2, c: 3 });
            },
            expected: function () {
                return { a: 1, c: 3 };
            }
        },
        {
            name: 'dissocPath',
            label: "R.dissocPath(['a', 'b', 'c'], {a: {b: {c: 42}}})",
            input: "R.dissocPath(['a', 'b', 'c'], {a: {b: {c: 42}}})",
            run: function (fn) {
                return fn(['a', 'b', 'c'], { a: { b: { c: 42 } } });
            },
            expected: function () {
                return { a: { b: {} } };
            }
        },
        {
            name: 'divide',
            legacy: 'divide',
            label: 'R.divide(71, 100)',
            input: 'R.divide(71, 100)',
            run: function (fn) {
                return fn(71, 100);
            },
            expected: function () {
                return 0.71;
            }
        },
        {
            name: 'drop',
            legacy: 'drop',
            label: "R.drop(1, ['foo', 'bar', 'baz'])",
            input: "R.drop(1, ['foo', 'bar', 'baz'])",
            run: function (fn) {
                return fn(1, ['foo', 'bar', 'baz']);
            },
            expected: function () {
                return ['bar', 'baz'];
            }
        },
        {
            name: 'drop',
            label: "R.drop(2, ['foo', 'bar', 'baz'])",
            input: "R.drop(2, ['foo', 'bar', 'baz'])",
            run: function (fn) {
                return fn(2, ['foo', 'bar', 'baz']);
            },
            expected: function () {
                return ['baz'];
            }
        },
        {
            name: 'dropLast',
            label: "R.dropLast(1, ['foo', 'bar', 'baz'])",
            input: "R.dropLast(1, ['foo', 'bar', 'baz'])",
            run: function (fn) {
                return fn(1, ['foo', 'bar', 'baz']);
            },
            expected: function () {
                return ['foo', 'bar'];
            }
        },
        {
            name: 'dropLast',
            label: "R.dropLast(2, ['foo', 'bar', 'baz'])",
            input: "R.dropLast(2, ['foo', 'bar', 'baz'])",
            run: function (fn) {
                return fn(2, ['foo', 'bar', 'baz']);
            },
            expected: function () {
                return ['foo'];
            }
        },
        {
            name: 'dropLastWhile',
            label: 'R.dropLastWhile(lteThree, [1, 2, 3, 4, 3, 2, 1])',
            input: 'R.dropLastWhile(lteThree, [1, 2, 3, 4, 3, 2, 1])',
            run: function (fn) {
                var lteThree = function (x) { return x <= 3; };
                return fn(lteThree, [1, 2, 3, 4, 3, 2, 1]);
            },
            expected: function () {
                return [1, 2, 3, 4];
            }
        },
        {
            name: 'dropRepeats',
            label: 'R.dropRepeats([1, 1, 1, 2, 3, 4, 4, 2, 2])',
            input: 'R.dropRepeats([1, 1, 1, 2, 3, 4, 4, 2, 2])',
            run: function (fn) {
                return fn([1, 1, 1, 2, 3, 4, 4, 2, 2]);
            },
            expected: function () {
                return [1, 2, 3, 4, 2];
            }
        },
        {
            name: 'dropRepeatsBy',
            label: 'R.dropRepeatsBy(Math.abs, [1, -1, -1, 2, 3, -4, 4, 2, 2])',
            input: 'R.dropRepeatsBy(Math.abs, [1, -1, -1, 2, 3, -4, 4, 2, 2])',
            run: function (fn) {
                return fn(Math.abs, [1, -1, -1, 2, 3, -4, 4, 2, 2]);
            },
            expected: function () {
                return [1, 2, 3, -4, 2];
            }
        },
        {
            name: 'dropRepeatsWith',
            label: 'R.dropRepeatsWith(R.eqBy(Math.abs), l)',
            input: 'R.dropRepeatsWith(R.eqBy(Math.abs), l)',
            run: function (fn) {
                var R = require('ramda/index');
                var l = [1, -1, 1, 3, 4, -4, -4, -5, 5, 3, 3];
                return fn(R.eqBy(Math.abs), l);
            },
            expected: function () {
                return [1, 3, 4, -5, 3];
            }
        },
        {
            name: 'dropWhile',
            label: 'R.dropWhile(lteTwo, [1, 2, 3, 4, 3, 2, 1])',
            input: 'R.dropWhile(lteTwo, [1, 2, 3, 4, 3, 2, 1])',
            run: function (fn) {
                var lteTwo = function (x) { return x <= 2; };
                return fn(lteTwo, [1, 2, 3, 4, 3, 2, 1]);
            },
            expected: function () {
                return [3, 4, 3, 2, 1];
            }
        },
        {
            name: 'either',
            legacy: 'either',
            label: "R.either([false, false, 'a'], [11])",
            input: "R.either([false, false, 'a'], [11])",
            run: function (fn) {
                return fn([false, false, 'a'], [11]);
            },
            expected: function () {
                return [11, 11, 'a'];
            }
        },
        {
            name: 'empty',
            legacy: 'empty',
            label: 'R.empty([1, 2, 3])',
            input: 'R.empty([1, 2, 3])',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'empty',
            label: "R.empty('unicorns')",
            input: "R.empty('unicorns')",
            run: function (fn) {
                return fn('unicorns');
            },
            expected: function () {
                return '';
            }
        },
        {
            name: 'endsWith',
            legacy: 'endsWith',
            label: "R.endsWith('c', 'abc')",
            input: "R.endsWith('c', 'abc')",
            run: function (fn) {
                return fn('c', 'abc');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'endsWith',
            label: "R.endsWith('b', 'abc')",
            input: "R.endsWith('b', 'abc')",
            run: function (fn) {
                return fn('b', 'abc');
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'eqBy',
            label: 'R.eqBy(Math.abs, 5, -5)',
            input: 'R.eqBy(Math.abs, 5, -5)',
            run: function (fn) {
                return fn(Math.abs, 5, -5);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'eqProps',
            legacy: 'eqProps',
            label: "R.eqProps('a', o1, o2)",
            input: "R.eqProps('a', o1, o2)",
            run: function (fn) {
                var o1 = {
                    a: 1, b: 2, c: 3, d: 4
                };
                var o2 = {
                    a: 10, b: 20, c: 3, d: 40
                };
                return fn('a', o1, o2);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'eqProps',
            label: "R.eqProps('c', o1, o2)",
            input: "R.eqProps('c', o1, o2)",
            run: function (fn) {
                var o1 = {
                    a: 1, b: 2, c: 3, d: 4
                };
                var o2 = {
                    a: 10, b: 20, c: 3, d: 40
                };
                return fn('c', o1, o2);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'equals',
            label: 'R.equals(1, 1)',
            input: 'R.equals(1, 1)',
            run: function (fn) {
                return fn(1, 1);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'equals',
            label: "R.equals(1, '1')",
            input: "R.equals(1, '1')",
            run: function (fn) {
                return fn(1, '1');
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'filter',
            label: 'R.filter(isEven, [1, 2, 3, 4])',
            input: 'R.filter(isEven, [1, 2, 3, 4])',
            run: function (fn) {
                var isEven = function (n) { return n % 2 === 0; };
                return fn(isEven, [1, 2, 3, 4]);
            },
            expected: function () {
                return [2, 4];
            }
        },
        {
            name: 'filter',
            label: 'R.filter(isEven, {a: 1, b: 2, c: 3, d: 4})',
            input: 'R.filter(isEven, {a: 1, b: 2, c: 3, d: 4})',
            run: function (fn) {
                var isEven = function (n) { return n % 2 === 0; };
                return fn(isEven, {
                    a: 1, b: 2, c: 3, d: 4
                });
            },
            expected: function () {
                return { b: 2, d: 4 };
            }
        },
        {
            name: 'find',
            label: "R.find(R.propEq(2, 'a'))(xs)",
            input: "R.find(R.propEq(2, 'a'))(xs)",
            run: function (fn) {
                var R = require('ramda/index');
                var xs = [{ a: 1 }, { a: 2 }, { a: 3 }];
                return fn(R.propEq(2, 'a'))(xs);
            },
            expected: function () {
                return { a: 2 };
            }
        },
        {
            name: 'findIndex',
            label: "R.findIndex(R.propEq(2, 'a'))(xs)",
            input: "R.findIndex(R.propEq(2, 'a'))(xs)",
            run: function (fn) {
                var R = require('ramda/index');
                var xs = [{ a: 1 }, { a: 2 }, { a: 3 }];
                return fn(R.propEq(2, 'a'))(xs);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'findIndex',
            label: "R.findIndex(R.propEq(4, 'a'))(xs)",
            input: "R.findIndex(R.propEq(4, 'a'))(xs)",
            run: function (fn) {
                var R = require('ramda/index');
                var xs = [{ a: 1 }, { a: 2 }, { a: 3 }];
                return fn(R.propEq(4, 'a'))(xs);
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'findLast',
            legacy: 'findLast',
            label: "R.findLast(R.propEq(1, 'a'))(xs)",
            input: "R.findLast(R.propEq(1, 'a'))(xs)",
            run: function (fn) {
                var R = require('ramda/index');
                var xs = [{ a: 1, b: 0 }, { a: 1, b: 1 }];
                return fn(R.propEq(1, 'a'))(xs);
            },
            expected: function () {
                return { a: 1, b: 1 };
            }
        },
        {
            name: 'findLastIndex',
            label: "R.findLastIndex(R.propEq(1, 'a'))(xs)",
            input: "R.findLastIndex(R.propEq(1, 'a'))(xs)",
            run: function (fn) {
                var R = require('ramda/index');
                var xs = [{ a: 1, b: 0 }, { a: 1, b: 1 }];
                return fn(R.propEq(1, 'a'))(xs);
            },
            expected: function () {
                return 1;
            }
        }
    ];
}

module.exports = cases;
