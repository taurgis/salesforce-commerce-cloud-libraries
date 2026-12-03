'use strict';

/**
 * Ramda cases, group 0.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'allPass',
            legacy: 'allPass',
            label: 'R.allPass([function (n) { return n > 0; }, function (n) { return n < 5; }])(3)',
            input: 'R.allPass([function (n) { return n > 0; }, function (n) { return n < 5; }])(3)',
            run: function (fn) {
                return fn([function (n) { return n > 0; }, function (n) { return n < 5; }])(3);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'andThen',
            label: 'typeof R.andThen(function (n) { return n + 1; }, { then: function (ok) { return ok(1); } })',
            input: 'typeof R.andThen(function (n) { return n + 1; }, { then: function (ok) { return ok(1); } })',
            run: function (fn) {
                return typeof fn(function (n) { return n + 1; }, { then: function (ok) { return ok(1); } });
            },
            expected: function () {
                return 'number';
            }
        },
        {
            name: 'anyPass',
            label: 'R.anyPass([function (n) { return n > 10; }, function (n) { return n === 3; }])(3)',
            input: 'R.anyPass([function (n) { return n > 10; }, function (n) { return n === 3; }])(3)',
            run: function (fn) {
                return fn([function (n) { return n > 10; }, function (n) { return n === 3; }])(3);
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'applyTo',
            label: 'R.applyTo(2, function (n) { return n + 1; })',
            input: 'R.applyTo(2, function (n) { return n + 1; })',
            run: function (fn) {
                return fn(2, function (n) { return n + 1; });
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'clone',
            label: 'R.clone(1, 2)',
            input: 'R.clone(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'collectBy',
            label: 'R.collectBy(function (n) { return n > 1; }, [1, 2, 3])',
            input: 'R.collectBy(function (n) { return n > 1; }, [1, 2, 3])',
            run: function (fn) {
                return fn(function (n) { return n > 1; }, [1, 2, 3]);
            },
            expected: function () {
                return [[1], [2, 3]];
            }
        },
        {
            name: 'complement',
            legacy: 'complement',
            label: 'R.complement(1, 2)',
            input: 'R.complement(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return [null];
            }
        },
        {
            name: 'compose',
            legacy: 'compose',
            label: 'R.compose(function (a) { return a + 1; })(2)',
            input: 'R.compose(function (a) { return a + 1; })(2)',
            run: function (fn) {
                return fn(function (a) { return a + 1; })(2);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'cond',
            legacy: 'cond',
            label: 'R.cond([[function (n) { return n === 0; }, function () { return "zero"; }], [function () { return true; }, function (n) ',
            input: 'R.cond([[function (n) { return n === 0; }, function () { return "zero"; }], [function () { return true; }, function (n) { return "other " + n; }]])(0)',
            run: function (fn) {
                return fn([[function (n) { return n === 0; }, function () { return 'zero'; }], [function () { return true; }, function (n) { return 'other ' + n; }]])(0);
            },
            expected: function () {
                return 'zero';
            }
        },
        {
            name: 'constructN',
            label: 'R.constructN(1, function (name) { this.name = name; })("Ada").name',
            input: 'R.constructN(1, function (name) { this.name = name; })("Ada").name',
            run: function (fn) {
                return fn(1, function (name) { this.name = name; })('Ada').name;
            },
            expected: function () {
                return 'Ada';
            }
        },
        {
            name: 'converge',
            label: 'R.converge(function (a, b) { return a + b; }, [function (n) { return n; }, function (n) { return n * 2; }])(3)',
            input: 'R.converge(function (a, b) { return a + b; }, [function (n) { return n; }, function (n) { return n * 2; }])(3)',
            run: function (fn) {
                return fn(function (a, b) { return a + b; }, [function (n) { return n; }, function (n) { return n * 2; }])(3);
            },
            expected: function () {
                return 9;
            }
        },
        {
            name: 'curryN',
            label: 'R.curryN(2, function (a, b) { return a + b; })(1)(2)',
            input: 'R.curryN(2, function (a, b) { return a + b; })(1)(2)',
            run: function (fn) {
                return fn(2, function (a, b) { return a + b; })(1)(2);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'defaultTo',
            legacy: 'defaultTo',
            label: 'R.defaultTo(1, 2)',
            input: 'R.defaultTo(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'evolve',
            legacy: 'evolve',
            label: 'R.evolve(1, 2)',
            input: 'R.evolve(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'forEachObjIndexed',
            label: 'R.forEachObjIndexed(1, 2)',
            input: 'R.forEachObjIndexed(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'groupBy',
            legacy: 'groupBy',
            label: 'R.groupBy(function (n) { return n > 1; }, [1, 2, 3])',
            input: 'R.groupBy(function (n) { return n > 1; }, [1, 2, 3])',
            run: function (fn) {
                return fn(function (n) { return n > 1; }, [1, 2, 3]);
            },
            expected: function () {
                return { false: [1], true: [2, 3] };
            }
        },
        {
            name: 'has',
            label: 'R.has(1, 2)',
            input: 'R.has(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'ifElse',
            legacy: 'ifElse',
            label: 'R.ifElse(function (n) { return n > 0; }, function (n) { return n + 1; }, function (n) { return n - 1; })(2)',
            input: 'R.ifElse(function (n) { return n > 0; }, function (n) { return n + 1; }, function (n) { return n - 1; })(2)',
            run: function (fn) {
                return fn(function (n) { return n > 0; }, function (n) { return n + 1; }, function (n) { return n - 1; })(2);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'invert',
            label: 'R.invert(1, 2)',
            input: 'R.invert(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'invertObj',
            label: 'R.invertObj(1, 2)',
            input: 'R.invertObj(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'juxt',
            label: 'R.juxt([Math.min, Math.max])(1, 4, 2)',
            input: 'R.juxt([Math.min, Math.max])(1, 4, 2)',
            run: function (fn) {
                return fn([Math.min, Math.max])(1, 4, 2);
            },
            expected: function () {
                return [1, 4];
            }
        },
        {
            name: 'lens',
            legacy: 'lens',
            label: 'R.view(R.lens(R.prop("x"), R.assoc("x")), { x: 1, y: 2 })',
            input: 'R.view(R.lens(R.prop("x"), R.assoc("x")), { x: 1, y: 2 })',
            run: function (fn) {
                var R = require('ramda/index');
                return R.view(fn(R.prop('x'), R.assoc('x')), { x: 1, y: 2 });
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'lensPath',
            label: 'R.view(R.lensPath(["a", "b"]), { a: { b: 2 } })',
            input: 'R.view(R.lensPath(["a", "b"]), { a: { b: 2 } })',
            run: function (fn) {
                var R = require('ramda/index');
                return R.view(fn(['a', 'b']), { a: { b: 2 } });
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'lensProp',
            label: 'R.view(R.lensProp("a"), { a: 1 })',
            input: 'R.view(R.lensProp("a"), { a: 1 })',
            run: function (fn) {
                var R = require('ramda/index');
                return R.view(fn('a'), { a: 1 });
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'mapKeys',
            label: 'R.mapKeys(1, 2)',
            input: 'R.mapKeys(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'mapObjIndexed',
            label: 'R.mapObjIndexed(1, 2)',
            input: 'R.mapObjIndexed(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'memoizeWith',
            label: 'R.memoizeWith(function (n) { return String(n); }, function (n) { return n + 1; })(2)',
            input: 'R.memoizeWith(function (n) { return String(n); }, function (n) { return n + 1; })(2)',
            run: function (fn) {
                return fn(function (n) { return String(n); }, function (n) { return n + 1; })(2);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'mergeDeepLeft',
            legacy: 'mergeDeepLeft',
            label: 'R.mergeDeepLeft(1, 2)',
            input: 'R.mergeDeepLeft(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'mergeDeepRight',
            label: 'R.mergeDeepRight(1, 2)',
            input: 'R.mergeDeepRight(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'nAry',
            label: 'R.nAry(1, function (a, b) { return [a, b]; })(1, 2)',
            input: 'R.nAry(1, function (a, b) { return [a, b]; })(1, 2)',
            run: function (fn) {
                return fn(1, function (a, b) { return [a, b]; })(1, 2);
            },
            expected: function () {
                return [1, null];
            }
        },
        {
            name: 'objOf',
            label: 'R.objOf(1, 2)',
            input: 'R.objOf(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return { 1: 2 };
            }
        },
        {
            name: 'on',
            label: 'R.on(function (a, b) { return a - b; }, function (o) { return o.n; }, { n: 2 }, { n: 5 })',
            input: 'R.on(function (a, b) { return a - b; }, function (o) { return o.n; }, { n: 2 }, { n: 5 })',
            run: function (fn) {
                return fn(function (a, b) { return a - b; }, function (o) { return o.n; }, { n: 2 }, { n: 5 });
            },
            expected: function () {
                return -3;
            }
        },
        {
            name: 'pickBy',
            label: 'R.pickBy(1, 2)',
            input: 'R.pickBy(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'pipe',
            legacy: 'pipe',
            label: 'R.pipe(function (a) { return a + 1; })(2)',
            input: 'R.pipe(function (a) { return a + 1; })(2)',
            run: function (fn) {
                return fn(function (a) { return a + 1; })(2);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'pipeWith',
            label: 'R.pipeWith(function (f, n) { return f(n); }, [function (n) { return n + 1; }, function (n) { return n * 2; }])(3)',
            input: 'R.pipeWith(function (f, n) { return f(n); }, [function (n) { return n + 1; }, function (n) { return n * 2; }])(3)',
            run: function (fn) {
                return fn(function (f, n) { return f(n); }, [function (n) { return n + 1; }, function (n) { return n * 2; }])(3);
            },
            expected: function () {
                return 8;
            }
        },
        {
            name: 'promap',
            label: 'R.promap(function (n) { return n + 1; }, function (n) { return n * 2; }, function (n) { return n + 3; })(1)',
            input: 'R.promap(function (n) { return n + 1; }, function (n) { return n * 2; }, function (n) { return n + 3; })(1)',
            run: function (fn) {
                return fn(function (n) { return n + 1; }, function (n) { return n * 2; }, function (n) { return n + 3; })(1);
            },
            expected: function () {
                return 10;
            }
        },
        {
            name: 'rebuild',
            label: 'R.rebuild(1, 2)',
            input: 'R.rebuild(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return {};
            }
        },
        {
            name: 'reduceBy',
            label: 'R.reduceBy(function (acc, n) { return acc + n; }, 0, function (n) { return n > 1 ? "big" : "small"; }, [1, 2, 3])',
            input: 'R.reduceBy(function (acc, n) { return acc + n; }, 0, function (n) { return n > 1 ? "big" : "small"; }, [1, 2, 3])',
            run: function (fn) {
                return fn(function (acc, n) { return acc + n; }, 0, function (n) { return n > 1 ? 'big' : 'small'; }, [1, 2, 3]);
            },
            expected: function () {
                return { small: 1, big: 5 };
            }
        },
        {
            name: 'reduceWhile',
            label: 'R.reduceWhile(function (acc) { return acc < 3; }, function (acc, n) { return acc + n; }, 0, [1, 2, 3])',
            input: 'R.reduceWhile(function (acc) { return acc < 3; }, function (acc, n) { return acc + n; }, 0, [1, 2, 3])',
            run: function (fn) {
                return fn(function (acc) { return acc < 3; }, function (acc, n) { return acc + n; }, 0, [1, 2, 3]);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'reduced',
            label: 'R.reduced(1, 2)',
            input: 'R.reduced(1, 2)',
            run: function (fn) {
                return fn(1, 2);
            },
            expected: function () {
                return { '@@transducer/value': 1, '@@transducer/reduced': true };
            }
        }
    ];
}

module.exports = cases;
