'use strict';

/**
 * Seeded chance cases, group 2.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'paragraph',
            label: 'paragraph()',
            input: 'paragraph()',
            legacy: 'paragraph',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'Ces buw owverab oc zisan licgociv upedohhe uwhah wuvtov zucdasnuz lez za bojukuf risfogsad ulu fi wor. Ultepi uhiwezip sugale zosokkub sa pafonuz lenvorhet cudo ge wunaj wu wuvru suf gu. Fo obuhojo devtaw pucil hehlome nufuub pub ihesega ow dobeh bi le cedkocina zojzes odog jaz lav rinmiati. Fehak bedvuhe cormu cipozdi tiw pupehas kam vasihgi ir rone mioro nallej piftis ciuwbi dukzew ul hir lipoj.';
            }
        },
        {
            name: 'phone',
            label: 'phone()',
            input: 'phone()',
            legacy: 'phone',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '(363) 903-7900';
            }
        },
        {
            name: 'postal',
            label: 'postal()',
            input: 'postal()',
            legacy: 'postal',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'S7H 8B3';
            }
        },
        {
            name: 'postcode',
            label: 'postcode()',
            input: 'postcode()',
            legacy: 'postcode',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'DG7X 0JT';
            }
        },
        {
            name: 'prefix',
            label: 'prefix()',
            input: 'prefix()',
            legacy: 'prefix',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'Dr.';
            }
        },
        {
            name: 'prime',
            label: 'prime()',
            input: 'prime()',
            legacy: 'prime',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 1619;
            }
        },
        {
            name: 'profession',
            label: 'profession()',
            input: 'profession()',
            legacy: 'profession',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'Copyright Attorney';
            }
        },
        {
            name: 'province',
            label: 'province()',
            input: 'province()',
            legacy: 'province',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'MB';
            }
        },
        {
            name: 'radio',
            label: 'radio()',
            input: 'radio()',
            legacy: 'radio',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'KSHX';
            }
        },
        {
            name: 'rpg',
            label: "rpg('5d6')",
            input: "rpg('5d6')",
            legacy: 'rpg',
            seed: 123456789,
            run: function (fn) {
                return fn('5d6');
            },
            expected: function () {
                return [1, 6, 2, 5, 2];
            }
        },
        {
            name: 'second',
            label: 'second()',
            input: 'second()',
            legacy: 'second',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 12;
            }
        },
        {
            name: 'sentence',
            label: 'sentence()',
            input: 'sentence()',
            legacy: 'sentence',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'Iczabuw owverab oc zisan licgociv upedohhe uwhah wuvtov zucdasnuz lez za bojukuf risfogsad.';
            }
        },
        {
            name: 'ssn',
            label: 'ssn()',
            input: 'ssn()',
            legacy: 'ssn',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '849-48-9100';
            }
        },
        {
            name: 'state',
            label: 'state()',
            input: 'state()',
            legacy: 'state',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'GA';
            }
        },
        {
            name: 'street',
            label: 'street({ length: 8 })',
            input: 'street({ length: 8 })',
            legacy: 'street',
            seed: 123456789,
            run: function (fn) {
                return fn({ length: 8 });
            },
            expected: function () {
                return 'Weces Boulevard';
            }
        },
        {
            name: 'streetSuffix',
            label: 'streetSuffix()',
            input: 'streetSuffix()',
            legacy: 'streetSuffix',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return { name: 'Glen', abbreviation: 'Gln' };
            }
        },
        {
            name: 'string',
            label: 'string()',
            input: 'string()',
            legacy: 'string',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '0w%eB4c7';
            }
        },
        {
            name: 'suffix',
            label: 'suffix()',
            input: 'suffix()',
            legacy: 'suffix',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'Esq.';
            }
        },
        {
            name: 'syllable',
            label: 'syllable()',
            input: 'syllable()',
            legacy: 'syllable',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'we';
            }
        },
        {
            name: 'timestamp',
            label: 'timestamp()',
            input: 'timestamp()',
            legacy: 'timestamp',
            seed: 123456789,
            run: function (fn) {
                var value = fn();
                var latest = Math.floor(Date.now() / 1000);
                return typeof value === 'number' && value >= 1 && value <= latest;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'timezone',
            label: 'timezone()',
            input: 'timezone()',
            legacy: 'timezone',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return {
                    name: 'Pacific SA Standard Time', abbr: 'PSST', offset: -4, isdst: false, text: '(UTC-04:00) Santiago', utc: ['America/Santiago', 'Antarctica/Palmer']
                };
            }
        },
        {
            name: 'tld',
            label: 'tld()',
            input: 'tld()',
            legacy: 'tld',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'cl';
            }
        },
        {
            name: 'tv',
            label: 'tv()',
            input: 'tv()',
            legacy: 'tv',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'KSHX';
            }
        },
        {
            name: 'twitter',
            label: 'twitter()',
            input: 'twitter()',
            legacy: 'twitter',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return '@kuc';
            }
        },
        {
            name: 'unique',
            label: 'unique(letter, 3, { casing: "lower" })',
            input: 'unique(letter, 3, { casing: "lower" })',
            legacy: 'unique',
            seed: 123456789,
            run: function (fn) {
                return fn(require('chance/letter'), 3, { casing: 'lower' });
            },
            expected: function () {
                return ['f', 's', 'h'];
            }
        },
        {
            name: 'url',
            label: 'url()',
            input: 'url()',
            legacy: 'url',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'http://kuc.gn/aboweofo';
            }
        },
        {
            name: 'weekday',
            label: 'weekday()',
            input: 'weekday()',
            legacy: 'weekday',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'Tuesday';
            }
        },
        {
            name: 'word',
            label: 'word()',
            input: 'word()',
            legacy: 'word',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'kuc';
            }
        },
        {
            name: 'wp7ANID',
            label: 'wp7ANID()',
            input: 'wp7ANID()',
            legacy: 'wp7ANID',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'A=6E9BF7A7099F59C58BAA9B417194B407&E=61c&W=1';
            }
        },
        {
            name: 'wp8ANID2',
            label: 'wp8ANID2()',
            input: 'wp8ANID2()',
            legacy: 'wp8ANID2',
            seed: 123456789,
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return 'YjRlMTVjMGMwZmVlNWZlMmEzYjgxMDAwZTE5NmM2ZTk=';
            }
        }
    ];
}

module.exports = cases;
