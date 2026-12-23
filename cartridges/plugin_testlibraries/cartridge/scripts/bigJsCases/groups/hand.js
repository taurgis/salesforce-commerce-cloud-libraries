'use strict';

/**
 * big.js checks used by storefront price scripts.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'Big',
            legacy: 'plus',
            label: '0.1 plus 0.2',
            input: '0.1 + 0.2',
            run: function (Big) {
                return new Big('0.1').plus('0.2').toString();
            },
            expected: function () { return '0.3'; }
        },
        {
            name: 'Big',
            legacy: 'minus',
            label: '1 minus 0.9',
            input: '1 - 0.9',
            run: function (Big) {
                return new Big(1).minus(0.9).toString();
            },
            expected: function () { return '0.1'; }
        },
        {
            name: 'Big',
            legacy: 'times',
            label: '19.99 times 3',
            input: '19.99 * 3',
            run: function (Big) {
                return new Big('19.99').times(3).toFixed(2);
            },
            expected: function () { return '59.97'; }
        },
        {
            name: 'Big',
            legacy: 'div',
            label: '10 divided by 3 to 2 decimal places',
            input: '10 / 3',
            run: function (Big) {
                return new Big(10).div(3).toFixed(2);
            },
            expected: function () { return '3.33'; }
        },
        {
            name: 'Big',
            legacy: 'round',
            label: 'tax rounded half up',
            input: '19.99 * 0.21',
            run: function (Big) {
                return new Big('19.99').times('0.21').round(2).toString();
            },
            expected: function () { return '4.2'; }
        },
        {
            name: 'Big',
            label: 'negative zero prints as 0',
            input: '-0',
            run: function (Big) {
                return new Big('-0').toString();
            },
            expected: function () { return '0'; }
        },
        {
            name: 'Big',
            label: 'division by zero throws',
            input: '1 / 0',
            throws: 'Error',
            message: 'Division by zero',
            run: function (Big) {
                return new Big(1).div(0);
            }
        }
    ];
}

module.exports = cases;
