'use strict';

/**
 * Remaining date-fns 2.30.0 cases.
 * Each expected value is the assertion from that function's upstream test.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'areIntervalsOverlapping',
            label: 'returns false for a valid non overlapping interval before another interval',
            source: 'src/areIntervalsOverlapping/test.ts',
            input: '(fn(\n        { start: (new Date(2016, 10, 10, 13, 0, 0)), end: (new Date(2016, 11, 3, 15, 0, 0)) },\n        { start: (new Date(2016, 9, 25)), end: (new Date(2016, 10, 9)) }\n      ))',
            legacy: 'areIntervalsOverlapping',
            run: function (fn) {
                return (fn(
                    { start: (new Date(2016, 10, 10, 13, 0, 0)), end: (new Date(2016, 11, 3, 15, 0, 0)) },
                    { start: (new Date(2016, 9, 25)), end: (new Date(2016, 10, 9)) }
                ));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'areIntervalsOverlapping',
            label: "returns false for an interval with the same endDateTime  initial time interval's startDateTime",
            source: 'src/areIntervalsOverlapping/test.ts',
            input: '(fn(\n        { start: (new Date(2016, 10, 10, 13, 0, 0)), end: (new Date(2016, 11, 3, 15, 0, 0)) },\n        { start: (new Date(2016, 10, 3, 15, 0, 0)), end: (new Date(2016, 10, 10, 13, 0, 0)) }\n      ))',
            run: function (fn) {
                return (fn(
                    { start: (new Date(2016, 10, 10, 13, 0, 0)), end: (new Date(2016, 11, 3, 15, 0, 0)) },
                    { start: (new Date(2016, 10, 3, 15, 0, 0)), end: (new Date(2016, 10, 10, 13, 0, 0)) }
                ));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'areIntervalsOverlapping',
            label: 'accepts timestamp',
            source: 'src/areIntervalsOverlapping/test.ts',
            input: '(fn(\n      { start: (new Date(2016, 10, 10, 13, 0, 0).getTime()), end: (new Date(2016, 11, 3, 15, 0, 0).getTime()) },\n      { start: (new Date(2016, 10, 5).getTime()), end: (new Date(2016, 10, 14).getTime()) }\n    ))',
            run: function (fn) {
                return (fn(
                    { start: (new Date(2016, 10, 10, 13, 0, 0).getTime()), end: (new Date(2016, 11, 3, 15, 0, 0).getTime()) },
                    { start: (new Date(2016, 10, 5).getTime()), end: (new Date(2016, 10, 14).getTime()) }
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'areIntervalsOverlapping',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/areIntervalsOverlapping/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'clamp',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/clamp/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'closestIndexTo',
            label: 'returns the date index from the given array closest to the given date',
            source: 'src/closestIndexTo/test.ts',
            input: '(fn((new Date(2014, 6  , 2)), [\n      new Date(2015, 7  , 31),\n      new Date(2012, 6  , 2)\n    ]))',
            run: function (fn) {
                return (fn((new Date(2014, 6, 2)), [
                    new Date(2015, 7, 31),
                    new Date(2012, 6, 2)
                ]));
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'closestIndexTo',
            label: 'returns undefined if the given array is empty',
            source: 'src/closestIndexTo/test.ts',
            input: '(fn((new Date(2014, 6  , 2).getTime()), []))',
            run: function (fn) {
                return (fn((new Date(2014, 6, 2).getTime()), []));
            },
            expected: function () {
                return undefined;
            }
        },
        {
            name: 'closestIndexTo',
            label: 'returns undefined if null is passed  argument',
            source: 'src/closestIndexTo/test.ts',
            input: '(fn(\n      (new Date(2014, 6  , 2).getTime()),\n      \n      null\n    ))',
            run: function (fn) {
                return (fn(
                    (new Date(2014, 6, 2).getTime()),

                    null
                ));
            },
            expected: function () {
                return undefined;
            }
        },
        {
            name: 'closestIndexTo',
            label: 'works if the closest date from the given array is before the given date',
            source: 'src/closestIndexTo/test.ts',
            input: '(fn((new Date(2014, 6  , 2, 6, 30, 4, 500)), [\n      new Date(2014, 6  , 2, 6, 30, 5, 900),\n      new Date(2014, 6  , 2, 6, 30, 3, 900),\n      new Date(2014, 6  , 2, 6, 30, 10)\n    ]))',
            run: function (fn) {
                return (fn((new Date(2014, 6, 2, 6, 30, 4, 500)), [
                    new Date(2014, 6, 2, 6, 30, 5, 900),
                    new Date(2014, 6, 2, 6, 30, 3, 900),
                    new Date(2014, 6, 2, 6, 30, 10)
                ]));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'closestIndexTo',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/closestIndexTo/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'closestTo',
            label: 'returns the date from the given array closest to the given date',
            source: 'src/closestTo/test.ts',
            input: '(fn((new Date(2014, 6  , 2)), [\n      new Date(2015, 7  , 31),\n      new Date(2012, 6  , 2)\n    ]))',
            legacy: 'closestTo',
            run: function (fn) {
                return (fn((new Date(2014, 6, 2)), [
                    new Date(2015, 7, 31),
                    new Date(2012, 6, 2)
                ]));
            },
            expected: function () {
                return new Date(2015, 7, 31);
            }
        },
        {
            name: 'closestTo',
            label: 'returns undefined if the given array is empty',
            source: 'src/closestTo/test.ts',
            input: '(fn((new Date(2014, 6  , 2).getTime()), []))',
            run: function (fn) {
                return (fn((new Date(2014, 6, 2).getTime()), []));
            },
            expected: function () {
                return undefined;
            }
        },
        {
            name: 'closestTo',
            label: 'returns undefined if the given array is null',
            source: 'src/closestTo/test.ts',
            input: '(fn(\n      (new Date(2014, 6  , 2).getTime()),\n      \n      null\n    ))',
            run: function (fn) {
                return (fn(
                    (new Date(2014, 6, 2).getTime()),

                    null
                ));
            },
            expected: function () {
                return undefined;
            }
        },
        {
            name: 'closestTo',
            label: 'works if the closest date from the given array is before the given date',
            source: 'src/closestTo/test.ts',
            input: '(fn((new Date(2014, 6  , 2, 6, 30, 4, 500)), [\n      new Date(2014, 6  , 2, 6, 30, 5, 900),\n      new Date(2014, 6  , 2, 6, 30, 3, 900),\n      new Date(2014, 6  , 2, 6, 30, 10)\n    ]))',
            run: function (fn) {
                return (fn((new Date(2014, 6, 2, 6, 30, 4, 500)), [
                    new Date(2014, 6, 2, 6, 30, 5, 900),
                    new Date(2014, 6, 2, 6, 30, 3, 900),
                    new Date(2014, 6, 2, 6, 30, 10)
                ]));
            },
            expected: function () {
                return new Date(2014, 6, 2, 6, 30, 3, 900);
            }
        },
        {
            name: 'closestTo',
            label: 'returns `Invalid Date` if the given date is `Invalid Date`',
            source: 'src/closestTo/test.ts',
            input: '(fn((new Date(NaN)), [\n      new Date(2015, 7  , 31),\n      new Date(2012, 6  , 2)\n    ]))',
            invalid: true,
            run: function (fn) {
                return (fn((new Date(NaN)), [
                    new Date(2015, 7, 31),
                    new Date(2012, 6, 2)
                ]));
            }
        },
        {
            name: 'closestTo',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/closestTo/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'compareAsc',
            label: 'returns 0 if the given dates are equal',
            source: 'src/compareAsc/test.ts',
            input: '(fn(\n      new Date(1989, 6  , 10),\n      new Date(1989, 6  , 10)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(1989, 6, 10),
                    new Date(1989, 6, 10)
                ));
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'compareAsc',
            label: 'accepts timestamps',
            source: 'src/compareAsc/test.ts',
            input: '(fn(\n      new Date(1987, 1  , 11).getTime(),\n      new Date(1989, 6  , 10).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(1987, 1, 11).getTime(),
                    new Date(1989, 6, 10).getTime()
                ));
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'compareAsc',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/compareAsc/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'compareAsc',
            label: 'returns -1 if the first date is before the second one',
            source: 'src/compareAsc/test.ts',
            input: '(fn(\n      new Date(1987, 1  , 11),\n      new Date(1989, 6  , 10)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(1987, 1, 11),
                    new Date(1989, 6, 10)
                ));
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'compareAsc',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/compareAsc/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'compareDesc',
            label: 'returns 0 if the given dates are equal',
            source: 'src/compareDesc/test.ts',
            input: '(fn(\n      new Date(1989, 6  , 10),\n      new Date(1989, 6  , 10)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(1989, 6, 10),
                    new Date(1989, 6, 10)
                ));
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'compareDesc',
            label: 'accepts timestamps',
            source: 'src/compareDesc/test.ts',
            input: '(fn(\n      new Date(1987, 1  , 11).getTime(),\n      new Date(1989, 6  , 10).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(1987, 1, 11).getTime(),
                    new Date(1989, 6, 10).getTime()
                ));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'compareDesc',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/compareDesc/test.ts',
            input: '(fn(new Date(1989, 6  , 10), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(1989, 6, 10), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'compareDesc',
            label: 'returns 1 if the first date is before the second one',
            source: 'src/compareDesc/test.ts',
            input: '(fn(\n      new Date(1987, 1  , 11),\n      new Date(1989, 6  , 10)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(1987, 1, 11),
                    new Date(1989, 6, 10)
                ));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'compareDesc',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/compareDesc/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'fromUnixTime',
            label: 'returns the date derived from the given UNIX timestamp',
            source: 'src/fromUnixTime/test.ts',
            input: '(fn(1330515499)).getTime()',
            run: function (fn) {
                return (fn(1330515499)).getTime();
            },
            expected: function () {
                return 1330515499000;
            }
        },
        {
            name: 'fromUnixTime',
            label: 'returns invalid if the given timestamp is invalid',
            source: 'src/fromUnixTime/test.ts',
            input: '(fn(NaN)).getTime()',
            run: function (fn) {
                return (fn(NaN)).getTime();
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'fromUnixTime',
            label: 'discards decimal values',
            source: 'src/fromUnixTime/test.ts',
            input: '(fn(1330515499.75)).getTime()',
            run: function (fn) {
                return (fn(1330515499.75)).getTime();
            },
            expected: function () {
                return 1330515499000;
            }
        },
        {
            name: 'intlFormatDistance',
            label: 'outputs `now`',
            source: 'src/intlFormatDistance/test.ts',
            input: '(fn(\n          new Date(1986, 3, 5, 10, 30, 0),\n          new Date(1986, 3, 5, 10, 30, 0)\n        ))',
            run: function (fn) {
                if (typeof Intl === 'undefined' || typeof Intl.RelativeTimeFormat !== 'function') {
                    try {
                        fn(new Date(1986, 3, 5, 10, 30, 0), new Date(1986, 3, 5, 10, 30, 0));
                        return 'NO_THROW';
                    } catch (error) {
                        return 'THREW';
                    }
                }
                return fn(new Date(1986, 3, 5, 10, 30, 0), new Date(1986, 3, 5, 10, 30, 0));
            },
            expected: function () {
                if (typeof Intl === 'undefined' || typeof Intl.RelativeTimeFormat !== 'function') return 'THREW';
                return 'now';
            }
        },
        {
            name: 'intlFormatDistance',
            label: 'works with future',
            source: 'src/intlFormatDistance/test.ts',
            input: '(fn(\n          new Date(1986, 5, 2),\n          new Date(1986, 1, 1)\n        ))',
            run: function (fn) {
                if (typeof Intl === 'undefined' || typeof Intl.RelativeTimeFormat !== 'function') {
                    try {
                        fn(new Date(1986, 5, 2), new Date(1986, 1, 1));
                        return 'NO_THROW';
                    } catch (error) {
                        return 'THREW';
                    }
                }
                return fn(new Date(1986, 5, 2), new Date(1986, 1, 1));
            },
            expected: function () {
                if (typeof Intl === 'undefined' || typeof Intl.RelativeTimeFormat !== 'function') return 'THREW';
                return 'next quarter';
            }
        },
        {
            name: 'intlFormatDistance',
            label: 'handles dates before 100 AD',
            source: 'src/intlFormatDistance/test.ts',
            input: "(fn(\n          new Date(1, 3, 4, 11, 30, 0),\n          new Date(1, 3, 4, 10, 30, 0),\n          { unit: 'minute' }\n        ))",
            run: function (fn) {
                if (typeof Intl === 'undefined' || typeof Intl.RelativeTimeFormat !== 'function') {
                    try {
                        fn(new Date(1, 3, 4, 11, 30, 0), new Date(1, 3, 4, 10, 30, 0), { unit: 'minute' });
                        return 'NO_THROW';
                    } catch (error) {
                        return 'THREW';
                    }
                }
                return fn(new Date(1, 3, 4, 11, 30, 0), new Date(1, 3, 4, 10, 30, 0), { unit: 'minute' });
            },
            expected: function () {
                if (typeof Intl === 'undefined' || typeof Intl.RelativeTimeFormat !== 'function') return 'THREW';
                return 'in 60 minutes';
            }
        },
        {
            name: 'intlFormatDistance',
            label: 'checks the first date',
            source: 'src/intlFormatDistance/test.ts',
            input: 'fn(new Date(NaN),\n            new Date(1986, 3, 4, 10, 30, 0))',
            run: function (fn) {
                try {
                    return fn(new Date(NaN), new Date(1986, 3, 4, 10, 30, 0));
                } catch (error) {
                    return error.name;
                }
            },
            expected: function () {
                if (typeof Intl === 'undefined' || typeof Intl.RelativeTimeFormat !== 'function') return 'ReferenceError';
                return 'RangeError';
            }
        },
        {
            name: 'max',
            label: 'returns the latest date',
            source: 'src/max/test.ts',
            input: '(fn([\n      new Date(1989, 6  , 10),\n      new Date(1987, 1  , 11)\n    ]))',
            legacy: 'max',
            run: function (fn) {
                return (fn([
                    new Date(1989, 6, 10),
                    new Date(1987, 1, 11)
                ]));
            },
            expected: function () {
                return new Date(1989, 6, 10);
            }
        },
        {
            name: 'max',
            label: 'accepts timestamps',
            source: 'src/max/test.ts',
            input: '(fn([\n      new Date(1989, 6  , 10).getTime(),\n      new Date(1987, 1  , 11).getTime()\n    ]))',
            run: function (fn) {
                return (fn([
                    new Date(1989, 6, 10).getTime(),
                    new Date(1987, 1, 11).getTime()
                ]));
            },
            expected: function () {
                return new Date(1989, 6, 10);
            }
        },
        {
            name: 'max',
            label: 'converts iterable objects into Array',
            source: 'src/max/test.ts',
            input: '(fn(\n      \n      new Set([\n        new Date(1989, 6  , 10),\n        new Date(1987, 1  , 11)\n      ])\n    ))',
            run: function (fn) {
                return (fn(

                    new Set([
                        new Date(1989, 6, 10),
                        new Date(1987, 1, 11)
                    ])
                ));
            },
            expected: function () {
                return new Date(1989, 6, 10);
            }
        },
        {
            name: 'min',
            label: 'returns the earliest date',
            source: 'src/min/test.ts',
            input: '(fn([\n      new Date(1989, 6  , 10),\n      new Date(1987, 1  , 11)\n    ]))',
            run: function (fn) {
                return (fn([
                    new Date(1989, 6, 10),
                    new Date(1987, 1, 11)
                ]));
            },
            expected: function () {
                return new Date(1987, 1, 11);
            }
        },
        {
            name: 'min',
            label: 'accepts timestamps',
            source: 'src/min/test.ts',
            input: '(fn([\n      new Date(1989, 6  , 10).getTime(),\n      new Date(1987, 1  , 11).getTime()\n    ]))',
            run: function (fn) {
                return (fn([
                    new Date(1989, 6, 10).getTime(),
                    new Date(1987, 1, 11).getTime()
                ]));
            },
            expected: function () {
                return new Date(1987, 1, 11);
            }
        },
        {
            name: 'min',
            label: 'converts iterable objects into Array',
            source: 'src/min/test.ts',
            input: '(fn(\n      \n      new Set([\n        new Date(1989, 6  , 10),\n        new Date(1987, 1  , 11)\n      ])\n    ))',
            run: function (fn) {
                return (fn(

                    new Set([
                        new Date(1989, 6, 10),
                        new Date(1987, 1, 11)
                    ])
                ));
            },
            expected: function () {
                return new Date(1987, 1, 11);
            }
        },
        {
            name: 'toDate',
            label: 'creates a date from the timestamp',
            source: 'src/toDate/test.ts',
            input: '(fn((new Date(2016, 0, 1, 23, 30, 45, 123).getTime())))',
            run: function (fn) {
                return (fn((new Date(2016, 0, 1, 23, 30, 45, 123).getTime())));
            },
            expected: function () {
                return new Date(2016, 0, 1, 23, 30, 45, 123);
            }
        },
        {
            name: 'toDate',
            label: 'returns Invalid Date if argument is null',
            source: 'src/toDate/test.ts',
            input: '(fn(\n        \n        null\n      )).getTime()',
            run: function (fn) {
                return (fn(

                    null
                )).getTime();
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'toDate',
            label: 'implicitly converts instance of Number into a number',
            source: 'src/toDate/test.ts',
            input: '(fn(\n        \n        (new Number(\n        new Date(2016, 0, 1, 23, 30, 45, 123).getTime()\n      ))\n      ))',
            run: function (fn) {
                return fn(Object(new Date(2016, 0, 1, 23, 30, 45, 123).getTime()));
            },
            expected: function () {
                return new Date(2016, 0, 1, 23, 30, 45, 123);
            }
        },
        {
            name: 'toDate',
            label: 'returns Invalid Date if argument is false',
            source: 'src/toDate/test.ts',
            input: '(fn(\n        \n        false\n      )).getTime()',
            run: function (fn) {
                return (fn(

                    false
                )).getTime();
            },
            expected: function () {
                return NaN;
            }
        }
    ];
}

module.exports = cases;
