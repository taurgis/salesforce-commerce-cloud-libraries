'use strict';

/**
 * Ramda cases, group 3.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'findLastIndex',
            label: "R.findLastIndex(R.propEq(4, 'a'))(xs)",
            input: "R.findLastIndex(R.propEq(4, 'a'))(xs)",
            run: function (fn) {
                var R = require('ramda/index');
                var xs = [{ a: 1, b: 0 }, { a: 1, b: 1 }];
                return fn(R.propEq(4, 'a'))(xs);
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'flatten',
            legacy: 'flatten',
            label: 'R.flatten([1, 2, [3, 4], 5, [6, [7, 8, [9, [10, 11], 12]]]])',
            input: 'R.flatten([1, 2, [3, 4], 5, [6, [7, 8, [9, [10, 11], 12]]]])',
            run: function (fn) {
                return fn([1, 2, [3, 4], 5, [6, [7, 8, [9, [10, 11], 12]]]]);
            },
            expected: function () {
                return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
            }
        },
        {
            name: 'flow',
            label: 'R.flow(9, [Math.sqrt, R.negate, R.inc])',
            input: 'R.flow(9, [Math.sqrt, R.negate, R.inc])',
            run: function (fn) {
                var R = require('ramda/index');
                return fn(9, [Math.sqrt, R.negate, R.inc]);
            },
            expected: function () {
                return -2;
            }
        },
        {
            name: 'forEach',
            label: 'R.forEach(printXPlusFive, [1, 2, 3])',
            input: 'R.forEach(printXPlusFive, [1, 2, 3])',
            run: function (fn) {
                var printXPlusFive = function (x) { return x + 5; };
                return fn(printXPlusFive, [1, 2, 3]);
            },
            expected: function () {
                return [1, 2, 3];
            }
        },
        {
            name: 'fromPairs',
            legacy: 'fromPairs',
            label: "R.fromPairs([['a', 1], ['b', 2], ['c', 3]])",
            input: "R.fromPairs([['a', 1], ['b', 2], ['c', 3]])",
            run: function (fn) {
                return fn([['a', 1], ['b', 2], ['c', 3]]);
            },
            expected: function () {
                return { a: 1, b: 2, c: 3 };
            }
        },
        {
            name: 'groupWith',
            label: 'R.groupWith(R.equals, [0, 1, 1, 2, 3, 5, 8, 13, 21])',
            input: 'R.groupWith(R.equals, [0, 1, 1, 2, 3, 5, 8, 13, 21])',
            run: function (fn) {
                var R = require('ramda/index');
                return fn(R.equals, [0, 1, 1, 2, 3, 5, 8, 13, 21]);
            },
            expected: function () {
                return [[0], [1, 1], [2], [3], [5], [8], [13], [21]];
            }
        },
        {
            name: 'groupWith',
            label: "R.groupWith(R.eqBy(isVowel), 'aestiou')",
            input: "R.groupWith(R.eqBy(isVowel), 'aestiou')",
            run: function (fn) {
                var R = require('ramda/index');
                var isVowel = R.test(/^[aeiou]$/i);
                return fn(R.eqBy(isVowel), 'aestiou');
            },
            expected: function () {
                return ['ae', 'st', 'iou'];
            }
        },
        {
            name: 'gt',
            label: 'R.gt(2, 1)',
            input: 'R.gt(2, 1)',
            run: function (fn) {
                return fn(2, 1);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'gt',
            label: 'R.gt(2, 2)',
            input: 'R.gt(2, 2)',
            run: function (fn) {
                return fn(2, 2);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'gte',
            legacy: 'gte',
            label: 'R.gte(2, 1)',
            input: 'R.gte(2, 1)',
            run: function (fn) {
                return fn(2, 1);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'gte',
            label: 'R.gte(2, 2)',
            input: 'R.gte(2, 2)',
            run: function (fn) {
                return fn(2, 2);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'hasIn',
            label: "R.hasIn('width', square)",
            input: "R.hasIn('width', square)",
            run: function (fn) {
                /**
                 * @param {number} width - width
                 * @param {number} height - height
                 * @returns {number} the area
                 */
                function Rectangle(width, height) {
                    this.width = width;
                    this.height = height;
                    return this.width * this.height;
                }
                var square = new Rectangle(2, 2);
                return fn('width', square);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'hasIn',
            label: "R.hasIn('area', square)",
            input: "R.hasIn('area', square)",
            run: function (fn) {
                /**
                 * @param {number} width - width
                 * @param {number} height - height
                 * @returns {number} the area
                 */
                function Rectangle(width, height) {
                    this.width = width;
                    this.height = height;
                    return this.width * this.height;
                }
                var square = new Rectangle(2, 2);
                return fn('area', square);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'hasPath',
            legacy: 'hasPath',
            label: "R.hasPath(['a', 'b'], {a: {b: 2}})",
            input: "R.hasPath(['a', 'b'], {a: {b: 2}})",
            run: function (fn) {
                return fn(['a', 'b'], { a: { b: 2 } });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'hasPath',
            label: "R.hasPath(['a', 'b'], {a: {b: undefined}})",
            input: "R.hasPath(['a', 'b'], {a: {b: undefined}})",
            run: function (fn) {
                return fn(['a', 'b'], { a: { b: undefined } });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'head',
            label: 'R.head([1, 2, 3])',
            input: 'R.head([1, 2, 3])',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'head',
            label: 'R.head([1])',
            input: 'R.head([1])',
            run: function (fn) {
                return fn([1]);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'identical',
            legacy: 'identical',
            label: 'R.identical(o, o)',
            input: 'R.identical(o, o)',
            run: function (fn) {
                var o = {};
                return fn(o, o);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'identical',
            label: 'R.identical(1, 1)',
            input: 'R.identical(1, 1)',
            run: function (fn) {
                return fn(1, 1);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'identity',
            label: 'R.identity(1)',
            input: 'R.identity(1)',
            run: function (fn) {
                return fn(1);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'identity',
            label: 'R.identity(obj) === obj',
            input: 'R.identity(obj) === obj',
            run: function (fn) {
                var obj = {};
                return fn(obj) === obj;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'inc',
            label: 'R.inc(42)',
            input: 'R.inc(42)',
            run: function (fn) {
                return fn(42);
            },
            expected: function () {
                return 43;
            }
        },
        {
            name: 'includes',
            legacy: 'includes',
            label: 'R.includes(3, [1, 2, 3])',
            input: 'R.includes(3, [1, 2, 3])',
            run: function (fn) {
                return fn(3, [1, 2, 3]);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'includes',
            label: 'R.includes(4, [1, 2, 3])',
            input: 'R.includes(4, [1, 2, 3])',
            run: function (fn) {
                return fn(4, [1, 2, 3]);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'indexBy',
            label: "R.indexBy(R.prop('id'), list)",
            input: "R.indexBy(R.prop('id'), list)",
            run: function (fn) {
                var R = require('ramda/index');
                var list = [{ id: 'xyz', title: 'A' }, { id: 'abc', title: 'B' }];
                return fn(R.prop('id'), list);
            },
            expected: function () {
                return { xyz: { id: 'xyz', title: 'A' }, abc: { id: 'abc', title: 'B' } };
            }
        },
        {
            name: 'indexOf',
            legacy: 'indexOf',
            label: 'R.indexOf(3, [1,2,3,4])',
            input: 'R.indexOf(3, [1,2,3,4])',
            run: function (fn) {
                return fn(3, [1, 2, 3, 4]);
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'indexOf',
            label: 'R.indexOf(10, [1,2,3,4])',
            input: 'R.indexOf(10, [1,2,3,4])',
            run: function (fn) {
                return fn(10, [1, 2, 3, 4]);
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'init',
            label: 'R.init([1, 2, 3])',
            input: 'R.init([1, 2, 3])',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return [1, 2];
            }
        },
        {
            name: 'init',
            label: 'R.init([1, 2])',
            input: 'R.init([1, 2])',
            run: function (fn) {
                return fn([1, 2]);
            },
            expected: function () {
                return [1];
            }
        },
        {
            name: 'insert',
            label: "R.insert(2, 'x', [1,2,3,4])",
            input: "R.insert(2, 'x', [1,2,3,4])",
            run: function (fn) {
                return fn(2, 'x', [1, 2, 3, 4]);
            },
            expected: function () {
                return [1, 2, 'x', 3, 4];
            }
        },
        {
            name: 'insertAll',
            legacy: 'insertAll',
            label: "R.insertAll(2, ['x','y','z'], [1,2,3,4])",
            input: "R.insertAll(2, ['x','y','z'], [1,2,3,4])",
            run: function (fn) {
                return fn(2, ['x', 'y', 'z'], [1, 2, 3, 4]);
            },
            expected: function () {
                return [1, 2, 'x', 'y', 'z', 3, 4];
            }
        },
        {
            name: 'intersection',
            label: 'R.intersection([1,2,3,4], [7,6,5,4,3])',
            input: 'R.intersection([1,2,3,4], [7,6,5,4,3])',
            run: function (fn) {
                return fn([1, 2, 3, 4], [7, 6, 5, 4, 3]);
            },
            expected: function () {
                return [4, 3];
            }
        },
        {
            name: 'intersperse',
            legacy: 'intersperse',
            label: "R.intersperse('a', ['b', 'n', 'n', 's'])",
            input: "R.intersperse('a', ['b', 'n', 'n', 's'])",
            run: function (fn) {
                return fn('a', ['b', 'n', 'n', 's']);
            },
            expected: function () {
                return ['b', 'a', 'n', 'a', 'n', 'a', 's'];
            }
        },
        {
            name: 'into',
            label: 'R.into([], transducer, numbers)',
            input: 'R.into([], transducer, numbers)',
            run: function (fn) {
                var R = require('ramda/index');
                var numbers = [1, 2, 3, 4];
                var transducer = R.compose(R.map(R.add(1)), R.take(2));
                return fn([], transducer, numbers);
            },
            expected: function () {
                return [2, 3];
            }
        },
        {
            name: 'is',
            label: 'R.is(Object, {})',
            input: 'R.is(Object, {})',
            run: function (fn) {
                return fn(Object, {});
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'is',
            label: 'R.is(Number, 1)',
            input: 'R.is(Number, 1)',
            run: function (fn) {
                return fn(Number, 1);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isEmpty',
            legacy: 'isEmpty',
            label: 'R.isEmpty([1, 2, 3])',
            input: 'R.isEmpty([1, 2, 3])',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isEmpty',
            label: 'R.isEmpty([])',
            input: 'R.isEmpty([])',
            run: function (fn) {
                return fn([]);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isNil',
            label: 'R.isNil(null)',
            input: 'R.isNil(null)',
            run: function (fn) {
                return fn(null);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isNil',
            label: 'R.isNil(undefined)',
            input: 'R.isNil(undefined)',
            run: function (fn) {
                return fn(undefined);
            },
            expected: function () {
                return true;
            }
        }
    ];
}

module.exports = cases;
