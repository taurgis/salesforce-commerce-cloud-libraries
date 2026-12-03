'use strict';

/**
 * Ramda cases, group 9.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'lift',
            label: 'lift applies a function to lists',
            input: 'lift(add)([1], [2])',
            run: function (fn) {
                return fn(function (a, b) { return a + b; })([1], [2]);
            },
            expected: function () {
                return [3];
            }
        },
        {
            name: 'liftN',
            label: 'liftN applies a function of arity 2',
            input: 'liftN(2, add)([1], [2])',
            run: function (fn) {
                return fn(2, function (a, b) { return a + b; })([1], [2]);
            },
            expected: function () {
                return [3];
            }
        },
        {
            name: 'mapAccum',
            label: 'mapAccum threads an accumulator',
            input: 'mapAccum(step, 0, [1, 2])',
            run: function (fn) {
                return fn(function (acc, n) { return [acc + n, acc]; }, 0, [1, 2]);
            },
            expected: function () {
                return [3, [0, 1]];
            }
        },
        {
            name: 'mapAccumRight',
            label: 'mapAccumRight threads from the right',
            input: 'mapAccumRight(step, 0, [1, 2])',
            run: function (fn) {
                return fn(function (acc, n) { return [acc + n, acc]; }, 0, [1, 2]);
            },
            expected: function () {
                return [3, [2, 0]];
            }
        },
        {
            name: 'mergeDeepWith',
            label: 'mergeDeepWith combines nested numbers',
            input: 'mergeDeepWith(add, { a: { b: 1 } }, { a: { b: 2 } })',
            run: function (fn) {
                return fn(function (a, b) { return a + b; }, { a: { b: 1 } }, { a: { b: 2 } });
            },
            expected: function () {
                return { a: { b: 3 } };
            }
        },
        {
            name: 'mergeDeepWithKey',
            label: 'mergeDeepWithKey combines nested numbers',
            input: 'mergeDeepWithKey(add, left, right)',
            run: function (fn) {
                return fn(function (key, a, b) { return a + b; }, { a: { b: 1 } }, { a: { b: 2 } });
            },
            expected: function () {
                return { a: { b: 3 } };
            }
        },
        {
            name: 'mergeWith',
            label: 'mergeWith adds conflicting numbers',
            input: 'mergeWith(add, { a: 1 }, { a: 2 })',
            run: function (fn) {
                return fn(function (a, b) { return a + b; }, { a: 1 }, { a: 2 });
            },
            expected: function () {
                return { a: 3 };
            }
        },
        {
            name: 'mergeWithKey',
            label: 'mergeWithKey adds conflicting numbers',
            input: 'mergeWithKey(add, { a: 1 }, { a: 2 })',
            run: function (fn) {
                return fn(function (key, a, b) { return a + b; }, { a: 1 }, { a: 2 });
            },
            expected: function () {
                return { a: 3 };
            }
        },
        {
            name: 'once',
            label: 'once returns the first result',
            input: 'once(count)()',
            run: function (fn) {
                var count = 0;
                var wrapped = fn(function () { count += 1; return count; });
                wrapped();
                return wrapped();
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'partial',
            label: 'partial fills from the left',
            input: 'partial(pair, [1])(2)',
            run: function (fn) {
                return fn(function (a, b) { return [a, b]; }, [1])(2);
            },
            expected: function () {
                return [1, 2];
            }
        },
        {
            name: 'partialObject',
            label: 'partialObject fills object keys',
            input: 'partialObject(fn, { a: 1 })({ b: 2 })',
            run: function (fn) {
                return fn(function (props) { return props; }, { a: 1 })({ b: 2 });
            },
            expected: function () {
                return { a: 1, b: 2 };
            }
        },
        {
            name: 'partialRight',
            label: 'partialRight fills from the right',
            input: 'partialRight(pair, [2])(1)',
            run: function (fn) {
                return fn(function (a, b) { return [a, b]; }, [2])(1);
            },
            expected: function () {
                return [1, 2];
            }
        },
        {
            name: 'pathEq',
            label: 'pathEq compares a nested value',
            input: "pathEq(2, ['a', 'b'], { a: { b: 2 } })",
            run: function (fn) {
                return fn(2, ['a', 'b'], { a: { b: 2 } });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'propEq',
            label: 'propEq compares a property',
            input: "propEq(2, 'a', { a: 2 })",
            run: function (fn) {
                return fn(2, 'a', { a: 2 });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'propOr',
            label: 'propOr returns the fallback',
            input: "propOr('no', 'b', { a: 1 })",
            run: function (fn) {
                return fn('no', 'b', { a: 1 });
            },
            expected: function () {
                return 'no';
            }
        },
        {
            name: 'propSatisfies',
            label: 'propSatisfies tests a property',
            input: "propSatisfies(gt1, 'a', { a: 2 })",
            run: function (fn) {
                return fn(function (n) { return n > 1; }, 'a', { a: 2 });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'unary',
            label: 'unary keeps one argument',
            input: 'unary(pair)(1, 2)',
            run: function (fn) {
                return fn(function (a, b) { return [a, b]; })(1, 2);
            },
            expected: function () {
                return [1, null];
            }
        },
        {
            name: 'uncurryN',
            label: 'uncurryN applies a curried function',
            input: 'uncurryN(2, add)(1, 2)',
            run: function (fn) {
                return fn(2, function (a) { return function (b) { return a + b; }; })(1, 2);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'unless',
            label: 'unless applies the function when the predicate is false',
            input: 'unless(isEven, add1)(1)',
            run: function (fn) {
                return fn(function (n) { return n % 2 === 0; }, function (n) { return n + 1; })(1);
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'when',
            label: 'when applies the function when the predicate is true',
            input: 'when(isEven, add1)(2)',
            run: function (fn) {
                return fn(function (n) { return n % 2 === 0; }, function (n) { return n + 1; })(2);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'whereEq',
            label: 'whereEq matches a spec',
            input: 'whereEq({ a: 1 }, { a: 1, b: 2 })',
            run: function (fn) {
                return fn({ a: 1 })({ a: 1, b: 2 });
            },
            expected: function () {
                return true;
            }
        }
    ];
}

module.exports = cases;
