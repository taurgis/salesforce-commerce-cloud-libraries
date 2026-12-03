'use strict';

/**
 * Seeded chance cases, group 3.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'year',
            label: 'year()',
            input: 'year()',
            legacy: 'year',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '2047';
            }
        },
        {
            name: 'zip',
            label: 'zip()',
            input: 'zip()',
            legacy: 'zip',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '27380';
            }
        }
    ];
}

module.exports = cases;
