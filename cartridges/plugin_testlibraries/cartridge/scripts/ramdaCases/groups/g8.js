'use strict';

/**
 * Ramda cases, group 8.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'until',
            legacy: 'until',
            label: 'R.until(R.gt(R.__, 100), R.multiply(2))(1)',
            input: 'R.until(R.gt(R.__, 100), R.multiply(2))(1)',
            run: function (fn) {
                var R = require('ramda/index');
                var placeholder = require('ramda/__');
                return fn(R.gt(placeholder, 100), R.multiply(2))(1);
            },
            expected: function () {
                return 128;
            }
        },
        {
            name: 'update',
            label: "R.update(1, '_', ['a', 'b', 'c'])",
            input: "R.update(1, '_', ['a', 'b', 'c'])",
            run: function (fn) {
                return fn(1, '_', ['a', 'b', 'c']);
            },
            expected: function () {
                return ['a', '_', 'c'];
            }
        },
        {
            name: 'update',
            label: "R.update(-1, '_', ['a', 'b', 'c'])",
            input: "R.update(-1, '_', ['a', 'b', 'c'])",
            run: function (fn) {
                return fn(-1, '_', ['a', 'b', 'c']);
            },
            expected: function () {
                return ['a', 'b', '_'];
            }
        },
        {
            name: 'useWith',
            label: 'R.useWith(Math.pow, [R.identity, R.identity])(3, 4)',
            input: 'R.useWith(Math.pow, [R.identity, R.identity])(3, 4)',
            run: function (fn) {
                var R = require('ramda/index');
                return fn(Math.pow, [R.identity, R.identity])(3, 4);
            },
            expected: function () {
                return 81;
            }
        },
        {
            name: 'useWith',
            label: 'R.useWith(Math.pow, [R.identity, R.identity])(3)(4)',
            input: 'R.useWith(Math.pow, [R.identity, R.identity])(3)(4)',
            run: function (fn) {
                var R = require('ramda/index');
                return fn(Math.pow, [R.identity, R.identity])(3)(4);
            },
            expected: function () {
                return 81;
            }
        },
        {
            name: 'values',
            legacy: 'values',
            label: 'R.values({a: 1, b: 2, c: 3})',
            input: 'R.values({a: 1, b: 2, c: 3})',
            run: function (fn) {
                return fn({ a: 1, b: 2, c: 3 });
            },
            expected: function () {
                return [1, 2, 3];
            }
        },
        {
            name: 'valuesIn',
            label: 'R.valuesIn(f)',
            input: 'R.valuesIn(f)',
            run: function (fn) {
                var F = function () { this.x = 'X'; };
                F.prototype.y = 'Y';
                var f = new F();
                return fn(f);
            },
            expected: function () {
                return ['X', 'Y'];
            }
        },
        {
            name: 'view',
            label: 'R.view(xLens, {x: 1, y: 2})',
            input: 'R.view(xLens, {x: 1, y: 2})',
            run: function (fn) {
                var R = require('ramda/index');
                var xLens = R.lensProp('x');
                return fn(xLens, { x: 1, y: 2 });
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'view',
            label: 'R.view(xLens, {x: 4, y: 2})',
            input: 'R.view(xLens, {x: 4, y: 2})',
            run: function (fn) {
                var R = require('ramda/index');
                var xLens = R.lensProp('x');
                return fn(xLens, { x: 4, y: 2 });
            },
            expected: function () {
                return 4;
            }
        },
        {
            name: 'without',
            legacy: 'without',
            label: 'R.without([1, 2], [1, 2, 1, 3, 4])',
            input: 'R.without([1, 2], [1, 2, 1, 3, 4])',
            run: function (fn) {
                return fn([1, 2], [1, 2, 1, 3, 4]);
            },
            expected: function () {
                return [3, 4];
            }
        },
        {
            name: 'xor',
            label: 'R.xor(true, true)',
            input: 'R.xor(true, true)',
            run: function (fn) {
                return fn(true, true);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'xor',
            label: 'R.xor(true, false)',
            input: 'R.xor(true, false)',
            run: function (fn) {
                return fn(true, false);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'xprod',
            label: "R.xprod([1, 2], ['a', 'b'])",
            input: "R.xprod([1, 2], ['a', 'b'])",
            run: function (fn) {
                return fn([1, 2], ['a', 'b']);
            },
            expected: function () {
                return [[1, 'a'], [1, 'b'], [2, 'a'], [2, 'b']];
            }
        },
        {
            name: 'zip',
            label: "R.zip([1, 2, 3], ['a', 'b', 'c'])",
            input: "R.zip([1, 2, 3], ['a', 'b', 'c'])",
            run: function (fn) {
                return fn([1, 2, 3], ['a', 'b', 'c']);
            },
            expected: function () {
                return [[1, 'a'], [2, 'b'], [3, 'c']];
            }
        },
        {
            name: 'zipObj',
            label: "R.zipObj(['a', 'b', 'c'], [1, 2, 3])",
            input: "R.zipObj(['a', 'b', 'c'], [1, 2, 3])",
            run: function (fn) {
                return fn(['a', 'b', 'c'], [1, 2, 3]);
            },
            expected: function () {
                return { a: 1, b: 2, c: 3 };
            }
        },
        {
            name: '__',
            label: 'the placeholder is an object',
            input: 'typeof __',
            run: function (fn) {
                return fn !== null && typeof fn === 'object';
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'invoker',
            label: 'invoker calls a method with the given arity',
            input: "invoker(0, 'toUpperCase')('ab')",
            run: function (fn) {
                return fn(0, 'toUpperCase')('ab');
            },
            expected: function () {
                return 'AB';
            }
        },
        {
            name: 'otherwise',
            label: 'otherwise calls the recovery function',
            input: 'otherwise(add1, thenable)',
            run: function (fn) {
                return fn(function (value) { return value + 1; }, {
                    then: function (onOk, onErr) { return onErr(1); }
                });
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'andThen',
            label: 'andThen maps a resolved value',
            input: 'andThen(add1, thenable)',
            run: function (fn) {
                return fn(function (value) { return value + 1; }, {
                    then: function (onOk) { return onOk(1); }
                });
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'traverse',
            label: 'traverse maps and sequences',
            input: 'traverse(Array, add1, [1, 2])',
            run: function (fn) {
                return fn(Array, function (n) { return [n + 1]; }, [1, 2]);
            },
            expected: function () {
                return [[2, 3]];
            }
        },
        {
            name: 'dissocPath',
            label: 'removes a nested path',
            input: "dissocPath(['a', 'b', 'c'], { a: { b: { c: 42 } } })",
            legacy: 'disscoPath',
            run: function (fn) {
                return fn(['a', 'b', 'c'], { a: { b: { c: 42, d: 1 } } });
            },
            expected: function () {
                return { a: { b: { d: 1 } } };
            }
        },
        {
            name: 'findIndex',
            label: 'finds an index by predicate',
            input: "findIndex(propEq('a', 2), [{ a: 1 }, { a: 2 }])",
            legacy: 'findIndexBy',
            run: function (fn) {
                var propEq = require('ramda/propEq');
                return fn(propEq(2, 'a'), [{ a: 1 }, { a: 2 }]);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'median',
            label: 'median of three numbers',
            input: 'median([2, 9, 7])',
            legacy: 'medium',
            run: function (fn) {
                return fn([2, 9, 7]);
            },
            expected: function () {
                return 7;
            }
        },
        {
            name: 'includes',
            label: 'contains is includes',
            input: 'includes(3, [1, 2, 3])',
            legacy: 'contains',
            run: function (fn) {
                return fn(3, [1, 2, 3]);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'mergeLeft',
            label: 'merge keeps the left value on a conflict',
            input: 'mergeLeft({ age: 10 }, { age: 40 })',
            legacy: 'merge',
            run: function (fn) {
                return fn({ name: 'fred', age: 10 }, { age: 40 });
            },
            expected: function () {
                return { name: 'fred', age: 10 };
            }
        },
        {
            name: 'addIndex',
            label: 'addIndex maps with the index',
            input: 'addIndex(map)(pair, [1, 2])',
            run: function (fn) {
                var map = require('ramda/map');
                return fn(map)(function (value, index) { return value + index; }, [1, 2]);
            },
            expected: function () {
                return [1, 3];
            }
        },
        {
            name: 'addIndexRight',
            label: 'addIndexRight maps from the right with the index',
            input: 'addIndexRight(map)(pair, [1, 2])',
            run: function (fn) {
                var map = require('ramda/map');
                return fn(map)(function (value, index) { return value + index; }, [1, 2]);
            },
            expected: function () {
                return [2, 2];
            }
        },
        {
            name: 'always',
            legacy: 'always',
            label: 'always returns its value',
            input: 'always(1)()',
            run: function (fn) { return fn(1)(); },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'applySpec',
            label: 'applySpec builds an object',
            input: 'applySpec({ v: function () { return 1; } })()',
            run: function (fn) {
                return fn({ v: function () { return 1; } })();
            },
            expected: function () {
                return { v: 1 };
            }
        },
        {
            name: 'ascend',
            legacy: 'ascend',
            label: 'ascend orders by a property',
            input: 'ascend(identity, 1, 2)',
            run: function (fn) {
                return fn(function (n) { return n; }, 1, 2);
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'binary',
            label: 'binary keeps two arguments',
            input: 'binary(fn)(1, 2, 3)',
            run: function (fn) {
                return fn(function (a, b, c) { return [a, b, c]; })(1, 2, 3);
            },
            expected: function () {
                return [1, 2, null];
            }
        },
        {
            name: 'bind',
            label: 'bind fixes this',
            input: "bind(fn, { user: 'a' })()",
            run: function (fn) {
                return fn(function () { return this.user; }, { user: 'a' })();
            },
            expected: function () {
                return 'a';
            }
        },
        {
            name: 'comparator',
            label: 'comparator builds a sort function',
            input: 'comparator(lt)(1, 2)',
            run: function (fn) {
                return fn(function (a, b) { return a < b; })(1, 2);
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'composeWith',
            label: 'composeWith runs right to left',
            input: 'composeWith(call, [add1, double])(2)',
            run: function (fn) {
                return fn(function (func, value) { return func(value); }, [function (n) { return n + 1; }, function (n) { return n * 2; }])(2);
            },
            expected: function () {
                return 5;
            }
        },
        {
            name: 'construct',
            legacy: 'construct',
            label: 'construct builds an instance',
            input: 'construct(Point)(1).x',
            run: function (fn) {
                /**
                 * @param {number} x - the coordinate
                 */
                function Point(x) { this.x = x; }
                return fn(Point)(1).x;
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'curry',
            label: 'curry fills one argument at a time',
            input: 'curry(add)(1)(2)',
            run: function (fn) {
                return fn(function (a, b) { return a + b; })(1)(2);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'descend',
            label: 'descend orders descending',
            input: 'descend(identity, 1, 2)',
            run: function (fn) {
                return fn(function (n) { return n; }, 1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'differenceWith',
            label: 'differenceWith removes matches',
            input: 'differenceWith(eq, [1], [1])',
            run: function (fn) {
                return fn(function (a, b) { return a === b; }, [1, 2], [1]);
            },
            expected: function () {
                return [2];
            }
        },
        {
            name: 'flip',
            label: 'flip reverses two arguments',
            input: 'flip(pair)(1, 2)',
            run: function (fn) {
                return fn(function (a, b) { return [a, b]; })(1, 2);
            },
            expected: function () {
                return [2, 1];
            }
        },
        {
            name: 'innerJoin',
            label: 'innerJoin keeps matches',
            input: 'innerJoin(eq, [1, 2], [2])',
            run: function (fn) {
                return fn(function (a, b) { return a === b; }, [1, 2], [2]);
            },
            expected: function () {
                return [2];
            }
        },
        {
            name: 'hasPath',
            label: 'hasPath on a profile',
            input: "hasPath(['user', 'name'], { user: { name: 'fred' } })",
            legacy: 'hasPathProfile',
            run: function (fn) {
                return fn(['user', 'name'], { user: { name: 'fred' } });
            },
            expected: function () {
                return true;
            }
        }
    ];
}

module.exports = cases;
