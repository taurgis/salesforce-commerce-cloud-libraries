'use strict';

/**
 * Lodash cases, group 9.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'trim',
            legacy: 'trim',
            label: "trim('-_-abc-_-', '_-')",
            input: "trim('-_-abc-_-', '_-')",
            run: function (fn) {
                return fn('-_-abc-_-', '_-');
            },
            expected: function () {
                return 'abc';
            }
        },
        {
            name: 'trimEnd',
            label: "trimEnd('  abc  ')",
            input: "trimEnd('  abc  ')",
            legacy: 'trimEnd',
            run: function (fn) {
                return fn('  abc  ');
            },
            expected: function () {
                return '  abc';
            }
        },
        {
            name: 'trimEnd',
            legacy: 'trimEnd',
            label: "trimEnd('-_-abc-_-', '_-')",
            input: "trimEnd('-_-abc-_-', '_-')",
            run: function (fn) {
                return fn('-_-abc-_-', '_-');
            },
            expected: function () {
                return '-_-abc';
            }
        },
        {
            name: 'trimStart',
            label: "trimStart('  abc  ')",
            input: "trimStart('  abc  ')",
            legacy: 'trimStart',
            run: function (fn) {
                return fn('  abc  ');
            },
            expected: function () {
                return 'abc  ';
            }
        },
        {
            name: 'trimStart',
            legacy: 'trimStart',
            label: "trimStart('-_-abc-_-', '_-')",
            input: "trimStart('-_-abc-_-', '_-')",
            run: function (fn) {
                return fn('-_-abc-_-', '_-');
            },
            expected: function () {
                return 'abc-_-';
            }
        },
        {
            name: 'truncate',
            label: "truncate('hi-diddly-ho there, neighborino')",
            input: "truncate('hi-diddly-ho there, neighborino')",
            legacy: 'truncate',
            run: function (fn) {
                return fn('hi-diddly-ho there, neighborino');
            },
            expected: function () {
                return 'hi-diddly-ho there, neighbo...';
            }
        },
        {
            name: 'unary',
            label: "map(['6', '8', '10'], unary(parseInt))",
            input: "map(['6', '8', '10'], unary(parseInt))",
            legacy: 'unary',
            run: function (fn) {
                var map = require('lodash/map');
                return map(['6', '8', '10'], fn(parseInt));
            },
            expected: function () {
                return [6, 8, 10];
            }
        },
        {
            name: 'unescape',
            label: "unescape('fred, barney, &amp; pebbles')",
            input: "unescape('fred, barney, &amp; pebbles')",
            legacy: 'unescape',
            run: function (fn) {
                return fn('fred, barney, &amp; pebbles');
            },
            expected: function () {
                return 'fred, barney, & pebbles';
            }
        },
        {
            name: 'union',
            label: 'union([2, 3], [1, 2])',
            input: 'union([2, 3], [1, 2])',
            legacy: 'union',
            run: function (fn) {
                return fn([2, 3], [1, 2]);
            },
            expected: function () {
                return [2, 3, 1];
            }
        },
        {
            name: 'unionBy',
            label: 'unionBy([2.1], [1.2, 2.3], Math.floor)',
            input: 'unionBy([2.1], [1.2, 2.3], Math.floor)',
            legacy: 'unionBy',
            run: function (fn) {
                return fn([2.1], [1.2, 2.3], Math.floor);
            },
            expected: function () {
                return [2.1, 1.2];
            }
        },
        {
            name: 'unionBy',
            legacy: 'unionBy',
            label: "unionBy([{ 'x': 1 }], [{ 'x': 2 }, { 'x': 1 }], 'x')",
            input: "unionBy([{ 'x': 1 }], [{ 'x': 2 }, { 'x': 1 }], 'x')",
            run: function (fn) {
                return fn([{ x: 1 }], [{ x: 2 }, { x: 1 }], 'x');
            },
            expected: function () {
                return [{ x: 1 }, { x: 2 }];
            }
        },
        {
            name: 'unionWith',
            label: 'unionWith(objects, others, isEqual)',
            input: 'unionWith(objects, others, isEqual)',
            legacy: 'unionWith',
            run: function (fn) {
                var isEqual = require('lodash/isEqual');
                var objects = [{ x: 1, y: 2 }, { x: 2, y: 1 }];
                var others = [{ x: 1, y: 1 }, { x: 1, y: 2 }];
                return fn(objects, others, isEqual);
            },
            expected: function () {
                return [{ x: 1, y: 2 }, { x: 2, y: 1 }, { x: 1, y: 1 }];
            }
        },
        {
            name: 'uniq',
            label: 'uniq([2, 1, 2])',
            input: 'uniq([2, 1, 2])',
            legacy: 'uniq',
            run: function (fn) {
                return fn([2, 1, 2]);
            },
            expected: function () {
                return [2, 1];
            }
        },
        {
            name: 'uniqBy',
            label: 'uniqBy([2.1, 1.2, 2.3], Math.floor)',
            input: 'uniqBy([2.1, 1.2, 2.3], Math.floor)',
            legacy: 'uniqBy',
            run: function (fn) {
                return fn([2.1, 1.2, 2.3], Math.floor);
            },
            expected: function () {
                return [2.1, 1.2];
            }
        },
        {
            name: 'uniqBy',
            legacy: 'uniqBy',
            label: "uniqBy([{ 'x': 1 }, { 'x': 2 }, { 'x': 1 }], 'x')",
            input: "uniqBy([{ 'x': 1 }, { 'x': 2 }, { 'x': 1 }], 'x')",
            run: function (fn) {
                return fn([{ x: 1 }, { x: 2 }, { x: 1 }], 'x');
            },
            expected: function () {
                return [{ x: 1 }, { x: 2 }];
            }
        },
        {
            name: 'uniqWith',
            label: 'uniqWith(objects, isEqual)',
            input: 'uniqWith(objects, isEqual)',
            legacy: 'uniqWith',
            run: function (fn) {
                var isEqual = require('lodash/isEqual');
                var objects = [{ x: 1, y: 2 }, { x: 2, y: 1 }, { x: 1, y: 2 }];
                return fn(objects, isEqual);
            },
            expected: function () {
                return [{ x: 1, y: 2 }, { x: 2, y: 1 }];
            }
        },
        {
            name: 'unset',
            label: "unset(object, 'a[0].b.c')",
            input: "unset(object, 'a[0].b.c')",
            legacy: 'unset',
            run: function (fn) {
                var object = { a: [{ b: { c: 7 } }] };
                return fn(object, 'a[0].b.c');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'unset',
            legacy: 'unset',
            label: "unset(object, ['a', '0', 'b', 'c'])",
            input: "unset(object, ['a', '0', 'b', 'c'])",
            run: function (fn) {
                var object = { a: [{ b: { c: 7 } }] };
                return fn(object, ['a', '0', 'b', 'c']);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'unzip',
            label: 'unzip(1, 2)',
            input: 'unzip(1, 2)',
            legacy: 'unzip',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'unzipWith',
            label: 'unzipWith(1, 2)',
            input: 'unzipWith(1, 2)',
            legacy: 'unzipWith',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'update',
            label: 'update(1, 2)',
            input: 'update(1, 2)',
            legacy: 'update',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'updateWith',
            label: "updateWith({}, '[0][1]', function() { return 'a'; }, Object)",
            input: "updateWith({}, '[0][1]', function() { return 'a'; }, Object)",
            legacy: 'updateWith',
            run: function (fn) {
                return fn({}, '[0][1]', function () { return 'a'; }, Object);
            },
            expected: function () {
                return { 0: { 1: 'a' } };
            }
        },
        {
            name: 'upperCase',
            label: "upperCase('--foo-bar')",
            input: "upperCase('--foo-bar')",
            legacy: 'upperCase',
            run: function (fn) {
                return fn('--foo-bar');
            },
            expected: function () {
                return 'FOO BAR';
            }
        },
        {
            name: 'upperCase',
            legacy: 'upperCase',
            label: "upperCase('fooBar')",
            input: "upperCase('fooBar')",
            run: function (fn) {
                return fn('fooBar');
            },
            expected: function () {
                return 'FOO BAR';
            }
        },
        {
            name: 'upperFirst',
            label: "upperFirst('fred')",
            input: "upperFirst('fred')",
            legacy: 'upperFirst',
            run: function (fn) {
                return fn('fred');
            },
            expected: function () {
                return 'Fred';
            }
        },
        {
            name: 'upperFirst',
            legacy: 'upperFirst',
            label: "upperFirst('FRED')",
            input: "upperFirst('FRED')",
            run: function (fn) {
                return fn('FRED');
            },
            expected: function () {
                return 'FRED';
            }
        },
        {
            name: 'values',
            label: 'values(1, 2)',
            input: 'values(1, 2)',
            legacy: 'values',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'valuesIn',
            label: 'valuesIn(1, 2)',
            input: 'valuesIn(1, 2)',
            legacy: 'valuesIn',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [];
            }
        },
        {
            name: 'without',
            label: 'without([2, 1, 2, 3], 1, 2)',
            input: 'without([2, 1, 2, 3], 1, 2)',
            legacy: 'without',
            run: function (fn) {
                return fn([2, 1, 2, 3], 1, 2);
            },
            expected: function () {
                return [3];
            }
        },
        {
            name: 'words',
            label: "words('fred, barney, & pebbles')",
            input: "words('fred, barney, & pebbles')",
            legacy: 'words',
            run: function (fn) {
                return fn('fred, barney, & pebbles');
            },
            expected: function () {
                return ['fred', 'barney', 'pebbles'];
            }
        },
        {
            name: 'after',
            label: 'after(2) runs on the second call',
            input: 'after(2, fn)()',
            legacy: 'after',
            run: function (fn) {
                var calls = 0;
                var wrapped = fn(2, function () {
                    calls += 1;
                    return 'done';
                });
                wrapped();
                return [wrapped(), calls];
            },
            expected: function () {
                return ['done', 1];
            }
        },
        {
            name: 'before',
            label: 'before(2) stops after one successful call',
            input: 'before(2, fn)()',
            run: function (fn) {
                var wrapped = fn(2, function () { return 'once'; });
                wrapped();
                return wrapped();
            },
            expected: function () {
                return 'once';
            }
        },
        {
            name: 'bind',
            label: 'bind fixes this and a leading argument',
            input: "bind(greet, { user: 'fred' }, 'hi')('!')",
            legacy: 'bind',
            run: function (fn) {
                /**
                 * @param {string} greeting - the greeting
                 * @param {string} punctuation - the ending
                 * @returns {string} the greeting
                 */
                function greet(greeting, punctuation) {
                    return greeting + ' ' + this.user + punctuation;
                }
                return fn(greet, { user: 'fred' }, 'hi')('!');
            },
            expected: function () {
                return 'hi fred!';
            }
        },
        {
            name: 'bindKey',
            label: 'bindKey looks up the method at call time',
            input: "bindKey({ user: 'fred', greet: greet }, 'greet', 'hi')('!')",
            legacy: 'bindKey',
            run: function (fn) {
                return fn({
                    user: 'fred',
                    greet: function (greeting, punctuation) {
                        return greeting + ' ' + this.user + punctuation;
                    }
                }, 'greet', 'hi')('!');
            },
            expected: function () {
                return 'hi fred!';
            }
        },
        {
            name: 'commit',
            label: 'commit wraps the current value',
            input: 'commit on _([1, 2, 3])',
            run: function (fn) {
                var wrapped = require('lodash/wrapperLodash')([1, 2, 3]);
                return fn.call(wrapped).value();
            },
            expected: function () {
                return [1, 2, 3];
            }
        },
        {
            name: 'cond',
            label: 'cond picks the first matching pair',
            input: "cond([[matches({ a: 1 }), constant('A')]])({ a: 1 })",
            legacy: 'cond',
            run: function (fn) {
                var matches = require('lodash/matches');
                var constant = require('lodash/constant');
                return fn([[matches({ a: 1 }), constant('A')]])({ a: 1 });
            },
            expected: function () {
                return 'A';
            }
        },
        {
            name: 'conforms',
            label: 'conforms checks each property',
            input: 'conforms({ b: function (n) { return n > 1; } })({ b: 2 })',
            legacy: 'conforms',
            run: function (fn) {
                return fn({ b: function (n) { return n > 1; } })({ b: 2 });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'constant',
            label: 'constant returns the same value',
            input: 'constant(1)()',
            run: function (fn) {
                return fn(1)();
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'flip',
            label: 'flip reverses arguments',
            input: 'flip(function (a, b) { return [a, b]; })(1, 2)',
            legacy: 'flip',
            run: function (fn) {
                return fn(function (a, b) { return [a, b]; })(1, 2);
            },
            expected: function () {
                return [2, 1];
            }
        },
        {
            name: 'flow',
            label: 'flow runs left to right',
            input: 'flow(add, square)(1, 2)',
            legacy: 'flow',
            run: function (fn) {
                var add = require('lodash/add');
                return fn([add, function (n) { return n * n; }])(1, 2);
            },
            expected: function () {
                return 9;
            }
        }
    ];
}

module.exports = cases;
