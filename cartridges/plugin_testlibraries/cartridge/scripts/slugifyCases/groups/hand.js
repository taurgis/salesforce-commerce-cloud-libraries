'use strict';

/**
 * slugify checks used by storefront URL scripts.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'slugify',
            legacy: 'slugify',
            label: 'replaces spaces',
            input: 'foo bar baz',
            args: ['foo bar baz'],
            expected: function () { return 'foo-bar-baz'; }
        },
        {
            name: 'slugify',
            label: 'transliterates an accent',
            input: 'Crème Brûlée',
            args: ['Crème Brûlée'],
            expected: function () { return 'Creme-Brulee'; }
        },
        {
            name: 'slugify',
            legacy: 'locale',
            label: 'uses the German locale',
            input: 'Äpfel',
            args: ['Äpfel', { locale: 'de' }],
            expected: function () { return 'AEpfel'; }
        },
        {
            name: 'slugify',
            legacy: 'strict',
            label: 'strips punctuation in strict mode',
            input: 'foo_bar. -@-baz!',
            args: ['foo_bar. -@-baz!', { strict: true }],
            expected: function () { return 'foobar-baz'; }
        },
        {
            name: 'slugify',
            label: 'rejects a non-string',
            input: 'undefined',
            throws: 'Error',
            message: 'slugify: string argument expected',
            args: [undefined]
        }
    ];
}

module.exports = cases;
