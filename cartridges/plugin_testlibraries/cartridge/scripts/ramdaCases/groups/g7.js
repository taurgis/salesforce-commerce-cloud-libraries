'use strict';

/**
 * Ramda cases, group 7.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'symmetricDifferenceWith',
            label: 'R.symmetricDifferenceWith(eqA, l1, l2)',
            input: 'R.symmetricDifferenceWith(eqA, l1, l2)',
            run: function (fn) {
                var R = require('ramda/index');
                var eqA = R.eqBy(R.prop('a'));
                var l1 = [{ a: 1 }, { a: 2 }, { a: 3 }, { a: 4 }];
                var l2 = [{ a: 3 }, { a: 4 }, { a: 5 }, { a: 6 }];
                return fn(eqA, l1, l2);
            },
            expected: function () {
                return [{ a: 1 }, { a: 2 }, { a: 5 }, { a: 6 }];
            }
        },
        {
            name: 'tail',
            legacy: 'tail',
            label: 'R.tail([1, 2, 3])',
            input: 'R.tail([1, 2, 3])',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return [2, 3];
            }
        },
        {
            name: 'tail',
            label: 'R.tail([1, 2])',
            input: 'R.tail([1, 2])',
            run: function (fn) {
                return fn([1, 2]);
            },
            expected: function () {
                return [2];
            }
        },
        {
            name: 'take',
            legacy: 'take',
            label: "R.take(1, ['foo', 'bar', 'baz'])",
            input: "R.take(1, ['foo', 'bar', 'baz'])",
            run: function (fn) {
                return fn(1, ['foo', 'bar', 'baz']);
            },
            expected: function () {
                return ['foo'];
            }
        },
        {
            name: 'take',
            label: "R.take(2, ['foo', 'bar', 'baz'])",
            input: "R.take(2, ['foo', 'bar', 'baz'])",
            run: function (fn) {
                return fn(2, ['foo', 'bar', 'baz']);
            },
            expected: function () {
                return ['foo', 'bar'];
            }
        },
        {
            name: 'takeLast',
            label: "R.takeLast(1, ['foo', 'bar', 'baz'])",
            input: "R.takeLast(1, ['foo', 'bar', 'baz'])",
            run: function (fn) {
                return fn(1, ['foo', 'bar', 'baz']);
            },
            expected: function () {
                return ['baz'];
            }
        },
        {
            name: 'takeLast',
            label: "R.takeLast(2, ['foo', 'bar', 'baz'])",
            input: "R.takeLast(2, ['foo', 'bar', 'baz'])",
            run: function (fn) {
                return fn(2, ['foo', 'bar', 'baz']);
            },
            expected: function () {
                return ['bar', 'baz'];
            }
        },
        {
            name: 'takeLastWhile',
            label: 'R.takeLastWhile(isNotOne, [1, 2, 3, 4])',
            input: 'R.takeLastWhile(isNotOne, [1, 2, 3, 4])',
            run: function (fn) {
                var isNotOne = function (x) { return x !== 1; };
                return fn(isNotOne, [1, 2, 3, 4]);
            },
            expected: function () {
                return [2, 3, 4];
            }
        },
        {
            name: 'takeWhile',
            label: 'R.takeWhile(isNotFour, [1, 2, 3, 4, 3, 2, 1])',
            input: 'R.takeWhile(isNotFour, [1, 2, 3, 4, 3, 2, 1])',
            run: function (fn) {
                var isNotFour = function (x) { return x !== 4; };
                return fn(isNotFour, [1, 2, 3, 4, 3, 2, 1]);
            },
            expected: function () {
                return [1, 2, 3];
            }
        },
        {
            name: 'tap',
            label: 'R.tap(sayX, 100)',
            input: 'R.tap(sayX, 100)',
            run: function (fn) {
                var sayX = function (x) { return x; };
                return fn(sayX, 100);
            },
            expected: function () {
                return 100;
            }
        },
        {
            name: 'test',
            legacy: 'test',
            label: "R.test(/^x/, 'xyz')",
            input: "R.test(/^x/, 'xyz')",
            run: function (fn) {
                return fn(/^x/, 'xyz');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'test',
            label: "R.test(/^y/, 'xyz')",
            input: "R.test(/^y/, 'xyz')",
            run: function (fn) {
                return fn(/^y/, 'xyz');
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'thunkify',
            legacy: 'thunkify',
            label: 'R.thunkify(R.identity)(42)()',
            input: 'R.thunkify(R.identity)(42)()',
            run: function (fn) {
                var R = require('ramda/index');
                return fn(R.identity)(42)();
            },
            expected: function () {
                return 42;
            }
        },
        {
            name: 'times',
            label: 'R.times(R.identity, 5)',
            input: 'R.times(R.identity, 5)',
            run: function (fn) {
                var R = require('ramda/index');
                return fn(R.identity, 5);
            },
            expected: function () {
                return [0, 1, 2, 3, 4];
            }
        },
        {
            name: 'toLower',
            legacy: 'toLower',
            label: "R.toLower('XYZ')",
            input: "R.toLower('XYZ')",
            run: function (fn) {
                return fn('XYZ');
            },
            expected: function () {
                return 'xyz';
            }
        },
        {
            name: 'toPairs',
            legacy: 'toPairs',
            label: 'R.toPairs({a: 1, b: 2, c: 3})',
            input: 'R.toPairs({a: 1, b: 2, c: 3})',
            run: function (fn) {
                return fn({ a: 1, b: 2, c: 3 });
            },
            expected: function () {
                return [['a', 1], ['b', 2], ['c', 3]];
            }
        },
        {
            name: 'toPairsIn',
            label: 'R.toPairsIn(f)',
            input: 'R.toPairsIn(f)',
            run: function (fn) {
                var F = function () { this.x = 'X'; };
                F.prototype.y = 'Y';
                var f = new F();
                return fn(f);
            },
            expected: function () {
                return [['x', 'X'], ['y', 'Y']];
            }
        },
        {
            name: 'toString',
            label: 'R.toString(42)',
            input: 'R.toString(42)',
            run: function (fn) {
                return fn(42);
            },
            expected: function () {
                return '42';
            }
        },
        {
            name: 'toString',
            label: "R.toString('abc')",
            input: "R.toString('abc')",
            run: function (fn) {
                return fn('abc');
            },
            expected: function () {
                return '"abc"';
            }
        },
        {
            name: 'toUpper',
            label: "R.toUpper('abc')",
            input: "R.toUpper('abc')",
            run: function (fn) {
                return fn('abc');
            },
            expected: function () {
                return 'ABC';
            }
        },
        {
            name: 'transduce',
            label: 'R.transduce(transducer, R.flip(R.append), [], numbers)',
            input: 'R.transduce(transducer, R.flip(R.append), [], numbers)',
            run: function (fn) {
                var R = require('ramda/index');
                var numbers = [1, 2, 3, 4];
                var transducer = R.compose(R.map(R.add(1)), R.take(2));
                return fn(transducer, R.flip(R.append), [], numbers);
            },
            expected: function () {
                return [2, 3];
            }
        },
        {
            name: 'transpose',
            legacy: 'transpose',
            label: "R.transpose([[1, 'a'], [2, 'b'], [3, 'c']])",
            input: "R.transpose([[1, 'a'], [2, 'b'], [3, 'c']])",
            run: function (fn) {
                return fn([[1, 'a'], [2, 'b'], [3, 'c']]);
            },
            expected: function () {
                return [[1, 2, 3], ['a', 'b', 'c']];
            }
        },
        {
            name: 'transpose',
            label: "R.transpose([[1, 2, 3], ['a', 'b', 'c']])",
            input: "R.transpose([[1, 2, 3], ['a', 'b', 'c']])",
            run: function (fn) {
                return fn([[1, 2, 3], ['a', 'b', 'c']]);
            },
            expected: function () {
                return [[1, 'a'], [2, 'b'], [3, 'c']];
            }
        },
        {
            name: 'trim',
            legacy: 'trim',
            label: "R.trim('   xyz  ')",
            input: "R.trim('   xyz  ')",
            run: function (fn) {
                return fn('   xyz  ');
            },
            expected: function () {
                return 'xyz';
            }
        },
        {
            name: 'trim',
            label: "R.map(R.trim, R.split(',', 'x, y, z'))",
            input: "R.map(R.trim, R.split(',', 'x, y, z'))",
            run: function (fn) {
                var R = require('ramda/index');
                return R.map(fn, R.split(',', 'x, y, z'));
            },
            expected: function () {
                return ['x', 'y', 'z'];
            }
        },
        {
            name: 'tryCatch',
            legacy: 'tryCatch',
            label: "R.tryCatch(R.prop('x'), R.F)({x: true})",
            input: "R.tryCatch(R.prop('x'), R.F)({x: true})",
            run: function (fn) {
                var R = require('ramda/index');
                return fn(R.prop('x'), R.F)({ x: true });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'tryCatch',
            label: "R.tryCatch(R.times(R.identity), R.always([]))('s')",
            input: "R.tryCatch(R.times(R.identity), R.always([]))('s')",
            run: function (fn) {
                var R = require('ramda/index');
                return fn(R.times(R.identity), R.always([]))('s');
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'type',
            legacy: 'type',
            label: 'R.type({})',
            input: 'R.type({})',
            run: function (fn) {
                return fn({});
            },
            expected: function () {
                return 'Object';
            }
        },
        {
            name: 'type',
            label: 'R.type(new Map)',
            input: 'R.type(new Map)',
            run: function (fn) {
                return fn(new Map());
            },
            expected: function () {
                return 'Map';
            }
        },
        {
            name: 'unapply',
            legacy: 'unapply',
            label: 'R.unapply(JSON.stringify)(1, 2, 3)',
            input: 'R.unapply(JSON.stringify)(1, 2, 3)',
            run: function (fn) {
                return fn(JSON.stringify)(1, 2, 3);
            },
            expected: function () {
                return '[1,2,3]';
            }
        },
        {
            name: 'unfold',
            label: 'R.unfold(f, 10)',
            input: 'R.unfold(f, 10)',
            run: function (fn) {
                var f = function (n) { return n > 50 ? false : [-n, n + 10]; };
                return fn(f, 10);
            },
            expected: function () {
                return [-10, -20, -30, -40, -50];
            }
        },
        {
            name: 'union',
            legacy: 'union',
            label: 'R.union([1, 2, 3], [2, 3, 4])',
            input: 'R.union([1, 2, 3], [2, 3, 4])',
            run: function (fn) {
                return fn([1, 2, 3], [2, 3, 4]);
            },
            expected: function () {
                return [1, 2, 3, 4];
            }
        },
        {
            name: 'unionWith',
            legacy: 'unionWith',
            label: "R.unionWith(R.eqBy(R.prop('a')), l1, l2)",
            input: "R.unionWith(R.eqBy(R.prop('a')), l1, l2)",
            run: function (fn) {
                var R = require('ramda/index');
                var l1 = [{ a: 1 }, { a: 2 }];
                var l2 = [{ a: 1 }, { a: 4 }];
                return fn(R.eqBy(R.prop('a')), l1, l2);
            },
            expected: function () {
                return [{ a: 1 }, { a: 2 }, { a: 4 }];
            }
        },
        {
            name: 'uniq',
            label: 'R.uniq([1, 1, 2, 1])',
            input: 'R.uniq([1, 1, 2, 1])',
            run: function (fn) {
                return fn([1, 1, 2, 1]);
            },
            expected: function () {
                return [1, 2];
            }
        },
        {
            name: 'uniq',
            label: "R.uniq([1, '1'])",
            input: "R.uniq([1, '1'])",
            run: function (fn) {
                return fn([1, '1']);
            },
            expected: function () {
                return [1, '1'];
            }
        },
        {
            name: 'uniqBy',
            label: 'R.uniqBy(Math.abs, [-1, -5, 2, 10, 1, 2])',
            input: 'R.uniqBy(Math.abs, [-1, -5, 2, 10, 1, 2])',
            run: function (fn) {
                return fn(Math.abs, [-1, -5, 2, 10, 1, 2]);
            },
            expected: function () {
                return [-1, -5, 2, 10];
            }
        },
        {
            name: 'uniqWith',
            label: "R.uniqWith(strEq)([1, '1', 2, 1])",
            input: "R.uniqWith(strEq)([1, '1', 2, 1])",
            run: function (fn) {
                var R = require('ramda/index');
                var strEq = R.eqBy(String);
                return fn(strEq)([1, '1', 2, 1]);
            },
            expected: function () {
                return [1, 2];
            }
        },
        {
            name: 'uniqWith',
            label: 'R.uniqWith(strEq)([{}, {}])',
            input: 'R.uniqWith(strEq)([{}, {}])',
            run: function (fn) {
                var R = require('ramda/index');
                var strEq = R.eqBy(String);
                return fn(strEq)([{}, {}]);
            },
            expected: function () {
                return [{}];
            }
        },
        {
            name: 'unnest',
            legacy: 'unnest',
            label: 'R.unnest([1, [2], [[3]]])',
            input: 'R.unnest([1, [2], [[3]]])',
            run: function (fn) {
                return fn([1, [2], [[3]]]);
            },
            expected: function () {
                return [1, 2, [3]];
            }
        },
        {
            name: 'unnest',
            label: 'R.unnest([[1, 2], [3, 4], [5, 6]])',
            input: 'R.unnest([[1, 2], [3, 4], [5, 6]])',
            run: function (fn) {
                return fn([[1, 2], [3, 4], [5, 6]]);
            },
            expected: function () {
                return [1, 2, 3, 4, 5, 6];
            }
        }
    ];
}

module.exports = cases;
