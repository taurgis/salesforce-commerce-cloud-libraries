'use strict';

/**
 * semver checks used by storefront scripts.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'valid',
            label: 'accepts a normal version',
            input: '1.2.3',
            args: ['1.2.3'],
            expected: function () { return '1.2.3'; }
        },
        {
            name: 'valid',
            label: 'rejects a missing patch',
            input: '1.2',
            args: ['1.2'],
            expected: function () { return null; }
        },
        {
            name: 'compare',
            label: 'orders two versions',
            input: '1.2.3 1.2.4',
            args: ['1.2.3', '1.2.4'],
            expected: function () { return -1; }
        },
        {
            name: 'satisfies',
            label: 'accepts a caret range',
            input: '1.2.3 ^1.0.0',
            args: ['1.2.3', '^1.0.0'],
            expected: function () { return true; }
        },
        {
            name: 'satisfies',
            label: 'rejects a version outside the range',
            input: '2.0.0 ^1.0.0',
            args: ['2.0.0', '^1.0.0'],
            expected: function () { return false; }
        },
        {
            name: 'inc',
            label: 'increments the patch',
            input: '1.2.3',
            args: ['1.2.3', 'patch'],
            expected: function () { return '1.2.4'; }
        }
    ];
}

module.exports = cases;
