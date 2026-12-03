'use strict';

/**
 * Lodash cases, group 5.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'isTypedArray',
            label: 'isTypedArray([])',
            input: 'isTypedArray([])',
            run: function (fn) {
                return fn([]);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isUndefined',
            label: 'isUndefined(void 0)',
            input: 'isUndefined(void 0)',
            legacy: 'isUndefined',
            run: function (fn) {
                return fn(undefined);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isUndefined',
            legacy: 'isUndefined',
            label: 'isUndefined(null)',
            input: 'isUndefined(null)',
            run: function (fn) {
                return fn(null);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isWeakMap',
            label: 'isWeakMap(new WeakMap)',
            input: 'isWeakMap(new WeakMap)',
            run: function (fn) {
                return fn(new WeakMap());
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isWeakMap',
            label: 'isWeakMap(new Map)',
            input: 'isWeakMap(new Map)',
            run: function (fn) {
                return fn(new Map());
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isWeakSet',
            label: 'isWeakSet(new WeakSet)',
            input: 'isWeakSet(new WeakSet)',
            run: function (fn) {
                return fn(new WeakSet());
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isWeakSet',
            label: 'isWeakSet(new Set)',
            input: 'isWeakSet(new Set)',
            run: function (fn) {
                return fn(new Set());
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'join',
            label: "join(['a', 'b', 'c'], '~')",
            input: "join(['a', 'b', 'c'], '~')",
            legacy: 'join',
            run: function (fn) {
                return fn(['a', 'b', 'c'], '~');
            },
            expected: function () {
                return 'a~b~c';
            }
        },
        {
            name: 'kebabCase',
            label: "kebabCase('Foo Bar')",
            input: "kebabCase('Foo Bar')",
            legacy: 'kebabCase',
            run: function (fn) {
                return fn('Foo Bar');
            },
            expected: function () {
                return 'foo-bar';
            }
        },
        {
            name: 'kebabCase',
            legacy: 'kebabCase',
            label: "kebabCase('fooBar')",
            input: "kebabCase('fooBar')",
            run: function (fn) {
                return fn('fooBar');
            },
            expected: function () {
                return 'foo-bar';
            }
        },
        {
            name: 'keyBy',
            label: 'keyBy(1, 2)',
            input: 'keyBy(1, 2)',
            legacy: 'keyBy',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'keys',
            label: 'keys(1, 2)',
            input: 'keys(1, 2)',
            legacy: 'keys',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'keysIn',
            label: 'keysIn(1, 2)',
            input: 'keysIn(1, 2)',
            legacy: 'keysIn',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'last',
            label: 'last([1, 2, 3])',
            input: 'last([1, 2, 3])',
            legacy: 'last',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'lastIndexOf',
            label: 'lastIndexOf([1, 2, 1, 2], 2)',
            input: 'lastIndexOf([1, 2, 1, 2], 2)',
            legacy: 'lastIndexOf',
            run: function (fn) {
                return fn([1, 2, 1, 2], 2);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'lastIndexOf',
            legacy: 'lastIndexOf',
            label: 'lastIndexOf([1, 2, 1, 2], 2, 2)',
            input: 'lastIndexOf([1, 2, 1, 2], 2, 2)',
            run: function (fn) {
                return fn([1, 2, 1, 2], 2, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'lowerCase',
            label: "lowerCase('--Foo-Bar--')",
            input: "lowerCase('--Foo-Bar--')",
            legacy: 'lowerCase',
            run: function (fn) {
                return fn('--Foo-Bar--');
            },
            expected: function () {
                return 'foo bar';
            }
        },
        {
            name: 'lowerCase',
            legacy: 'lowerCase',
            label: "lowerCase('fooBar')",
            input: "lowerCase('fooBar')",
            run: function (fn) {
                return fn('fooBar');
            },
            expected: function () {
                return 'foo bar';
            }
        },
        {
            name: 'lowerFirst',
            label: "lowerFirst('Fred')",
            input: "lowerFirst('Fred')",
            legacy: 'lowerFirst',
            run: function (fn) {
                return fn('Fred');
            },
            expected: function () {
                return 'fred';
            }
        },
        {
            name: 'lowerFirst',
            legacy: 'lowerFirst',
            label: "lowerFirst('FRED')",
            input: "lowerFirst('FRED')",
            run: function (fn) {
                return fn('FRED');
            },
            expected: function () {
                return 'fRED';
            }
        },
        {
            name: 'lt',
            label: 'lt(1, 3)',
            input: 'lt(1, 3)',
            legacy: 'lt',
            run: function (fn) {
                return fn(1, 3);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'lt',
            legacy: 'lt',
            label: 'lt(3, 3)',
            input: 'lt(3, 3)',
            run: function (fn) {
                return fn(3, 3);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'lte',
            label: 'lte(1, 3)',
            input: 'lte(1, 3)',
            legacy: 'lte',
            run: function (fn) {
                return fn(1, 3);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'lte',
            legacy: 'lte',
            label: 'lte(3, 3)',
            input: 'lte(3, 3)',
            run: function (fn) {
                return fn(3, 3);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'map',
            label: 'map(1, 2)',
            input: 'map(1, 2)',
            legacy: 'map',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'mapKey',
            label: 'mapKey(1, 2)',
            input: 'mapKey(1, 2)',
            legacy: 'mapKey',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'mapKeys',
            label: 'mapKeys(1, 2)',
            input: 'mapKeys(1, 2)',
            legacy: 'mapKeys',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'mapObject',
            label: 'mapObject(1, 2)',
            input: 'mapObject(1, 2)',
            legacy: 'mapObject',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'mapValue',
            label: 'mapValue(1, 2)',
            input: 'mapValue(1, 2)',
            legacy: 'mapValue',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'mapValues',
            label: 'mapValues(1, 2)',
            input: 'mapValues(1, 2)',
            legacy: 'mapValues',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'max',
            label: 'max([4, 2, 8, 6])',
            input: 'max([4, 2, 8, 6])',
            legacy: 'max',
            run: function (fn) {
                return fn([4, 2, 8, 6]);
            },
            expected: function () {
                return 8;
            }
        },
        {
            name: 'maxBy',
            label: "maxBy([{ 'n': 1 }, { 'n': 2 }], function({ n }) { return n;})",
            input: "maxBy([{ 'n': 1 }, { 'n': 2 }], function({ n }) { return n;})",
            legacy: 'maxBy',
            run: function (fn) {
                return fn([{ n: 1 }, { n: 2 }], function ({ n }) { return n; });
            },
            expected: function () {
                return { n: 2 };
            }
        },
        {
            name: 'mean',
            label: 'mean([4, 2, 8, 6])',
            input: 'mean([4, 2, 8, 6])',
            legacy: 'mean',
            run: function (fn) {
                return fn([4, 2, 8, 6]);
            },
            expected: function () {
                return 5;
            }
        },
        {
            name: 'meanBy',
            label: 'meanBy(objects, function(o) { return o.n; })',
            input: 'meanBy(objects, function(o) { return o.n; })',
            legacy: 'meanBy',
            run: function (fn) {
                var objects = [{ n: 4 }, { n: 2 }, { n: 8 }, { n: 6 }];
                return fn(objects, function (o) { return o.n; });
            },
            expected: function () {
                return 5;
            }
        },
        {
            name: 'meanBy',
            legacy: 'meanBy',
            label: "meanBy(objects, 'n')",
            input: "meanBy(objects, 'n')",
            run: function (fn) {
                var objects = [{ n: 4 }, { n: 2 }, { n: 8 }, { n: 6 }];
                return fn(objects, 'n');
            },
            expected: function () {
                return 5;
            }
        },
        {
            name: 'merge',
            label: 'merge(object, other)',
            input: 'merge(object, other)',
            legacy: 'merge',
            run: function (fn) {
                var object = { a: [{ b: 2 }, { d: 4 }] };
                var other = { a: [{ c: 3 }, { e: 5 }] };
                return fn(object, other);
            },
            expected: function () {
                return { a: [{ b: 2, c: 3 }, { d: 4, e: 5 }] };
            }
        },
        {
            name: 'methodOf',
            label: "map(['a[2]', 'c[0]'], methodOf(object))",
            input: "map(['a[2]', 'c[0]'], methodOf(object))",
            legacy: 'methodOf',
            run: function (fn) {
                var times = require('lodash/times');
                var constant = require('lodash/constant');
                var map = require('lodash/map');
                var array = times(3, constant);
                var object = { a: array, b: array, c: array };
                return map(['a[2]', 'c[0]'], fn(object));
            },
            expected: function () {
                return [2, 0];
            }
        },
        {
            name: 'methodOf',
            legacy: 'methodOf',
            label: "map([['a', '2'], ['c', '0']], methodOf(object))",
            input: "map([['a', '2'], ['c', '0']], methodOf(object))",
            run: function (fn) {
                var times = require('lodash/times');
                var constant = require('lodash/constant');
                var map = require('lodash/map');
                var array = times(3, constant);
                var object = { a: array, b: array, c: array };
                return map([['a', '2'], ['c', '0']], fn(object));
            },
            expected: function () {
                return [2, 0];
            }
        },
        {
            name: 'min',
            label: 'min([4, 2, 8, 6])',
            input: 'min([4, 2, 8, 6])',
            legacy: 'min',
            run: function (fn) {
                return fn([4, 2, 8, 6]);
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'minBy',
            label: 'minBy(objects, function({ n }) { return n; })',
            input: 'minBy(objects, function({ n }) { return n; })',
            legacy: 'minBy',
            run: function (fn) {
                var objects = [{ n: 1 }, { n: 2 }];
                return fn(objects, function ({ n }) { return n; });
            },
            expected: function () {
                return { n: 1 };
            }
        }
    ];
}

module.exports = cases;
