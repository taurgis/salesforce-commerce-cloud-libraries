'use strict';

/**
 * Lodash cases, group 8.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'sumBy',
            label: 'sumBy(objects, function(o) { return o.n; })',
            input: 'sumBy(objects, function(o) { return o.n; })',
            legacy: 'sumBy',
            run: function (fn) {
                var objects = [{ n: 4 }, { n: 2 }, { n: 8 }, { n: 6 }];
                return fn(objects, function (o) { return o.n; });
            },
            expected: function () {
                return 20;
            }
        },
        {
            name: 'sumBy',
            legacy: 'sumBy',
            label: "sumBy(objects, 'n')",
            input: "sumBy(objects, 'n')",
            run: function (fn) {
                var objects = [{ n: 4 }, { n: 2 }, { n: 8 }, { n: 6 }];
                return fn(objects, 'n');
            },
            expected: function () {
                return 20;
            }
        },
        {
            name: 'tail',
            label: 'tail([1, 2, 3])',
            input: 'tail([1, 2, 3])',
            legacy: 'tail',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return [2, 3];
            }
        },
        {
            name: 'take',
            label: 'take([1, 2, 3])',
            input: 'take([1, 2, 3])',
            legacy: 'take',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return [1];
            }
        },
        {
            name: 'take',
            legacy: 'take',
            label: 'take([1, 2, 3], 2)',
            input: 'take([1, 2, 3], 2)',
            run: function (fn) {
                return fn([1, 2, 3], 2);
            },
            expected: function () {
                return [1, 2];
            }
        },
        {
            name: 'takeRight',
            label: 'takeRight([1, 2, 3])',
            input: 'takeRight([1, 2, 3])',
            legacy: 'takeRight',
            run: function (fn) {
                return fn([1, 2, 3]);
            },
            expected: function () {
                return [3];
            }
        },
        {
            name: 'takeRight',
            legacy: 'takeRight',
            label: 'takeRight([1, 2, 3], 2)',
            input: 'takeRight([1, 2, 3], 2)',
            run: function (fn) {
                return fn([1, 2, 3], 2);
            },
            expected: function () {
                return [2, 3];
            }
        },
        {
            name: 'takeRightWhile',
            label: 'takeRightWhile(1, 2)',
            input: 'takeRightWhile(1, 2)',
            legacy: 'takeRightWhile',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'takeWhile',
            label: 'takeWhile(1, 2)',
            input: 'takeWhile(1, 2)',
            legacy: 'takeWhile',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'tap',
            label: 'tap([1, 2, 3], function (n) { return n > 1; })',
            input: 'tap([1, 2, 3], function (n) { return n > 1; })',
            run: function (fn) {
                return fn([1, 2, 3], function (n) { return n > 1; });
            },
            expected: function () {
                return [1, 2, 3];
            }
        },
        {
            name: 'template',
            label: "compiled({ 'user': 'fred' })",
            input: "compiled({ 'user': 'fred' })",
            legacy: 'template',
            run: function () {
                var template = require('lodash/template');
                var compiled = template('hello <%= user %>!');
                return compiled({ user: 'fred' });
            },
            expected: function () {
                return 'hello fred!';
            }
        },
        {
            name: 'template',
            legacy: 'template',
            label: "compiled({ 'value': '<script>' })",
            input: "compiled({ 'value': '<script>' })",
            run: function () {
                var template = require('lodash/template');
                var compiled = template('hello <%= user %>!');
                compiled = template('<b><%- value %></b>');
                return compiled({ value: '<script>' });
            },
            expected: function () {
                return '<b>&lt;script&gt;</b>';
            }
        },
        {
            name: 'thru',
            label: 'thru([1, 2, 3], function (n) { return n > 1; })',
            input: 'thru([1, 2, 3], function (n) { return n > 1; })',
            run: function (fn) {
                return fn([1, 2, 3], function (n) { return n > 1; });
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'times',
            label: 'times(3, String)',
            input: 'times(3, String)',
            legacy: 'times',
            run: function (fn) {
                return fn(3, String);
            },
            expected: function () {
                return ['0', '1', '2'];
            }
        },
        {
            name: 'times',
            legacy: 'times',
            label: 'times(4, constant(0))',
            input: 'times(4, constant(0))',
            run: function (fn) {
                var constant = require('lodash/constant');
                return fn(4, constant(0));
            },
            expected: function () {
                return [0, 0, 0, 0];
            }
        },
        {
            name: 'toArray',
            label: "toArray({ 'a': 1, 'b': 2 })",
            input: "toArray({ 'a': 1, 'b': 2 })",
            legacy: 'toArray',
            run: function (fn) {
                return fn({ a: 1, b: 2 });
            },
            expected: function () {
                return [1, 2];
            }
        },
        {
            name: 'toArray',
            legacy: 'toArray',
            label: "toArray('abc')",
            input: "toArray('abc')",
            run: function (fn) {
                return fn('abc');
            },
            expected: function () {
                return ['a', 'b', 'c'];
            }
        },
        {
            name: 'toFinite',
            label: 'toFinite(3.2)',
            input: 'toFinite(3.2)',
            legacy: 'toFinite',
            run: function (fn) {
                return fn(3.2);
            },
            expected: function () {
                return 3.2;
            }
        },
        {
            name: 'toFinite',
            legacy: 'toFinite',
            label: 'toFinite(Number.MIN_VALUE)',
            input: 'toFinite(Number.MIN_VALUE)',
            run: function (fn) {
                return fn(Number.MIN_VALUE);
            },
            expected: function () {
                return 5e-324;
            }
        },
        {
            name: 'toInteger',
            label: 'toInteger(3.2)',
            input: 'toInteger(3.2)',
            legacy: 'toInteger',
            run: function (fn) {
                return fn(3.2);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'toInteger',
            legacy: 'toInteger',
            label: 'toInteger(Number.MIN_VALUE)',
            input: 'toInteger(Number.MIN_VALUE)',
            run: function (fn) {
                return fn(Number.MIN_VALUE);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'toLength',
            label: 'toLength(3.2)',
            input: 'toLength(3.2)',
            legacy: 'toLength',
            run: function (fn) {
                return fn(3.2);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'toLength',
            legacy: 'toLength',
            label: 'toLength(Number.MIN_VALUE)',
            input: 'toLength(Number.MIN_VALUE)',
            run: function (fn) {
                return fn(Number.MIN_VALUE);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'toLower',
            label: "toLower('--Foo-Bar--')",
            input: "toLower('--Foo-Bar--')",
            legacy: 'toLower',
            run: function (fn) {
                return fn('--Foo-Bar--');
            },
            expected: function () {
                return '--foo-bar--';
            }
        },
        {
            name: 'toLower',
            legacy: 'toLower',
            label: "toLower('fooBar')",
            input: "toLower('fooBar')",
            run: function (fn) {
                return fn('fooBar');
            },
            expected: function () {
                return 'foobar';
            }
        },
        {
            name: 'toNumber',
            label: 'toNumber(3.2)',
            input: 'toNumber(3.2)',
            legacy: 'toNumber',
            run: function (fn) {
                return fn(3.2);
            },
            expected: function () {
                return 3.2;
            }
        },
        {
            name: 'toNumber',
            legacy: 'toNumber',
            label: 'toNumber(Number.MIN_VALUE)',
            input: 'toNumber(Number.MIN_VALUE)',
            run: function (fn) {
                return fn(Number.MIN_VALUE);
            },
            expected: function () {
                return 5e-324;
            }
        },
        {
            name: 'toPairs',
            label: 'toPairs(1, 2)',
            input: 'toPairs(1, 2)',
            legacy: 'toPairs',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'toPairsIn',
            label: 'toPairsIn(1, 2)',
            input: 'toPairsIn(1, 2)',
            legacy: 'toPairsIn',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'toPath',
            label: "toPath('a.b.c')",
            input: "toPath('a.b.c')",
            legacy: 'toPath',
            run: function (fn) {
                return fn('a.b.c');
            },
            expected: function () {
                return ['a', 'b', 'c'];
            }
        },
        {
            name: 'toPath',
            legacy: 'toPath',
            label: "toPath('a[0].b.c')",
            input: "toPath('a[0].b.c')",
            run: function (fn) {
                return fn('a[0].b.c');
            },
            expected: function () {
                return ['a', '0', 'b', 'c'];
            }
        },
        {
            name: 'toPlainObject',
            label: 'toPlainObject(1, 2)',
            input: 'toPlainObject(1, 2)',
            legacy: 'toPlainObject',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'toSafeInteger',
            label: 'toSafeInteger(3.2)',
            input: 'toSafeInteger(3.2)',
            legacy: 'toSafeInteger',
            run: function (fn) {
                return fn(3.2);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'toSafeInteger',
            legacy: 'toSafeInteger',
            label: 'toSafeInteger(Number.MIN_VALUE)',
            input: 'toSafeInteger(Number.MIN_VALUE)',
            run: function (fn) {
                return fn(Number.MIN_VALUE);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'toString',
            label: 'toString(null)',
            input: 'toString(null)',
            legacy: 'toString',
            run: function (fn) {
                return fn(null);
            },
            expected: function () {
                return '';
            }
        },
        {
            name: 'toString',
            label: 'toString(-0)',
            input: 'toString(-0)',
            run: function (fn) {
                return fn(-0);
            },
            expected: function () {
                return '-0';
            }
        },
        {
            name: 'toUpper',
            label: "toUpper('--foo-bar--')",
            input: "toUpper('--foo-bar--')",
            legacy: 'toUpper',
            run: function (fn) {
                return fn('--foo-bar--');
            },
            expected: function () {
                return '--FOO-BAR--';
            }
        },
        {
            name: 'toUpper',
            legacy: 'toUpper',
            label: "toUpper('fooBar')",
            input: "toUpper('fooBar')",
            run: function (fn) {
                return fn('fooBar');
            },
            expected: function () {
                return 'FOOBAR';
            }
        },
        {
            name: 'transform',
            label: 'transform(1, 2)',
            input: 'transform(1, 2)',
            legacy: 'transform',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'trim',
            label: "trim('  abc  ')",
            input: "trim('  abc  ')",
            legacy: 'trim',
            run: function (fn) {
                return fn('  abc  ');
            },
            expected: function () {
                return 'abc';
            }
        }
    ];
}

module.exports = cases;
