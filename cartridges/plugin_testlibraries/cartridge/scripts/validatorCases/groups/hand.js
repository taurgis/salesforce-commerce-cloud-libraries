'use strict';

/**
 * validator checks used by storefront scripts.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'isEmail',
            label: 'accepts a normal address',
            input: 'name@example.com',
            args: ['name@example.com'],
            expected: function () { return true; }
        },
        {
            name: 'isEmail',
            label: 'rejects a missing domain',
            input: 'not-an-email',
            args: ['not-an-email'],
            expected: function () { return false; }
        },
        {
            name: 'isURL',
            label: 'accepts an https URL',
            input: 'https://example.com/path',
            args: ['https://example.com/path'],
            expected: function () { return true; }
        },
        {
            name: 'isIBAN',
            label: 'accepts a German IBAN',
            input: 'DE89370400440532013000',
            args: ['DE89370400440532013000'],
            expected: function () { return true; }
        },
        {
            name: 'isVAT',
            label: 'accepts a German VAT number',
            input: 'DE123456789',
            args: ['DE123456789', 'DE'],
            expected: function () { return true; }
        },
        {
            name: 'isPostalCode',
            label: 'accepts a German postal code',
            input: '10115',
            args: ['10115', 'DE'],
            expected: function () { return true; }
        },
        {
            name: 'isCreditCard',
            label: 'accepts a Visa test number',
            input: '4111111111111111',
            args: ['4111111111111111'],
            expected: function () { return true; }
        },
        {
            name: 'isLuhnNumber',
            label: 'accepts a Luhn-valid number',
            input: '4111111111111111',
            args: ['4111111111111111'],
            expected: function () { return true; }
        },
        {
            name: 'normalizeEmail',
            label: 'normalizes a Gmail address',
            input: 'Foo.Bar+tag@Gmail.com',
            args: ['Foo.Bar+tag@Gmail.com'],
            expected: function () { return 'foobar@gmail.com'; }
        }
    ];
}

module.exports = cases;
