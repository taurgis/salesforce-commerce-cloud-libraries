'use strict';

/**
 * Seeded chance cases, group 0.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'address',
            label: 'address()',
            input: 'address()',
            legacy: 'address',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '420 Kucza Square';
            }
        },
        {
            name: 'age',
            label: 'age()',
            input: 'age()',
            legacy: 'age',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 27;
            }
        },
        {
            name: 'altitude',
            label: 'altitude()',
            input: 'altitude()',
            legacy: 'altitude',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 1841.43369;
            }
        },
        {
            name: 'ampm',
            label: 'ampm()',
            input: 'ampm()',
            legacy: 'ampm',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'am';
            }
        },
        {
            name: 'androidId',
            label: 'androidId()',
            input: 'androidId()',
            legacy: 'androidId',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'APA91KkV3oN1Q2YXWmZWbHeKz5231W5DpOrVC6BYPos4PcL68USJHZGqV5GlefqEc_WHf8kBAKQS_EISNQMW4U7bLEtVZf-niZa6M7_10OWjZqeZbQJzrNI8HfOCc82O-tX4caz8ELLIjMe-w9Fmlww-5_lUVWo_LrEoSBUh-PwfUKOKK0XqRlY';
            }
        },
        {
            name: 'animal',
            label: 'animal()',
            input: 'animal()',
            legacy: 'animal',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'Viper';
            }
        },
        {
            name: 'appleToken',
            label: 'appleToken()',
            input: 'appleToken()',
            legacy: 'appleToken',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '6e9bf7a7a099f09c5d63baaa9b417194b40711b7d6bc98650519b5fdd14d095d';
            }
        },
        {
            name: 'areacode',
            label: 'areacode()',
            input: 'areacode()',
            legacy: 'areaCode',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '(363)';
            }
        },
        {
            name: 'avatar',
            label: 'avatar()',
            input: 'avatar()',
            legacy: 'avatar',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '//www.gravatar.com/avatar/6489cbd71ef43e08d2b13d37bd10add7';
            }
        },
        {
            name: 'bbPin',
            label: 'bbPin()',
            input: 'bbPin()',
            legacy: 'bbpin',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'b4e15c0c';
            }
        },
        {
            name: 'bool',
            label: 'bool()',
            input: 'bool()',
            legacy: 'bool',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'cc',
            label: 'cc({ length: 8 })',
            input: 'cc({ length: 8 })',
            legacy: 'cc',
            seed: 123456789,
            run: function (fn) {
                return fn({ length: 8 });
            },
            expected: function () {
                return '30073803708099';
            }
        },
        {
            name: 'ccType',
            label: 'ccType()',
            input: 'ccType()',
            legacy: 'ccType',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'Diners Club Carte Blanche';
            }
        },
        {
            name: 'cf',
            label: 'cf()',
            input: 'cf()',
            legacy: 'cf',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'SRRNRC05E01M340V';
            }
        },
        {
            name: 'character',
            label: 'character()',
            input: 'character()',
            legacy: 'character',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'p';
            }
        },
        {
            name: 'city',
            label: 'city()',
            input: 'city()',
            legacy: 'city',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'Wecesab';
            }
        },
        {
            name: 'coin',
            label: 'coin()',
            input: 'coin()',
            legacy: 'coin',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'heads';
            }
        },
        {
            name: 'color',
            label: 'color()',
            input: 'color()',
            legacy: 'color',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'rgb(183,78,230)';
            }
        },
        {
            name: 'company',
            label: 'company()',
            input: 'company()',
            legacy: 'company',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'Clear Channel Communications Inc.';
            }
        },
        {
            name: 'coordinates',
            label: 'coordinates()',
            input: 'coordinates()',
            legacy: 'coordinates',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '-52.53865, 77.48638';
            }
        },
        {
            name: 'country',
            label: 'country()',
            input: 'country()',
            legacy: 'country',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'KM';
            }
        },
        {
            name: 'cpf',
            label: 'cpf()',
            input: 'cpf()',
            legacy: 'cpf',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '273.803.708-98';
            }
        },
        {
            name: 'currency',
            label: 'currency()',
            input: 'currency()',
            legacy: 'currency',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return { code: 'CUP', name: 'Cuba Peso' };
            }
        },
        {
            name: 'currency_pair',
            label: 'currency_pair()',
            input: 'currency_pair()',
            legacy: 'currencypair',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return [{ code: 'CUP', name: 'Cuba Peso' }, { code: 'RON', name: 'Romania New Leu' }];
            }
        },
        {
            name: 'date',
            label: 'date({ year: 2014, month: 8, day: 1, hour: 12, minute: 0, second: 0, millisecond: 0, string: true })',
            input: 'date({ year: 2014, month: 8, day: 1, hour: 12, minute: 0, second: 0, millisecond: 0, string: true })',
            legacy: 'date',
            seed: 123456789,
            run: function (fn) {
                return fn({
                    year: 2014, month: 8, day: 1, hour: 12, minute: 0, second: 0, millisecond: 0, string: true
                });
            },
            expected: function () {
                return '9/1/2014';
            }
        },
        {
            name: 'depth',
            label: 'depth()',
            input: 'depth()',
            legacy: 'depth',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return -8705.94372;
            }
        },
        {
            name: 'dice',
            label: 'dice()',
            input: 'dice()',
            legacy: 'dice',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'dollar',
            label: 'dollar()',
            input: 'dollar()',
            legacy: 'dollar',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '$2081.18';
            }
        },
        {
            name: 'domain',
            label: 'domain()',
            input: 'domain()',
            legacy: 'domain',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'kuc.gn';
            }
        },
        {
            name: 'email',
            label: 'email()',
            input: 'email()',
            legacy: 'email',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'kuc@bubowe.vc';
            }
        }
    ];
}

module.exports = cases;
