'use strict';

/**
 * Ramda cases, group 1.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'reject',
            legacy: 'reject',
            label: 'R.reject(1, 2)',
            input: 'R.reject(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'scan',
            label: 'R.scan(function (acc, n) { return acc + n; }, 0, [1, 2, 3])',
            input: 'R.scan(function (acc, n) { return acc + n; }, 0, [1, 2, 3])',
            run: function (fn) {
                return fn(function (acc, n) { return acc + n; }, 0, [1, 2, 3]);
            },
            expected: function () {
                return [0, 1, 3, 6];
            }
        },
        {
            name: 'sequence',
            label: 'R.sequence(function (a) { return a + 1; })(2)',
            input: 'R.sequence(function (a) { return a + 1; })(2)',
            run: function (fn) {
                return fn(function (a) { return a + 1; })(2);
            },
            expected: function () {
                return '1';
            }
        },
        {
            name: 'sortBy',
            label: 'R.sortBy(1, 2)',
            input: 'R.sortBy(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'sortWith',
            label: 'R.sortWith(1, 2)',
            input: 'R.sortWith(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'unwind',
            label: 'R.unwind(function (n) { return n > 1; }, [1, 2, 3])',
            input: 'R.unwind(function (n) { return n > 1; }, [1, 2, 3])',
            run: function (fn) {
                return fn(function (n) { return n > 1; }, [1, 2, 3]);
            },
            expected: function () {
                return [[1, 2, 3]];
            }
        },
        {
            name: 'where',
            legacy: 'where',
            label: 'R.where(1, 2)',
            input: 'R.where(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'whereAny',
            label: 'R.whereAny(1, 2)',
            input: 'R.whereAny(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'zipWith',
            label: 'R.zipWith(function (a, b) { return a + b; }, [1, 2], [10, 20])',
            input: 'R.zipWith(function (a, b) { return a + b; }, [1, 2], [10, 20])',
            run: function (fn) {
                return fn(function (a, b) { return a + b; }, [1, 2], [10, 20]);
            },
            expected: function () {
                return [11, 22];
            }
        },
        {
            name: 'F',
            label: 'R.F()',
            input: 'R.F()',
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'T',
            label: 'R.T()',
            input: 'R.T()',
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'add',
            legacy: 'add',
            label: 'R.add(2, 3)',
            input: 'R.add(2, 3)',
            run: function (fn) {
                return fn(2, 3);
            },
            expected: function () {
                return 5;
            }
        },
        {
            name: 'add',
            label: 'R.add(7)(10)',
            input: 'R.add(7)(10)',
            run: function (fn) {
                return fn(7)(10);
            },
            expected: function () {
                return 17;
            }
        },
        {
            name: 'adjust',
            legacy: 'adjust',
            label: "R.adjust(1, R.toUpper, ['a', 'b', 'c', 'd'])",
            input: "R.adjust(1, R.toUpper, ['a', 'b', 'c', 'd'])",
            run: function (fn) {
                var R = require('ramda/index');
                return fn(1, R.toUpper, ['a', 'b', 'c', 'd']);
            },
            expected: function () {
                return ['a', 'B', 'c', 'd'];
            }
        },
        {
            name: 'adjust',
            label: "R.adjust(-1, R.toUpper, ['a', 'b', 'c', 'd'])",
            input: "R.adjust(-1, R.toUpper, ['a', 'b', 'c', 'd'])",
            run: function (fn) {
                var R = require('ramda/index');
                return fn(-1, R.toUpper, ['a', 'b', 'c', 'd']);
            },
            expected: function () {
                return ['a', 'b', 'c', 'D'];
            }
        },
        {
            name: 'all',
            legacy: 'all',
            label: 'R.all(equals3)([3, 3, 3, 3])',
            input: 'R.all(equals3)([3, 3, 3, 3])',
            run: function (fn) {
                var R = require('ramda/index');
                var equals3 = R.equals(3);
                return fn(equals3)([3, 3, 3, 3]);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'all',
            label: 'R.all(equals3)([3, 3, 1, 3])',
            input: 'R.all(equals3)([3, 3, 1, 3])',
            run: function (fn) {
                var R = require('ramda/index');
                var equals3 = R.equals(3);
                return fn(equals3)([3, 3, 1, 3]);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'and',
            legacy: 'and',
            label: 'R.and(true, true)',
            input: 'R.and(true, true)',
            run: function (fn) {
                return fn(true, true);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'and',
            label: 'R.and(true, false)',
            input: 'R.and(true, false)',
            run: function (fn) {
                return fn(true, false);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'any',
            legacy: 'any',
            label: 'R.any(lessThan0)([1, 2])',
            input: 'R.any(lessThan0)([1, 2])',
            run: function (fn) {
                var R = require('ramda/index');
                var lessThan0 = R.flip(R.lt)(0);
                return fn(lessThan0)([1, 2]);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'any',
            label: 'R.any(lessThan2)([1, 2])',
            input: 'R.any(lessThan2)([1, 2])',
            run: function (fn) {
                var R = require('ramda/index');
                var lessThan2 = R.flip(R.lt)(2);
                return fn(lessThan2)([1, 2]);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'ap',
            legacy: 'ap',
            label: 'R.ap([R.multiply(2), R.add(3)], [1,2,3])',
            input: 'R.ap([R.multiply(2), R.add(3)], [1,2,3])',
            run: function (fn) {
                var R = require('ramda/index');
                return fn([R.multiply(2), R.add(3)], [1, 2, 3]);
            },
            expected: function () {
                return [2, 4, 6, 4, 5, 6];
            }
        },
        {
            name: 'ap',
            label: "R.ap([R.concat('tasty '), R.toUpper], ['pizza', 'salad'])",
            input: "R.ap([R.concat('tasty '), R.toUpper], ['pizza', 'salad'])",
            run: function (fn) {
                var R = require('ramda/index');
                return fn([R.concat('tasty '), R.toUpper], ['pizza', 'salad']);
            },
            expected: function () {
                return ['tasty pizza', 'tasty salad', 'PIZZA', 'SALAD'];
            }
        },
        {
            name: 'aperture',
            legacy: 'aperture',
            label: 'R.aperture(2, [1, 2, 3, 4, 5])',
            input: 'R.aperture(2, [1, 2, 3, 4, 5])',
            run: function (fn) {
                return fn(2, [1, 2, 3, 4, 5]);
            },
            expected: function () {
                return [[1, 2], [2, 3], [3, 4], [4, 5]];
            }
        },
        {
            name: 'aperture',
            label: 'R.aperture(3, [1, 2, 3, 4, 5])',
            input: 'R.aperture(3, [1, 2, 3, 4, 5])',
            run: function (fn) {
                return fn(3, [1, 2, 3, 4, 5]);
            },
            expected: function () {
                return [[1, 2, 3], [2, 3, 4], [3, 4, 5]];
            }
        },
        {
            name: 'append',
            legacy: 'append',
            label: "R.append('tests', ['write', 'more'])",
            input: "R.append('tests', ['write', 'more'])",
            run: function (fn) {
                return fn('tests', ['write', 'more']);
            },
            expected: function () {
                return ['write', 'more', 'tests'];
            }
        },
        {
            name: 'append',
            label: "R.append('tests', [])",
            input: "R.append('tests', [])",
            run: function (fn) {
                return fn('tests', []);
            },
            expected: function () {
                return ['tests'];
            }
        },
        {
            name: 'apply',
            legacy: 'apply',
            label: 'R.apply(Math.max, nums)',
            input: 'R.apply(Math.max, nums)',
            run: function (fn) {
                var nums = [1, 2, 3, -99, 42, 6, 7];
                return fn(Math.max, nums);
            },
            expected: function () {
                return 42;
            }
        },
        {
            name: 'ascendNatural',
            label: "R.sort(R.ascendNatural('en', R.identity), ['b', 'a', 'c'])",
            input: "R.sort(R.ascendNatural('en', R.identity), ['b', 'a', 'c'])",
            run: function (fn) {
                var R = require('ramda/index');
                return R.sort(fn('en', R.identity), ['b', 'a', 'c']);
            },
            expected: function () {
                return ['a', 'b', 'c'];
            }
        },
        {
            name: 'ascendNatural',
            label: "R.sort(R.ascendNatural('sv', R.identity), ['b', 'a', 'c'])",
            input: "R.sort(R.ascendNatural('sv', R.identity), ['b', 'a', 'c'])",
            run: function (fn) {
                var R = require('ramda/index');
                return R.sort(fn('sv', R.identity), ['b', 'a', 'c']);
            },
            expected: function () {
                return ['a', 'b', 'c'];
            }
        },
        {
            name: 'assoc',
            legacy: 'assoc',
            label: "R.assoc('c', 3, {a: 1, b: 2})",
            input: "R.assoc('c', 3, {a: 1, b: 2})",
            run: function (fn) {
                return fn('c', 3, { a: 1, b: 2 });
            },
            expected: function () {
                return { a: 1, b: 2, c: 3 };
            }
        },
        {
            name: 'assoc',
            label: 'R.assoc(4, 3, [1, 2])',
            input: 'R.assoc(4, 3, [1, 2])',
            run: function (fn) {
                return fn(4, 3, [1, 2]);
            },
            expected: function () {
                return [1, 2, null, null, 3];
            }
        },
        {
            name: 'assocPath',
            label: "R.assocPath(['a', 'b', 'c'], 42, {a: {b: {c: 0}}})",
            input: "R.assocPath(['a', 'b', 'c'], 42, {a: {b: {c: 0}}})",
            run: function (fn) {
                return fn(['a', 'b', 'c'], 42, { a: { b: { c: 0 } } });
            },
            expected: function () {
                return { a: { b: { c: 42 } } };
            }
        },
        {
            name: 'assocPath',
            label: "R.assocPath(['a', 'b', 'c'], 42, {a: 5})",
            input: "R.assocPath(['a', 'b', 'c'], 42, {a: 5})",
            run: function (fn) {
                return fn(['a', 'b', 'c'], 42, { a: 5 });
            },
            expected: function () {
                return { a: { b: { c: 42 } } };
            }
        },
        {
            name: 'both',
            legacy: 'both',
            label: "R.both([false, false, 'a'], [11])",
            input: "R.both([false, false, 'a'], [11])",
            run: function (fn) {
                return fn([false, false, 'a'], [11]);
            },
            expected: function () {
                return [false, false, 11];
            }
        },
        {
            name: 'call',
            label: 'R.call(R.add, 1, 2)',
            input: 'R.call(R.add, 1, 2)',
            run: function (fn) {
                var R = require('ramda/index');
                return fn(R.add, 1, 2);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'chain',
            legacy: 'chain',
            label: 'R.chain(duplicate, [1, 2, 3])',
            input: 'R.chain(duplicate, [1, 2, 3])',
            run: function (fn) {
                var duplicate = function (n) { return [n, n]; };
                return fn(duplicate, [1, 2, 3]);
            },
            expected: function () {
                return [1, 1, 2, 2, 3, 3];
            }
        },
        {
            name: 'chain',
            label: 'R.chain(R.append, R.head)([1, 2, 3])',
            input: 'R.chain(R.append, R.head)([1, 2, 3])',
            run: function (fn) {
                var R = require('ramda/index');
                return fn(R.append, R.head)([1, 2, 3]);
            },
            expected: function () {
                return [1, 2, 3, 1];
            }
        },
        {
            name: 'clamp',
            legacy: 'clamp',
            label: 'R.clamp(1, 10, -5)',
            input: 'R.clamp(1, 10, -5)',
            run: function (fn) {
                return fn(1, 10, -5);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'clamp',
            label: 'R.clamp(1, 10, 15)',
            input: 'R.clamp(1, 10, 15)',
            run: function (fn) {
                return fn(1, 10, 15);
            },
            expected: function () {
                return 10;
            }
        }
    ];
}

module.exports = cases;
