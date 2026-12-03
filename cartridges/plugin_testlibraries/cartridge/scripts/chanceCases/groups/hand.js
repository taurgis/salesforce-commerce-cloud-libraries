'use strict';

/**
 * Chance functions whose result depends on the clock or on a non-JSON value.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'birthday',
            label: 'birthday on a fixed clock',
            input: 'birthday({ string: true }) with Date frozen at 2014-09-01',
            legacy: 'birthday',
            seed: 123456789,
            run: function (fn) {
                var restore = require('../../dateFnsCases/clock').install([2014, 8, 1, 12, 0, 0, 0]);
                var value;
                try {
                    value = fn({ string: true });
                } finally {
                    restore();
                }
                return value;
            },
            expected: function () {
                return '9/27/1987';
            }
        },
        {
            name: 'falsy',
            label: 'falsy draws from a fixed pool',
            input: 'falsy({ pool: [0, false, ""] })',
            legacy: 'falsy',
            seed: 123456789,
            run: function (fn) {
                var value = fn({ pool: [0, false, ''] });
                return value === undefined ? 'undefined' : value;
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'weighted',
            label: 'weighted picks from a seeded draw',
            input: "weighted(['a', 'b', 'c'], [1, 1, 1])",
            legacy: 'weighted',
            seed: 123456789,
            run: function (fn) {
                return fn(['a', 'b', 'c'], [1, 1, 1]);
            },
            expected: function () {
                return 'a';
            }
        }
    ];
}

module.exports = cases;
