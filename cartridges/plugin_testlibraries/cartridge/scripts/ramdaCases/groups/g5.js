'use strict';

/**
 * Ramda cases, group 5.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'modify',
            label: "R.modify('pets', R.append('turtle'), person)",
            input: "R.modify('pets', R.append('turtle'), person)",
            run: function (fn) {
                var R = require('ramda/index');
                var person = { name: 'James', age: 20, pets: ['dog', 'cat'] };
                return fn('pets', R.append('turtle'), person);
            },
            expected: function () {
                return { name: 'James', age: 20, pets: ['dog', 'cat', 'turtle'] };
            }
        },
        {
            name: 'modifyPath',
            label: "R.modifyPath(['address', 'zipCode'], R.reverse, person)",
            input: "R.modifyPath(['address', 'zipCode'], R.reverse, person)",
            run: function (fn) {
                var R = require('ramda/index');
                var person = { name: 'James', address: { zipCode: '90216' } };
                return fn(['address', 'zipCode'], R.reverse, person);
            },
            expected: function () {
                return { name: 'James', address: { zipCode: '61209' } };
            }
        },
        {
            name: 'modifyPath',
            label: "R.modifyPath(['addresses', 0, 'zipCode'], R.reverse, person)",
            input: "R.modifyPath(['addresses', 0, 'zipCode'], R.reverse, person)",
            run: function (fn) {
                var R = require('ramda/index');
                var person = { name: 'James', address: { zipCode: '90216' } };
                person = { name: 'James', addresses: [{ zipCode: '90216' }] };
                return fn(['addresses', 0, 'zipCode'], R.reverse, person);
            },
            expected: function () {
                return { name: 'James', addresses: [{ zipCode: '61209' }] };
            }
        },
        {
            name: 'modulo',
            legacy: 'modulo',
            label: 'R.modulo(17, 3)',
            input: 'R.modulo(17, 3)',
            run: function (fn) {
                return fn(17, 3);
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'modulo',
            label: 'R.modulo(-17, 3)',
            input: 'R.modulo(-17, 3)',
            run: function (fn) {
                return fn(-17, 3);
            },
            expected: function () {
                return -2;
            }
        },
        {
            name: 'move',
            label: "R.move(0, 2, ['a', 'b', 'c', 'd', 'e', 'f'])",
            input: "R.move(0, 2, ['a', 'b', 'c', 'd', 'e', 'f'])",
            run: function (fn) {
                return fn(0, 2, ['a', 'b', 'c', 'd', 'e', 'f']);
            },
            expected: function () {
                return ['b', 'c', 'a', 'd', 'e', 'f'];
            }
        },
        {
            name: 'move',
            label: "R.move(-1, 0, ['a', 'b', 'c', 'd', 'e', 'f'])",
            input: "R.move(-1, 0, ['a', 'b', 'c', 'd', 'e', 'f'])",
            run: function (fn) {
                return fn(-1, 0, ['a', 'b', 'c', 'd', 'e', 'f']);
            },
            expected: function () {
                return ['f', 'a', 'b', 'c', 'd', 'e'];
            }
        },
        {
            name: 'multiply',
            label: 'R.multiply(2, 5)',
            input: 'R.multiply(2, 5)',
            run: function (fn) {
                return fn(2, 5);
            },
            expected: function () {
                return 10;
            }
        },
        {
            name: 'negate',
            label: 'R.negate(42)',
            input: 'R.negate(42)',
            run: function (fn) {
                return fn(42);
            },
            expected: function () {
                return -42;
            }
        },
        {
            name: 'none',
            label: 'R.none(isEven, [1, 3, 5, 7, 9, 11])',
            input: 'R.none(isEven, [1, 3, 5, 7, 9, 11])',
            run: function (fn) {
                var isEven = function (n) { return n % 2 === 0; };
                return fn(isEven, [1, 3, 5, 7, 9, 11]);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'none',
            label: 'R.none(isOdd, [1, 3, 5, 7, 8, 11])',
            input: 'R.none(isOdd, [1, 3, 5, 7, 8, 11])',
            run: function (fn) {
                var isOdd = function (n) { return n % 2 !== 0; };
                return fn(isOdd, [1, 3, 5, 7, 8, 11]);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'not',
            label: 'R.not(true)',
            input: 'R.not(true)',
            run: function (fn) {
                return fn(true);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'not',
            label: 'R.not(false)',
            input: 'R.not(false)',
            run: function (fn) {
                return fn(false);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'nth',
            legacy: 'nth',
            label: 'R.nth(1, list)',
            input: 'R.nth(1, list)',
            run: function (fn) {
                var list = ['foo', 'bar', 'baz', 'quux'];
                return fn(1, list);
            },
            expected: function () {
                return 'bar';
            }
        },
        {
            name: 'nth',
            label: 'R.nth(-1, list)',
            input: 'R.nth(-1, list)',
            run: function (fn) {
                var list = ['foo', 'bar', 'baz', 'quux'];
                return fn(-1, list);
            },
            expected: function () {
                return 'quux';
            }
        },
        {
            name: 'nthArg',
            label: "R.nthArg(1)('a', 'b', 'c')",
            input: "R.nthArg(1)('a', 'b', 'c')",
            run: function (fn) {
                return fn(1)('a', 'b', 'c');
            },
            expected: function () {
                return 'b';
            }
        },
        {
            name: 'nthArg',
            label: "R.nthArg(-1)('a', 'b', 'c')",
            input: "R.nthArg(-1)('a', 'b', 'c')",
            run: function (fn) {
                return fn(-1)('a', 'b', 'c');
            },
            expected: function () {
                return 'c';
            }
        },
        {
            name: 'o',
            label: 'R.o(R.multiply(10), R.add(10))(-4)',
            input: 'R.o(R.multiply(10), R.add(10))(-4)',
            run: function (fn) {
                var R = require('ramda/index');
                return fn(R.multiply(10), R.add(10))(-4);
            },
            expected: function () {
                return 60;
            }
        },
        {
            name: 'of',
            legacy: 'of',
            label: 'R.of(Array, 42)',
            input: 'R.of(Array, 42)',
            run: function (fn) {
                return fn(Array, 42);
            },
            expected: function () {
                return [42];
            }
        },
        {
            name: 'of',
            label: 'R.of(Array, [42])',
            input: 'R.of(Array, [42])',
            run: function (fn) {
                return fn(Array, [42]);
            },
            expected: function () {
                return [[42]];
            }
        },
        {
            name: 'omit',
            legacy: 'omit',
            label: "R.omit(['a', 'd'], {a: 1, b: 2, c: 3, d: 4})",
            input: "R.omit(['a', 'd'], {a: 1, b: 2, c: 3, d: 4})",
            run: function (fn) {
                return fn(['a', 'd'], {
                    a: 1, b: 2, c: 3, d: 4
                });
            },
            expected: function () {
                return { b: 2, c: 3 };
            }
        },
        {
            name: 'or',
            label: 'R.or(true, true)',
            input: 'R.or(true, true)',
            run: function (fn) {
                return fn(true, true);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'or',
            label: 'R.or(true, false)',
            input: 'R.or(true, false)',
            run: function (fn) {
                return fn(true, false);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'over',
            legacy: 'over',
            label: "R.over(headLens, R.toUpper, ['foo', 'bar', 'baz'])",
            input: "R.over(headLens, R.toUpper, ['foo', 'bar', 'baz'])",
            run: function (fn) {
                var R = require('ramda/index');
                var headLens = R.lensIndex(0);
                return fn(headLens, R.toUpper, ['foo', 'bar', 'baz']);
            },
            expected: function () {
                return ['FOO', 'bar', 'baz'];
            }
        },
        {
            name: 'pair',
            legacy: 'pair',
            label: "R.pair('foo', 'bar')",
            input: "R.pair('foo', 'bar')",
            run: function (fn) {
                return fn('foo', 'bar');
            },
            expected: function () {
                return ['foo', 'bar'];
            }
        },
        {
            name: 'partition',
            label: "R.partition(R.includes('s'), ['sss', 'ttt', 'foo', 'bars'])",
            input: "R.partition(R.includes('s'), ['sss', 'ttt', 'foo', 'bars'])",
            run: function (fn) {
                var R = require('ramda/index');
                return fn(R.includes('s'), ['sss', 'ttt', 'foo', 'bars']);
            },
            expected: function () {
                return [['sss', 'bars'], ['ttt', 'foo']];
            }
        },
        {
            name: 'partition',
            label: "R.partition(R.includes('s'), { a: 'sss', b: 'ttt', foo: 'bars' })",
            input: "R.partition(R.includes('s'), { a: 'sss', b: 'ttt', foo: 'bars' })",
            run: function (fn) {
                var R = require('ramda/index');
                return fn(R.includes('s'), { a: 'sss', b: 'ttt', foo: 'bars' });
            },
            expected: function () {
                return [{ a: 'sss', foo: 'bars' }, { b: 'ttt' }];
            }
        },
        {
            name: 'path',
            legacy: 'path',
            label: "R.path(['a', 'b'], {a: {b: 2}})",
            input: "R.path(['a', 'b'], {a: {b: 2}})",
            run: function (fn) {
                return fn(['a', 'b'], { a: { b: 2 } });
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'path',
            label: "R.path(['a', 'b', 0], {a: {b: [1, 2, 3]}})",
            input: "R.path(['a', 'b', 0], {a: {b: [1, 2, 3]}})",
            run: function (fn) {
                return fn(['a', 'b', 0], { a: { b: [1, 2, 3] } });
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'pathOr',
            label: "R.pathOr('N/A', ['a', 'b'], {a: {b: 2}})",
            input: "R.pathOr('N/A', ['a', 'b'], {a: {b: 2}})",
            run: function (fn) {
                return fn('N/A', ['a', 'b'], { a: { b: 2 } });
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'pathOr',
            label: "R.pathOr('N/A', ['a', 'b'], {c: {b: 2}})",
            input: "R.pathOr('N/A', ['a', 'b'], {c: {b: 2}})",
            run: function (fn) {
                return fn('N/A', ['a', 'b'], { c: { b: 2 } });
            },
            expected: function () {
                return 'N/A';
            }
        },
        {
            name: 'pathSatisfies',
            label: 'R.pathSatisfies(R.is(Object), [], {x: {y: 2}})',
            input: 'R.pathSatisfies(R.is(Object), [], {x: {y: 2}})',
            run: function (fn) {
                var R = require('ramda/index');
                return fn(R.is(Object), [], { x: { y: 2 } });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'paths',
            legacy: 'paths',
            label: "R.paths([['a', 'b'], ['p', 0, 'q']], {a: {b: 2}, p: [{q: 3}]})",
            input: "R.paths([['a', 'b'], ['p', 0, 'q']], {a: {b: 2}, p: [{q: 3}]})",
            run: function (fn) {
                return fn([['a', 'b'], ['p', 0, 'q']], { a: { b: 2 }, p: [{ q: 3 }] });
            },
            expected: function () {
                return [2, 3];
            }
        },
        {
            name: 'paths',
            label: "R.paths([['a', 'b'], ['p', 'r']], {a: {b: 2}, p: [{q: 3}]})",
            input: "R.paths([['a', 'b'], ['p', 'r']], {a: {b: 2}, p: [{q: 3}]})",
            run: function (fn) {
                return fn([['a', 'b'], ['p', 'r']], { a: { b: 2 }, p: [{ q: 3 }] });
            },
            expected: function () {
                return [2, null];
            }
        },
        {
            name: 'pick',
            legacy: 'pick',
            label: "R.pick(['a', 'd'], {a: 1, b: 2, c: 3, d: 4})",
            input: "R.pick(['a', 'd'], {a: 1, b: 2, c: 3, d: 4})",
            run: function (fn) {
                return fn(['a', 'd'], {
                    a: 1, b: 2, c: 3, d: 4
                });
            },
            expected: function () {
                return { a: 1, d: 4 };
            }
        },
        {
            name: 'pick',
            label: "R.pick(['a', 'e', 'f'], {a: 1, b: 2, c: 3, d: 4})",
            input: "R.pick(['a', 'e', 'f'], {a: 1, b: 2, c: 3, d: 4})",
            run: function (fn) {
                return fn(['a', 'e', 'f'], {
                    a: 1, b: 2, c: 3, d: 4
                });
            },
            expected: function () {
                return { a: 1 };
            }
        },
        {
            name: 'pickAll',
            label: "R.pickAll(['a', 'd'], {a: 1, b: 2, c: 3, d: 4})",
            input: "R.pickAll(['a', 'd'], {a: 1, b: 2, c: 3, d: 4})",
            run: function (fn) {
                return fn(['a', 'd'], {
                    a: 1, b: 2, c: 3, d: 4
                });
            },
            expected: function () {
                return { a: 1, d: 4 };
            }
        },
        {
            name: 'pickAll',
            label: "R.pickAll(['a', 'e', 'f'], {a: 1, b: 2, c: 3, d: 4})",
            input: "R.pickAll(['a', 'e', 'f'], {a: 1, b: 2, c: 3, d: 4})",
            run: function (fn) {
                return fn(['a', 'e', 'f'], {
                    a: 1, b: 2, c: 3, d: 4
                });
            },
            expected: function () {
                return { a: 1 };
            }
        },
        {
            name: 'pluck',
            legacy: 'pluck',
            label: 'R.pluck(0, [[1, 2], [3, 4]])',
            input: 'R.pluck(0, [[1, 2], [3, 4]])',
            run: function (fn) {
                return fn(0, [[1, 2], [3, 4]]);
            },
            expected: function () {
                return [1, 3];
            }
        },
        {
            name: 'pluck',
            label: "R.pluck('val', {a: {val: 3}, b: {val: 5}})",
            input: "R.pluck('val', {a: {val: 3}, b: {val: 5}})",
            run: function (fn) {
                return fn('val', { a: { val: 3 }, b: { val: 5 } });
            },
            expected: function () {
                return { a: 3, b: 5 };
            }
        }
    ];
}

module.exports = cases;
