'use strict';

/**
 * json-logic checks used by promo and eligibility rules.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'apply',
            legacy: 'apply',
            label: 'compares two numbers',
            input: '{"==":[1,1]}',
            args: [{ '==': [1, 1] }, {}],
            expected: function () { return true; }
        },
        {
            name: 'apply',
            label: 'reads a dotted var',
            input: 'a.b',
            args: [{ var: 'a.b' }, { a: { b: 7 } }],
            expected: function () { return 7; }
        },
        {
            name: 'apply',
            label: 'returns the first truthy if branch',
            input: 'if',
            args: [{ if: [false, 'no', 'yes'] }, {}],
            expected: function () { return 'yes'; }
        },
        {
            name: 'truthy',
            legacy: 'truthy',
            label: 'treats an empty array as falsy',
            input: '[]',
            args: [[]],
            expected: function () { return false; }
        },
        {
            name: 'rule_like',
            legacy: 'rule_like',
            label: 'matches a numeric pattern',
            input: '1 number',
            args: [1, 'number'],
            expected: function () { return true; }
        },
        {
            name: 'apply',
            label: 'rejects an unknown operator',
            input: 'fubar',
            throws: 'Error',
            message: 'Unrecognized operation fubar',
            args: [{ fubar: [] }]
        }
    ];
}

module.exports = cases;
