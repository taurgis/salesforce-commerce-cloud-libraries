'use strict';

/**
 * Lodash cases, group 10.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'flowRight',
            label: 'flowRight runs right to left',
            input: 'flowRight(square, add)(1, 2)',
            legacy: 'flowRight',
            run: function (fn) {
                var add = require('lodash/add');
                return fn([function (n) { return n * n; }, add])(1, 2);
            },
            expected: function () {
                return 9;
            }
        },
        {
            name: 'iteratee',
            label: 'iteratee shorthand reads a property',
            input: "iteratee('a')({ a: 1 })",
            legacy: 'iteratee',
            run: function (fn) {
                return fn('a')({ a: 1 });
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'matches',
            label: 'matches compares a source object',
            input: 'matches({ a: 1 })({ a: 1, b: 2 })',
            legacy: 'matches',
            run: function (fn) {
                return fn({ a: 1 })({ a: 1, b: 2 });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'matchesProperty',
            label: 'matchesProperty compares one path',
            input: "matchesProperty('a', 1)({ a: 1 })",
            legacy: 'matchesProperty',
            run: function (fn) {
                return fn('a', 1)({ a: 1 });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'method',
            label: 'method invokes a path',
            input: "method('a.b')({ a: { b: function () { return 2; } } })",
            legacy: 'method',
            run: function (fn) {
                return fn('a.b')({ a: { b: function () { return 2; } } });
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'negate',
            label: 'negate inverts a predicate',
            input: 'negate(Boolean)(0)',
            legacy: 'negate',
            run: function (fn) {
                return fn(Boolean)(0);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'once',
            label: 'once returns the first result',
            input: 'once(fn)()',
            legacy: 'once',
            run: function (fn) {
                var count = 0;
                var wrapped = fn(function () {
                    count += 1;
                    return count;
                });
                wrapped();
                return wrapped();
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'overArgs',
            label: 'overArgs transforms arguments',
            input: 'overArgs(fn, [square, double])(2, 3)',
            legacy: 'overArg',
            run: function (fn) {
                return fn(function (a, b) { return [a, b]; }, [
                    function (n) { return n * n; },
                    function (n) { return n * 2; }
                ])(2, 3);
            },
            expected: function () {
                return [4, 6];
            }
        },
        {
            name: 'partial',
            label: 'partial fills arguments from the left',
            input: 'partial(fn, 1)(2)',
            legacy: 'partial',
            run: function (fn) {
                return fn(function (a, b) { return [a, b]; }, 1)(2);
            },
            expected: function () {
                return [1, 2];
            }
        },
        {
            name: 'partialRight',
            label: 'partialRight fills arguments from the right',
            input: 'partialRight(fn, 2)(1)',
            legacy: 'partialRight',
            run: function (fn) {
                return fn(function (a, b) { return [a, b]; }, 2)(1);
            },
            expected: function () {
                return [1, 2];
            }
        },
        {
            name: 'placeholder',
            label: 'the placeholder is a plain object',
            input: 'placeholder',
            run: function (fn) {
                return fn !== null && typeof fn === 'object';
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'plant',
            label: 'plant replaces the wrapped value',
            input: 'plant on a wrapper',
            run: function (fn) {
                var wrapped = require('lodash/wrapperLodash')([1, 2]);
                return fn.call(wrapped, [3]).value();
            },
            expected: function () {
                return [3];
            }
        },
        {
            name: 'property',
            label: 'property reads a path',
            input: "property('a.b')({ a: { b: 2 } })",
            legacy: 'property',
            run: function (fn) {
                return fn('a.b')({ a: { b: 2 } });
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'prototype',
            label: 'prototype module reads a path',
            input: "prototype('a.b')({ a: { b: 2 } })",
            legacy: 'prototype',
            run: function (fn) {
                return fn('a.b')({ a: { b: 2 } });
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'rest',
            label: 'rest gathers trailing arguments',
            input: 'rest(fn)(1, 2, 3)',
            legacy: 'rest',
            run: function (fn) {
                return fn(function (first, tail) { return [first, tail]; })(1, 2, 3);
            },
            expected: function () {
                return [1, [2, 3]];
            }
        },
        {
            name: 'templateSettings',
            label: 'templateSettings exposes the interpolate delimiter',
            input: 'templateSettings.interpolate',
            run: function (fn) {
                return String(fn.interpolate);
            },
            expected: function () {
                return String(require('lodash/templateSettings').interpolate);
            }
        },
        {
            name: 'curryRight',
            label: 'curryRight fills from the right',
            input: 'curryRight(abc)(1)(2)(3)',
            legacy: 'curryright',
            run: function (fn) {
                return fn(function (a, b, c) { return [a, b, c]; })(1)(2)(3);
            },
            expected: function () {
                return [3, 2, 1];
            }
        },
        {
            name: 'eqDeep',
            label: 'native === does not compare object values',
            input: '{ a: 1 } === { a: 1 }',
            legacy: 'eqDeepNative',
            run: function () {
                var left = { a: 1 };
                var right = { a: 1 };
                return left === right;
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'escapeRegExp',
            label: 'escapes a regular expression',
            input: "escapeRegExp('[lodash](https://lodash.com/)')",
            legacy: 'escapeRegex',
            run: function (fn) {
                return fn('[lodash](https://lodash.com/)');
            },
            expected: function () {
                return '\\[lodash\\]\\(https://lodash\\.com/\\)';
            }
        },
        {
            name: 'wrapperLodash',
            label: 'a chain can take and unwrap',
            input: '_( [1, 2, 3] ).take(2).value()',
            legacy: 'wrapped',
            run: function (fn) {
                return fn([1, 2, 3]).take(2).value();
            },
            expected: function () {
                return [1, 2];
            }
        },
        {
            name: 'assign',
            label: 'assign copies own properties',
            input: 'assign({ a: 0 }, { b: 1 })',
            legacy: 'assign',
            run: function (fn) { return fn({ a: 0 }, { b: 1 }); },
            expected: function () {
                return { a: 0, b: 1 };
            }
        },
        {
            name: 'assignIn',
            label: 'assignIn copies own properties',
            input: 'assignIn({ a: 0 }, { b: 1 })',
            legacy: 'assignIn',
            run: function (fn) { return fn({ a: 0 }, { b: 1 }); },
            expected: function () {
                return { a: 0, b: 1 };
            }
        },
        {
            name: 'assignInWith',
            label: 'assignInWith uses the customizer',
            input: 'assignInWith({ a: 1 }, { a: 2 }, customizer)',
            legacy: 'assignInWith',
            run: function (fn) {
                return fn({ a: 1 }, { a: 2 }, function (objValue, srcValue) { return objValue + srcValue; });
            },
            expected: function () {
                return { a: 3 };
            }
        },
        {
            name: 'assignWith',
            label: 'assignWith uses the customizer',
            input: 'assignWith({ a: 1 }, { a: 2 }, customizer)',
            legacy: 'assignWith',
            run: function (fn) {
                return fn({ a: 1 }, { a: 2 }, function (objValue, srcValue) { return objValue + srcValue; });
            },
            expected: function () {
                return { a: 3 };
            }
        },
        {
            name: 'extend',
            label: 'extend copies own properties',
            input: 'extend({ a: 0 }, { b: 1 })',
            legacy: 'extend',
            run: function (fn) { return fn({ a: 0 }, { b: 1 }); },
            expected: function () {
                return { a: 0, b: 1 };
            }
        },
        {
            name: 'extendWith',
            label: 'extendWith uses the customizer',
            input: 'extendWith({ a: 1 }, { a: 2 }, customizer)',
            legacy: 'extendWith',
            run: function (fn) {
                return fn({ a: 1 }, { a: 2 }, function (objValue, srcValue) { return objValue + srcValue; });
            },
            expected: function () {
                return { a: 3 };
            }
        },
        {
            name: 'mergeWith',
            label: 'mergeWith uses the customizer',
            input: 'mergeWith({ a: 1 }, { a: 2 }, customizer)',
            legacy: 'mergeWith',
            run: function (fn) {
                return fn({ a: 1 }, { a: 2 }, function (objValue, srcValue) { return objValue + srcValue; });
            },
            expected: function () {
                return { a: 3 };
            }
        },
        {
            name: 'memoize',
            label: 'memoize returns the cached value',
            input: 'memoize(identity)(2)',
            legacy: 'memoize',
            run: function (fn) {
                return fn(function (n) { return n; })(2);
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'now',
            label: 'now returns a positive timestamp',
            input: 'now() > 0',
            legacy: 'now',
            run: function (fn) { return typeof fn() === 'number' && fn() > 0; },
            expected: function () {
                return true;
            }
        },
        {
            name: 'random',
            label: 'random stays inside the bounds',
            input: 'random(0, 5)',
            legacy: 'random',
            run: function (fn) {
                var value = fn(0, 5);
                return value >= 0 && value <= 5 && value === Math.floor(value);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'sample',
            label: 'sample returns one of the values',
            input: 'sample([1, 2, 3, 4])',
            legacy: 'sample',
            run: function (fn) {
                return [1, 2, 3, 4].indexOf(fn([1, 2, 3, 4])) !== -1;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'sampleSize',
            label: 'sampleSize returns two of the values',
            input: 'sampleSize([1, 2, 3], 2)',
            legacy: 'sampleSize',
            run: function (fn) {
                var value = fn([1, 2, 3], 2);
                return value.length === 2 && value[0] !== value[1] && [1, 2, 3].indexOf(value[0]) !== -1 && [1, 2, 3].indexOf(value[1]) !== -1;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'shuffle',
            label: 'shuffle returns a permutation',
            input: 'shuffle([1, 2, 3, 4])',
            legacy: 'shuffle',
            run: function (fn) {
                return fn([1, 2, 3, 4]).slice().sort().join(',') === '1,2,3,4';
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'uniqueId',
            label: 'uniqueId adds a numeric suffix',
            input: "uniqueId('contact_')",
            legacy: 'uniqueId',
            run: function (fn) { return /^contact_\d+$/.test(fn('contact_')); },
            expected: function () {
                return true;
            }
        }
    ];
}

module.exports = cases;
