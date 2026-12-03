'use strict';

/**
 * Ramda cases, group 6.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'prepend',
            label: "R.prepend('fee', ['fi', 'fo', 'fum'])",
            input: "R.prepend('fee', ['fi', 'fo', 'fum'])",
            run: function (fn) {
                return fn('fee', ['fi', 'fo', 'fum']);
            },
            expected: function () {
                return ['fee', 'fi', 'fo', 'fum'];
            }
        },
        {
            name: 'product',
            legacy: 'product',
            label: 'R.product([2,4,6,8,100,1])',
            input: 'R.product([2,4,6,8,100,1])',
            run: function (fn) {
                return fn([2, 4, 6, 8, 100, 1]);
            },
            expected: function () {
                return 38400;
            }
        },
        {
            name: 'project',
            legacy: 'project',
            label: "R.project(['name', 'grade'], kids)",
            input: "R.project(['name', 'grade'], kids)",
            run: function (fn) {
                var abby = {
                    name: 'Abby', age: 7, hair: 'blond', grade: 2
                };
                var fred = {
                    name: 'Fred', age: 12, hair: 'brown', grade: 7
                };
                var kids = [abby, fred];
                return fn(['name', 'grade'], kids);
            },
            expected: function () {
                return [{ name: 'Abby', grade: 2 }, { name: 'Fred', grade: 7 }];
            }
        },
        {
            name: 'prop',
            label: "R.prop('x', {x: 100})",
            input: "R.prop('x', {x: 100})",
            run: function (fn) {
                return fn('x', { x: 100 });
            },
            expected: function () {
                return 100;
            }
        },
        {
            name: 'prop',
            label: 'R.prop(0, [100])',
            input: 'R.prop(0, [100])',
            run: function (fn) {
                return fn(0, [100]);
            },
            expected: function () {
                return 100;
            }
        },
        {
            name: 'propIs',
            label: "R.propIs(Number, 'x', {x: 1, y: 2})",
            input: "R.propIs(Number, 'x', {x: 1, y: 2})",
            run: function (fn) {
                return fn(Number, 'x', { x: 1, y: 2 });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'propIs',
            label: "R.propIs(Number, 'x', {x: 'foo'})",
            input: "R.propIs(Number, 'x', {x: 'foo'})",
            run: function (fn) {
                return fn(Number, 'x', { x: 'foo' });
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'props',
            label: "R.props(['x', 'y'], {x: 1, y: 2})",
            input: "R.props(['x', 'y'], {x: 1, y: 2})",
            run: function (fn) {
                return fn(['x', 'y'], { x: 1, y: 2 });
            },
            expected: function () {
                return [1, 2];
            }
        },
        {
            name: 'props',
            label: "R.props(['c', 'a', 'b'], {b: 2, a: 1})",
            input: "R.props(['c', 'a', 'b'], {b: 2, a: 1})",
            run: function (fn) {
                return fn(['c', 'a', 'b'], { b: 2, a: 1 });
            },
            expected: function () {
                return [null, 1, 2];
            }
        },
        {
            name: 'range',
            legacy: 'range',
            label: 'R.range(1, 5)',
            input: 'R.range(1, 5)',
            run: function (fn) {
                return fn(1, 5);
            },
            expected: function () {
                return [1, 2, 3, 4];
            }
        },
        {
            name: 'range',
            label: 'R.range(1, 5.5)',
            input: 'R.range(1, 5.5)',
            run: function (fn) {
                return fn(1, 5.5);
            },
            expected: function () {
                return [1, 2, 3, 4, 5];
            }
        },
        {
            name: 'reduce',
            legacy: 'reduce',
            label: 'R.reduce(R.subtract, 0, [1, 2, 3, 4])',
            input: 'R.reduce(R.subtract, 0, [1, 2, 3, 4])',
            run: function (fn) {
                var R = require('ramda/index');
                return fn(R.subtract, 0, [1, 2, 3, 4]);
            },
            expected: function () {
                return -10;
            }
        },
        {
            name: 'reduceRight',
            label: 'R.reduceRight(R.subtract, 0, [1, 2, 3, 4])',
            input: 'R.reduceRight(R.subtract, 0, [1, 2, 3, 4])',
            run: function (fn) {
                var R = require('ramda/index');
                return fn(R.subtract, 0, [1, 2, 3, 4]);
            },
            expected: function () {
                return -2;
            }
        },
        {
            name: 'remove',
            legacy: 'remove',
            label: 'R.remove(2, 3, [1,2,3,4,5,6,7,8])',
            input: 'R.remove(2, 3, [1,2,3,4,5,6,7,8])',
            run: function (fn) {
                return fn(2, 3, [1, 2, 3, 4, 5, 6, 7, 8]);
            },
            expected: function () {
                return [1, 2, 6, 7, 8];
            }
        },
        {
            name: 'renameKeys',
            label: 'R.renameKeys(mapping, obj)',
            input: 'R.renameKeys(mapping, obj)',
            run: function (fn) {
                var mapping = { name: 'firstName', address: 'street' };
                var obj = { name: 'John', city: 'Paris' };
                return fn(mapping, obj);
            },
            expected: function () {
                return { firstName: 'John', city: 'Paris' };
            }
        },
        {
            name: 'repeat',
            label: "R.repeat('hi', 5)",
            input: "R.repeat('hi', 5)",
            run: function (fn) {
                return fn('hi', 5);
            },
            expected: function () {
                return ['hi', 'hi', 'hi', 'hi', 'hi'];
            }
        },
        {
            name: 'replace',
            label: "R.replace('foo', 'bar', 'foo foo foo')",
            input: "R.replace('foo', 'bar', 'foo foo foo')",
            run: function (fn) {
                return fn('foo', 'bar', 'foo foo foo');
            },
            expected: function () {
                return 'bar foo foo';
            }
        },
        {
            name: 'replace',
            label: "R.replace(/foo/, 'bar', 'foo foo foo')",
            input: "R.replace(/foo/, 'bar', 'foo foo foo')",
            run: function (fn) {
                return fn(/foo/, 'bar', 'foo foo foo');
            },
            expected: function () {
                return 'bar foo foo';
            }
        },
        {
            name: 'reverse',
            legacy: 'reverse',
            label: 'R.reverse([1, 2, 3])',
            input: 'R.reverse([1, 2, 3])',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return [3, 2, 1];
            }
        },
        {
            name: 'reverse',
            label: 'R.reverse([1, 2])',
            input: 'R.reverse([1, 2])',
            run: function (fn) {
                return fn([1, 2]);
            },
            expected: function () {
                return [2, 1];
            }
        },
        {
            name: 'set',
            legacy: 'set',
            label: 'R.set(xLens, 4, {x: 1, y: 2})',
            input: 'R.set(xLens, 4, {x: 1, y: 2})',
            run: function (fn) {
                var R = require('ramda/index');
                var xLens = R.lensProp('x');
                return fn(xLens, 4, { x: 1, y: 2 });
            },
            expected: function () {
                return { x: 4, y: 2 };
            }
        },
        {
            name: 'set',
            label: 'R.set(xLens, 8, {x: 1, y: 2})',
            input: 'R.set(xLens, 8, {x: 1, y: 2})',
            run: function (fn) {
                var R = require('ramda/index');
                var xLens = R.lensProp('x');
                return fn(xLens, 8, { x: 1, y: 2 });
            },
            expected: function () {
                return { x: 8, y: 2 };
            }
        },
        {
            name: 'slice',
            legacy: 'slice',
            label: "R.slice(1, 3, ['a', 'b', 'c', 'd'])",
            input: "R.slice(1, 3, ['a', 'b', 'c', 'd'])",
            run: function (fn) {
                return fn(1, 3, ['a', 'b', 'c', 'd']);
            },
            expected: function () {
                return ['b', 'c'];
            }
        },
        {
            name: 'slice',
            label: "R.slice(1, Infinity, ['a', 'b', 'c', 'd'])",
            input: "R.slice(1, Infinity, ['a', 'b', 'c', 'd'])",
            run: function (fn) {
                return fn(1, Infinity, ['a', 'b', 'c', 'd']);
            },
            expected: function () {
                return ['b', 'c', 'd'];
            }
        },
        {
            name: 'sort',
            label: 'R.sort(diff, [4,2,7,5])',
            input: 'R.sort(diff, [4,2,7,5])',
            run: function (fn) {
                var diff = function (a, b) { return a - b; };
                return fn(diff, [4, 2, 7, 5]);
            },
            expected: function () {
                return [2, 4, 5, 7];
            }
        },
        {
            name: 'split',
            legacy: 'split',
            label: "R.split('.', 'a.b.c.xyz.d')",
            input: "R.split('.', 'a.b.c.xyz.d')",
            run: function (fn) {
                return fn('.', 'a.b.c.xyz.d');
            },
            expected: function () {
                return ['a', 'b', 'c', 'xyz', 'd'];
            }
        },
        {
            name: 'splitAt',
            label: 'R.splitAt(1, [1, 2, 3])',
            input: 'R.splitAt(1, [1, 2, 3])',
            run: function (fn) {
                return fn(1, [1, 2, 3]);
            },
            expected: function () {
                return [[1], [2, 3]];
            }
        },
        {
            name: 'splitAt',
            label: "R.splitAt(5, 'hello world')",
            input: "R.splitAt(5, 'hello world')",
            run: function (fn) {
                return fn(5, 'hello world');
            },
            expected: function () {
                return ['hello', ' world'];
            }
        },
        {
            name: 'splitEvery',
            label: 'R.splitEvery(3, [1, 2, 3, 4, 5, 6, 7])',
            input: 'R.splitEvery(3, [1, 2, 3, 4, 5, 6, 7])',
            run: function (fn) {
                return fn(3, [1, 2, 3, 4, 5, 6, 7]);
            },
            expected: function () {
                return [[1, 2, 3], [4, 5, 6], [7]];
            }
        },
        {
            name: 'splitEvery',
            label: "R.splitEvery(3, 'foobarbaz')",
            input: "R.splitEvery(3, 'foobarbaz')",
            run: function (fn) {
                return fn(3, 'foobarbaz');
            },
            expected: function () {
                return ['foo', 'bar', 'baz'];
            }
        },
        {
            name: 'splitWhen',
            label: 'R.splitWhen(R.equals(2), [1, 2, 3, 1, 2, 3])',
            input: 'R.splitWhen(R.equals(2), [1, 2, 3, 1, 2, 3])',
            run: function (fn) {
                var R = require('ramda/index');
                return fn(R.equals(2), [1, 2, 3, 1, 2, 3]);
            },
            expected: function () {
                return [[1], [2, 3, 1, 2, 3]];
            }
        },
        {
            name: 'splitWhenever',
            label: 'R.splitWhenever(R.equals(2), [1, 2, 3, 2, 4, 5, 2, 6, 7])',
            input: 'R.splitWhenever(R.equals(2), [1, 2, 3, 2, 4, 5, 2, 6, 7])',
            run: function (fn) {
                var R = require('ramda/index');
                return fn(R.equals(2), [1, 2, 3, 2, 4, 5, 2, 6, 7]);
            },
            expected: function () {
                return [[1], [3], [4, 5], [6, 7]];
            }
        },
        {
            name: 'startsWith',
            legacy: 'startsWith',
            label: "R.startsWith('a', 'abc')",
            input: "R.startsWith('a', 'abc')",
            run: function (fn) {
                return fn('a', 'abc');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'startsWith',
            label: "R.startsWith('b', 'abc')",
            input: "R.startsWith('b', 'abc')",
            run: function (fn) {
                return fn('b', 'abc');
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'subtract',
            label: 'R.subtract(10, 8)',
            input: 'R.subtract(10, 8)',
            run: function (fn) {
                return fn(10, 8);
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'sum',
            label: 'R.sum([2,4,6,8,100,1])',
            input: 'R.sum([2,4,6,8,100,1])',
            run: function (fn) {
                return fn([2, 4, 6, 8, 100, 1]);
            },
            expected: function () {
                return 121;
            }
        },
        {
            name: 'swap',
            label: "R.swap(0, 2, ['a', 'b', 'c', 'd', 'e', 'f'])",
            input: "R.swap(0, 2, ['a', 'b', 'c', 'd', 'e', 'f'])",
            run: function (fn) {
                return fn(0, 2, ['a', 'b', 'c', 'd', 'e', 'f']);
            },
            expected: function () {
                return ['c', 'b', 'a', 'd', 'e', 'f'];
            }
        },
        {
            name: 'swap',
            label: "R.swap(-1, 0, ['a', 'b', 'c', 'd', 'e', 'f'])",
            input: "R.swap(-1, 0, ['a', 'b', 'c', 'd', 'e', 'f'])",
            run: function (fn) {
                return fn(-1, 0, ['a', 'b', 'c', 'd', 'e', 'f']);
            },
            expected: function () {
                return ['f', 'b', 'c', 'd', 'e', 'a'];
            }
        },
        {
            name: 'symmetricDifference',
            legacy: 'symmetricDifference',
            label: 'R.symmetricDifference([1,2,3,4], [7,6,5,4,3])',
            input: 'R.symmetricDifference([1,2,3,4], [7,6,5,4,3])',
            run: function (fn) {
                return fn([1, 2, 3, 4], [7, 6, 5, 4, 3]);
            },
            expected: function () {
                return [1, 2, 7, 6, 5];
            }
        },
        {
            name: 'symmetricDifference',
            label: 'R.symmetricDifference([7,6,5,4,3], [1,2,3,4])',
            input: 'R.symmetricDifference([7,6,5,4,3], [1,2,3,4])',
            run: function (fn) {
                return fn([7, 6, 5, 4, 3], [1, 2, 3, 4]);
            },
            expected: function () {
                return [7, 6, 5, 1, 2];
            }
        }
    ];
}

module.exports = cases;
