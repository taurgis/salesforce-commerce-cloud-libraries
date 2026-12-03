'use strict';

/**
 * Seeded chance cases, group 1.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'euro',
            label: 'euro() amount, grouping aside',
            input: 'euro()',
            legacy: 'euro',
            seed: 123456789,
            run: function (fn) {
                return Number(String(fn()).replace('€', '').replace(',', ''));
            },
            expected: function () {
                return 2081.18;
            }
        },
        {
            name: 'exp',
            label: 'exp()',
            input: 'exp()',
            legacy: 'exp',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '09/2029';
            }
        },
        {
            name: 'exp_month',
            label: 'exp_month()',
            input: 'exp_month()',
            legacy: 'exp_month',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '03';
            }
        },
        {
            name: 'exp_year',
            label: 'exp_year()',
            input: 'exp_year()',
            legacy: 'exp_year',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '2029';
            }
        },
        {
            name: 'fbid',
            label: 'fbid()',
            input: 'fbid()',
            legacy: 'fbid',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '1000084914819100';
            }
        },
        {
            name: 'first',
            label: 'first()',
            input: 'first()',
            legacy: 'first',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'Leo';
            }
        },
        {
            name: 'floating',
            label: 'floating()',
            input: 'floating()',
            legacy: 'float',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return -525806720568.5248;
            }
        },
        {
            name: 'gender',
            label: 'gender()',
            input: 'gender()',
            legacy: 'gender',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'Male';
            }
        },
        {
            name: 'geohash',
            label: 'geohash()',
            input: 'geohash()',
            legacy: 'geohash',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'q9w2cs0';
            }
        },
        {
            name: 'googleAnalytics',
            label: 'googleAnalytics()',
            input: 'googleAnalytics()',
            legacy: 'ga',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'UA-208118-71';
            }
        },
        {
            name: 'guid',
            label: 'guid()',
            input: 'guid()',
            legacy: 'guid',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '6e9bf7a7-099f-59c5-8baa-9b417194b407';
            }
        },
        {
            name: 'hammertime',
            label: 'hammertime()',
            input: 'hammertime()',
            legacy: 'hammertime',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 4045323801766;
            }
        },
        {
            name: 'hash',
            label: 'hash()',
            input: 'hash()',
            legacy: 'hash',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'b4e15c0c0fee5fe2a3b81000e196c6e919fc661c';
            }
        },
        {
            name: 'hashtag',
            label: 'hashtag()',
            input: 'hashtag()',
            legacy: 'hashtag',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '#kuc';
            }
        },
        {
            name: 'hour',
            label: 'hour()',
            input: 'hour()',
            legacy: 'hour',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'integer',
            label: 'integer()',
            input: 'integer()',
            legacy: 'integer',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return -5258067205685248;
            }
        },
        {
            name: 'ip',
            label: 'ip()',
            input: 'ip()',
            legacy: 'ip',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '53.183.78.229';
            }
        },
        {
            name: 'ipv6',
            label: 'ipv6()',
            input: 'ipv6()',
            legacy: 'ipv6',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'b4e1:c0c0:ee5f:2a3b:1000:196c:e919:c661';
            }
        },
        {
            name: 'klout',
            label: 'klout()',
            input: 'klout()',
            legacy: 'klout',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 21;
            }
        },
        {
            name: 'last',
            label: 'last()',
            input: 'last()',
            legacy: 'last',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'Bartoloni';
            }
        },
        {
            name: 'latitude',
            label: 'latitude()',
            input: 'latitude()',
            legacy: 'latitude',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return -52.53865;
            }
        },
        {
            name: 'letter',
            label: 'letter()',
            input: 'letter()',
            legacy: 'letter',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'f';
            }
        },
        {
            name: 'locale',
            label: 'locale()',
            input: 'locale()',
            legacy: 'locale',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'eo';
            }
        },
        {
            name: 'longitude',
            label: 'longitude()',
            input: 'longitude()',
            legacy: 'longitude',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return -105.07729;
            }
        },
        {
            name: 'millisecond',
            label: 'millisecond()',
            input: 'millisecond()',
            legacy: 'millisecond',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 208;
            }
        },
        {
            name: 'minute',
            label: 'minute()',
            input: 'minute()',
            legacy: 'minute',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 12;
            }
        },
        {
            name: 'month',
            label: 'month()',
            input: 'month()',
            legacy: 'month',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'March';
            }
        },
        {
            name: 'name',
            label: 'name()',
            input: 'name()',
            legacy: 'name',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'Leo Grant';
            }
        },
        {
            name: 'natural',
            label: 'natural()',
            input: 'natural()',
            legacy: 'natural',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 1874566024527872;
            }
        },
        {
            name: 'normal',
            label: 'normal({ mean: 100, dev: 15 })',
            input: 'normal({ mean: 100, dev: 15 })',
            legacy: 'normal',
            seed: 123456789,
            run: function (fn) {
                return fn({ mean: 100, dev: 15 });
            },
            expected: function () {
                return 86.31723625758494;
            }
        }
    ];
}

module.exports = cases;
