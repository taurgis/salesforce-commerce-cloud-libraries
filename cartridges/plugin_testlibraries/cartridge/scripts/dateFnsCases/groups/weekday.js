'use strict';

/**
 * Next and previous weekday cases from date-fns 2.30.0.
 * Each expected value is the assertion from that function's upstream test.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'nextDay',
            label: 'returns the following Monday given various dates before the same',
            source: 'src/nextDay/test.ts',
            input: 'fn(new Date(2020, 2  , 20), 1)',
            run: function (fn) {
                return fn(new Date(2020, 2, 20), 1);
            },
            expected: function () {
                return new Date(2020, 2, 23);
            }
        },
        {
            name: 'nextDay',
            label: 'returns the following Monday given various dates before the same',
            source: 'src/nextDay/test.ts',
            input: 'fn(new Date(2020, 4  , 2), 1)',
            run: function (fn) {
                return fn(new Date(2020, 4, 2), 1);
            },
            expected: function () {
                return new Date(2020, 4, 4);
            }
        },
        {
            name: 'nextDay',
            label: 'returns next Sunday given the day is Sunday',
            source: 'src/nextDay/test.ts',
            input: 'fn(new Date(2020, 2  , 22), 0)',
            run: function (fn) {
                return fn(new Date(2020, 2, 22), 0);
            },
            expected: function () {
                return new Date(2020, 2, 29);
            }
        },
        {
            name: 'nextFriday',
            label: 'returns the following Friday given various dates before the same',
            source: 'src/nextFriday/test.ts',
            input: 'fn(new Date(2020, 4  , 23))',
            run: function (fn) {
                return fn(new Date(2020, 4, 23));
            },
            expected: function () {
                return new Date(2020, 4, 29);
            }
        },
        {
            name: 'nextFriday',
            label: 'returns the following Friday given various dates before the same',
            source: 'src/nextFriday/test.ts',
            input: 'fn(new Date(2020, 4  , 20))',
            run: function (fn) {
                return fn(new Date(2020, 4, 20));
            },
            expected: function () {
                return new Date(2020, 4, 22);
            }
        },
        {
            name: 'nextFriday',
            label: 'returns the following Friday given various dates before the same',
            source: 'src/nextFriday/test.ts',
            input: 'fn(new Date(2020, 4  , 17))',
            run: function (fn) {
                return fn(new Date(2020, 4, 17));
            },
            expected: function () {
                return new Date(2020, 4, 22);
            }
        },
        {
            name: 'nextMonday',
            label: 'returns the following Monday given various dates before the same',
            source: 'src/nextMonday/test.ts',
            input: 'fn(new Date(2020, 2  , 23))',
            run: function (fn) {
                return fn(new Date(2020, 2, 23));
            },
            expected: function () {
                return new Date(2020, 2, 30);
            }
        },
        {
            name: 'nextMonday',
            label: 'returns the following Monday given various dates before the same',
            source: 'src/nextMonday/test.ts',
            input: 'fn(new Date(2020, 2  , 20))',
            run: function (fn) {
                return fn(new Date(2020, 2, 20));
            },
            expected: function () {
                return new Date(2020, 2, 23);
            }
        },
        {
            name: 'nextMonday',
            label: 'returns the following Monday given various dates before the same',
            source: 'src/nextMonday/test.ts',
            input: 'fn(new Date(2020, 2  , 17))',
            run: function (fn) {
                return fn(new Date(2020, 2, 17));
            },
            expected: function () {
                return new Date(2020, 2, 23);
            }
        },
        {
            name: 'nextSaturday',
            label: 'returns the following Saturday given various dates before the same',
            source: 'src/nextSaturday/test.ts',
            input: 'fn(new Date(2020, 4  , 23))',
            run: function (fn) {
                return fn(new Date(2020, 4, 23));
            },
            expected: function () {
                return new Date(2020, 4, 30);
            }
        },
        {
            name: 'nextSaturday',
            label: 'returns the following Saturday given various dates before the same',
            source: 'src/nextSaturday/test.ts',
            input: 'fn(new Date(2020, 4  , 20))',
            run: function (fn) {
                return fn(new Date(2020, 4, 20));
            },
            expected: function () {
                return new Date(2020, 4, 23);
            }
        },
        {
            name: 'nextSaturday',
            label: 'returns the following Saturday given various dates before the same',
            source: 'src/nextSaturday/test.ts',
            input: 'fn(new Date(2020, 4  , 17))',
            run: function (fn) {
                return fn(new Date(2020, 4, 17));
            },
            expected: function () {
                return new Date(2020, 4, 23);
            }
        },
        {
            name: 'nextSunday',
            label: 'returns the following Sunday given various dates before the same',
            source: 'src/nextSunday/test.ts',
            input: 'fn(new Date(2020, 4  , 23))',
            run: function (fn) {
                return fn(new Date(2020, 4, 23));
            },
            expected: function () {
                return new Date(2020, 4, 24);
            }
        },
        {
            name: 'nextSunday',
            label: 'returns the following Sunday given various dates before the same',
            source: 'src/nextSunday/test.ts',
            input: 'fn(new Date(2020, 4  , 20))',
            run: function (fn) {
                return fn(new Date(2020, 4, 20));
            },
            expected: function () {
                return new Date(2020, 4, 24);
            }
        },
        {
            name: 'nextSunday',
            label: 'returns the following Sunday given various dates before the same',
            source: 'src/nextSunday/test.ts',
            input: 'fn(new Date(2020, 4  , 17))',
            run: function (fn) {
                return fn(new Date(2020, 4, 17));
            },
            expected: function () {
                return new Date(2020, 4, 24);
            }
        },
        {
            name: 'nextThursday',
            label: 'returns the following Thursday given various dates before the same',
            source: 'src/nextThursday/test.ts',
            input: 'fn(new Date(2020, 4  , 23))',
            run: function (fn) {
                return fn(new Date(2020, 4, 23));
            },
            expected: function () {
                return new Date(2020, 4, 28);
            }
        },
        {
            name: 'nextThursday',
            label: 'returns the following Thursday given various dates before the same',
            source: 'src/nextThursday/test.ts',
            input: 'fn(new Date(2020, 4  , 20))',
            run: function (fn) {
                return fn(new Date(2020, 4, 20));
            },
            expected: function () {
                return new Date(2020, 4, 21);
            }
        },
        {
            name: 'nextThursday',
            label: 'returns the following Thursday given various dates before the same',
            source: 'src/nextThursday/test.ts',
            input: 'fn(new Date(2020, 4  , 17))',
            run: function (fn) {
                return fn(new Date(2020, 4, 17));
            },
            expected: function () {
                return new Date(2020, 4, 21);
            }
        },
        {
            name: 'nextTuesday',
            label: 'returns the following Tuesday given various dates before the same',
            source: 'src/nextTuesday/test.ts',
            input: 'fn(new Date(2020, 2  , 23))',
            run: function (fn) {
                return fn(new Date(2020, 2, 23));
            },
            expected: function () {
                return new Date(2020, 2, 24);
            }
        },
        {
            name: 'nextTuesday',
            label: 'returns the following Tuesday given various dates before the same',
            source: 'src/nextTuesday/test.ts',
            input: 'fn(new Date(2020, 2  , 20))',
            run: function (fn) {
                return fn(new Date(2020, 2, 20));
            },
            expected: function () {
                return new Date(2020, 2, 24);
            }
        },
        {
            name: 'nextTuesday',
            label: 'returns the following Tuesday given various dates before the same',
            source: 'src/nextTuesday/test.ts',
            input: 'fn(new Date(2020, 2  , 17))',
            run: function (fn) {
                return fn(new Date(2020, 2, 17));
            },
            expected: function () {
                return new Date(2020, 2, 24);
            }
        },
        {
            name: 'nextWednesday',
            label: 'returns the following Wednesday given various dates before the same',
            source: 'src/nextWednesday/test.ts',
            input: 'fn(new Date(2020, 4  , 23))',
            run: function (fn) {
                return fn(new Date(2020, 4, 23));
            },
            expected: function () {
                return new Date(2020, 4, 27);
            }
        },
        {
            name: 'nextWednesday',
            label: 'returns the following Wednesday given various dates before the same',
            source: 'src/nextWednesday/test.ts',
            input: 'fn(new Date(2020, 4  , 20))',
            run: function (fn) {
                return fn(new Date(2020, 4, 20));
            },
            expected: function () {
                return new Date(2020, 4, 27);
            }
        },
        {
            name: 'nextWednesday',
            label: 'returns the following Wednesday given various dates before the same',
            source: 'src/nextWednesday/test.ts',
            input: 'fn(new Date(2020, 4  , 17))',
            run: function (fn) {
                return fn(new Date(2020, 4, 17));
            },
            expected: function () {
                return new Date(2020, 4, 20);
            }
        },
        {
            name: 'previousDay',
            label: 'returns the previous Monday given various dates after the same',
            source: 'src/previousDay/test.ts',
            input: 'fn(new Date(2021, 5  , 18), 1)',
            run: function (fn) {
                return fn(new Date(2021, 5, 18), 1);
            },
            expected: function () {
                return new Date(2021, 5, 14);
            }
        },
        {
            name: 'previousDay',
            label: 'returns the previous Tuesday given the Saturday after it',
            source: 'src/previousDay/test.ts',
            input: 'fn(new Date(2021, 5  , 26), 2)',
            run: function (fn) {
                return fn(new Date(2021, 5, 26), 2);
            },
            expected: function () {
                return new Date(2021, 5, 22);
            }
        },
        {
            name: 'previousDay',
            label: 'returns the previous Sunday given the day is Sunday',
            source: 'src/previousDay/test.ts',
            input: 'fn(new Date(2021, 5  , 27), 0)',
            run: function (fn) {
                return fn(new Date(2021, 5, 27), 0);
            },
            expected: function () {
                return new Date(2021, 5, 20);
            }
        },
        {
            name: 'previousFriday',
            label: 'returns the previous Friday given various dates after the same',
            source: 'src/previousFriday/test.ts',
            input: 'fn(new Date(2021, 5  , 5))',
            run: function (fn) {
                return fn(new Date(2021, 5, 5));
            },
            expected: function () {
                return new Date(2021, 5, 4);
            }
        },
        {
            name: 'previousFriday',
            label: 'returns the previous Friday given various dates after the same',
            source: 'src/previousFriday/test.ts',
            input: 'fn(new Date(2021, 5  , 14))',
            run: function (fn) {
                return fn(new Date(2021, 5, 14));
            },
            expected: function () {
                return new Date(2021, 5, 11);
            }
        },
        {
            name: 'previousFriday',
            label: 'returns the previous Friday given various dates after the same',
            source: 'src/previousFriday/test.ts',
            input: 'fn(new Date(2021, 5  , 24))',
            run: function (fn) {
                return fn(new Date(2021, 5, 24));
            },
            expected: function () {
                return new Date(2021, 5, 18);
            }
        },
        {
            name: 'previousMonday',
            label: 'returns the previous Monday given various dates after the same',
            source: 'src/previousMonday/test.ts',
            input: 'fn(new Date(2021, 5  , 5))',
            run: function (fn) {
                return fn(new Date(2021, 5, 5));
            },
            expected: function () {
                return new Date(2021, 4, 31);
            }
        },
        {
            name: 'previousMonday',
            label: 'returns the previous Monday given various dates after the same',
            source: 'src/previousMonday/test.ts',
            input: 'fn(new Date(2021, 5  , 14))',
            run: function (fn) {
                return fn(new Date(2021, 5, 14));
            },
            expected: function () {
                return new Date(2021, 5, 7);
            }
        },
        {
            name: 'previousMonday',
            label: 'returns the previous Monday given various dates after the same',
            source: 'src/previousMonday/test.ts',
            input: 'fn(new Date(2021, 5  , 16))',
            run: function (fn) {
                return fn(new Date(2021, 5, 16));
            },
            expected: function () {
                return new Date(2021, 5, 14);
            }
        },
        {
            name: 'previousSaturday',
            label: 'returns the previous Saturday given various dates after the same',
            source: 'src/previousSaturday/test.ts',
            input: 'fn(new Date(2021, 5  , 7))',
            run: function (fn) {
                return fn(new Date(2021, 5, 7));
            },
            expected: function () {
                return new Date(2021, 5, 5);
            }
        },
        {
            name: 'previousSaturday',
            label: 'returns the previous Saturday given various dates after the same',
            source: 'src/previousSaturday/test.ts',
            input: 'fn(new Date(2021, 5  , 16))',
            run: function (fn) {
                return fn(new Date(2021, 5, 16));
            },
            expected: function () {
                return new Date(2021, 5, 12);
            }
        },
        {
            name: 'previousSaturday',
            label: 'returns the previous Saturday given various dates after the same',
            source: 'src/previousSaturday/test.ts',
            input: 'fn(new Date(2021, 5  , 24))',
            run: function (fn) {
                return fn(new Date(2021, 5, 24));
            },
            expected: function () {
                return new Date(2021, 5, 19);
            }
        },
        {
            name: 'previousSunday',
            label: 'returns the previous Sunday given various dates after the same',
            source: 'src/previousSunday/test.ts',
            input: 'fn(new Date(2021, 5  , 7))',
            run: function (fn) {
                return fn(new Date(2021, 5, 7));
            },
            expected: function () {
                return new Date(2021, 5, 6);
            }
        },
        {
            name: 'previousSunday',
            label: 'returns the previous Sunday given various dates after the same',
            source: 'src/previousSunday/test.ts',
            input: 'fn(new Date(2021, 5  , 16))',
            run: function (fn) {
                return fn(new Date(2021, 5, 16));
            },
            expected: function () {
                return new Date(2021, 5, 13);
            }
        },
        {
            name: 'previousSunday',
            label: 'returns the previous Sunday given various dates after the same',
            source: 'src/previousSunday/test.ts',
            input: 'fn(new Date(2021, 5  , 24))',
            run: function (fn) {
                return fn(new Date(2021, 5, 24));
            },
            expected: function () {
                return new Date(2021, 5, 20);
            }
        },
        {
            name: 'previousThursday',
            label: 'returns the previous Thursday given various dates after the same',
            source: 'src/previousThursday/test.ts',
            input: 'fn(new Date(2021, 5  , 5))',
            run: function (fn) {
                return fn(new Date(2021, 5, 5));
            },
            expected: function () {
                return new Date(2021, 5, 3);
            }
        },
        {
            name: 'previousThursday',
            label: 'returns the previous Thursday given various dates after the same',
            source: 'src/previousThursday/test.ts',
            input: 'fn(new Date(2021, 5  , 14))',
            run: function (fn) {
                return fn(new Date(2021, 5, 14));
            },
            expected: function () {
                return new Date(2021, 5, 10);
            }
        },
        {
            name: 'previousThursday',
            label: 'returns the previous Thursday given various dates after the same',
            source: 'src/previousThursday/test.ts',
            input: 'fn(new Date(2021, 5  , 24))',
            run: function (fn) {
                return fn(new Date(2021, 5, 24));
            },
            expected: function () {
                return new Date(2021, 5, 17);
            }
        },
        {
            name: 'previousTuesday',
            label: 'returns the previous Tuesday given various dates after the same',
            source: 'src/previousTuesday/test.ts',
            input: 'fn(new Date(2021, 5  , 5))',
            run: function (fn) {
                return fn(new Date(2021, 5, 5));
            },
            expected: function () {
                return new Date(2021, 5, 1);
            }
        },
        {
            name: 'previousTuesday',
            label: 'returns the previous Tuesday given various dates after the same',
            source: 'src/previousTuesday/test.ts',
            input: 'fn(new Date(2021, 5  , 15))',
            run: function (fn) {
                return fn(new Date(2021, 5, 15));
            },
            expected: function () {
                return new Date(2021, 5, 8);
            }
        },
        {
            name: 'previousTuesday',
            label: 'returns the previous Tuesday given various dates after the same',
            source: 'src/previousTuesday/test.ts',
            input: 'fn(new Date(2021, 5  , 18))',
            run: function (fn) {
                return fn(new Date(2021, 5, 18));
            },
            expected: function () {
                return new Date(2021, 5, 15);
            }
        },
        {
            name: 'previousWednesday',
            label: 'returns the previous Wednesday given various dates after the same',
            source: 'src/previousWednesday/test.ts',
            input: 'fn(new Date(2021, 5  , 5))',
            run: function (fn) {
                return fn(new Date(2021, 5, 5));
            },
            expected: function () {
                return new Date(2021, 5, 2);
            }
        },
        {
            name: 'previousWednesday',
            label: 'returns the previous Wednesday given various dates after the same',
            source: 'src/previousWednesday/test.ts',
            input: 'fn(new Date(2021, 5  , 17))',
            run: function (fn) {
                return fn(new Date(2021, 5, 17));
            },
            expected: function () {
                return new Date(2021, 5, 16);
            }
        },
        {
            name: 'previousWednesday',
            label: 'returns the previous Wednesday given various dates after the same',
            source: 'src/previousWednesday/test.ts',
            input: 'fn(new Date(2021, 5  , 25))',
            run: function (fn) {
                return fn(new Date(2021, 5, 25));
            },
            expected: function () {
                return new Date(2021, 5, 23);
            }
        }
    ];
}

module.exports = cases;
