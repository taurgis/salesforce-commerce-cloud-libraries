'use strict';

/**
 * Addition and subtraction cases from date-fns 2.30.0.
 * Each expected value is the assertion from that function's upstream test.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'add',
            label: 'adds the values from the given object',
            source: 'src/add/test.ts',
            input: '(fn(new Date(2014, 8  , 1, 10, 19, 50), {\n      years: 2,\n      months: 9,\n      weeks: 1,\n      days: 7,\n      hours: 5,\n      minutes: 9,\n      seconds: 30\n    }))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1, 10, 19, 50), {
                    years: 2,
                    months: 9,
                    weeks: 1,
                    days: 7,
                    hours: 5,
                    minutes: 9,
                    seconds: 30
                }));
            },
            expected: function () {
                return new Date(2017, 5, 15, 15, 29, 20);
            }
        },
        {
            name: 'add',
            label: 'accepts a timestamp',
            source: 'src/add/test.ts',
            input: '(fn(new Date(2014, 8  , 1, 10).getTime(), {\n      hours: 4\n    }))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1, 10).getTime(), {
                    hours: 4
                }));
            },
            expected: function () {
                return new Date(2014, 8, 1, 14);
            }
        },
        {
            name: 'add',
            label: 'works well if the desired month h days and the provided date is in the last day of a month',
            source: 'src/add/test.ts',
            input: '(fn((new Date(2014, 11  , 31)), { months: 9 }))',
            run: function (fn) {
                return (fn((new Date(2014, 11, 31)), { months: 9 }));
            },
            expected: function () {
                return new Date(2015, 8, 30);
            }
        },
        {
            name: 'add',
            label: 'returns same date object when passed empty duration values',
            source: 'src/add/test.ts',
            input: '(fn(new Date(2014, 8  , 1, 10).getTime(), {\n      years: undefined,\n      months: undefined,\n      weeks: undefined,\n      days: undefined,\n      hours: undefined,\n      minutes: undefined,\n      seconds: undefined\n    }))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1, 10).getTime(), {
                    years: undefined,
                    months: undefined,
                    weeks: undefined,
                    days: undefined,
                    hours: undefined,
                    minutes: undefined,
                    seconds: undefined
                }));
            },
            expected: function () {
                return new Date(2014, 8, 1, 10);
            }
        },
        {
            name: 'add',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/add/test.ts',
            input: '(fn(new Date(NaN), { hours: 5 }))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), { hours: 5 }));
            }
        },
        {
            name: 'add',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/add/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'addBusinessDays',
            label: 'adds the given number of business days',
            source: 'src/addBusinessDays/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 10))',
            legacy: 'addBusinessDays',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 10));
            },
            expected: function () {
                return new Date(2014, 8, 15);
            }
        },
        {
            name: 'addBusinessDays',
            label: 'accepts a timestamp',
            source: 'src/addBusinessDays/test.ts',
            input: '(fn(new Date(2014, 8  , 1).getTime(), 10))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1).getTime(), 10));
            },
            expected: function () {
                return new Date(2014, 8, 15);
            }
        },
        {
            name: 'addBusinessDays',
            label: 'starting from a weekend day should land on a weekday when reducing a divisible by 5',
            source: 'src/addBusinessDays/test.ts',
            input: '(fn(new Date(2019, 7, 17), 5))',
            run: function (fn) {
                return (fn(new Date(2019, 7, 17), 5));
            },
            expected: function () {
                return new Date(2019, 7, 23);
            }
        },
        {
            name: 'addBusinessDays',
            label: 'handles negative amount',
            source: 'src/addBusinessDays/test.ts',
            input: '(fn(new Date(2014, 8  , 15), -10))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 15), -10));
            },
            expected: function () {
                return new Date(2014, 8, 1);
            }
        },
        {
            name: 'addBusinessDays',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/addBusinessDays/test.ts',
            input: '(fn(new Date(NaN), 10))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 10));
            }
        },
        {
            name: 'addBusinessDays',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/addBusinessDays/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'addDays',
            label: 'adds the given number of days',
            source: 'src/addDays/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 10))',
            legacy: 'addDays',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 10));
            },
            expected: function () {
                return new Date(2014, 8, 11);
            }
        },
        {
            name: 'addDays',
            label: 'converts a fractional number to an integer',
            source: 'src/addDays/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 10.5))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 10.5));
            },
            expected: function () {
                return new Date(2014, 8, 11);
            }
        },
        {
            name: 'addDays',
            label: 'implicitly converts number arguments',
            source: 'src/addDays/test.ts',
            input: "(fn(\n      new Date(2014, 8  , 1),\n      \n      '10'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1),

                    '10'
                ));
            },
            expected: function () {
                return new Date(2014, 8, 11);
            }
        },
        {
            name: 'addDays',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/addDays/test.ts',
            input: '(fn(new Date(NaN), 10))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 10));
            }
        },
        {
            name: 'addDays',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/addDays/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'addHours',
            label: 'adds the given numbers of hours',
            source: 'src/addHours/test.ts',
            input: '(fn(new Date(2014, 6  , 10, 23, 0), 2))',
            legacy: 'addHours',
            run: function (fn) {
                return (fn(new Date(2014, 6, 10, 23, 0), 2));
            },
            expected: function () {
                return new Date(2014, 6, 11, 1, 0);
            }
        },
        {
            name: 'addHours',
            label: 'converts a fractional number to an integer',
            source: 'src/addHours/test.ts',
            input: '(fn(new Date(2014, 6  , 10, 23, 0), 2.5))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 10, 23, 0), 2.5));
            },
            expected: function () {
                return new Date(2014, 6, 11, 1, 0);
            }
        },
        {
            name: 'addHours',
            label: 'implicitly converts number arguments',
            source: 'src/addHours/test.ts',
            input: "(fn(\n      new Date(2014, 6  , 10, 23, 0),\n      \n      '2'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 10, 23, 0),

                    '2'
                ));
            },
            expected: function () {
                return new Date(2014, 6, 11, 1, 0);
            }
        },
        {
            name: 'addHours',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/addHours/test.ts',
            input: '(fn(new Date(NaN), 2))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 2));
            }
        },
        {
            name: 'addHours',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/addHours/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'addISOWeekYears',
            label: 'adds the given number of ISO week-numbering years',
            source: 'src/addISOWeekYears/test.ts',
            input: '(fn(new Date(2010, 6  , 2), 5))',
            legacy: 'addISOWeekYears',
            run: function (fn) {
                return (fn(new Date(2010, 6, 2), 5));
            },
            expected: function () {
                return new Date(2015, 5, 26);
            }
        },
        {
            name: 'addISOWeekYears',
            label: 'converts a fractional number to an integer',
            source: 'src/addISOWeekYears/test.ts',
            input: '(fn(new Date(2010, 6  , 2), 5.6))',
            run: function (fn) {
                return (fn(new Date(2010, 6, 2), 5.6));
            },
            expected: function () {
                return new Date(2015, 5, 26);
            }
        },
        {
            name: 'addISOWeekYears',
            label: 'implicitly converts number arguments',
            source: 'src/addISOWeekYears/test.ts',
            input: "(fn(\n      new Date(2010, 6  , 2),\n      \n      '5'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2010, 6, 2),

                    '5'
                ));
            },
            expected: function () {
                return new Date(2015, 5, 26);
            }
        },
        {
            name: 'addISOWeekYears',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/addISOWeekYears/test.ts',
            input: '(fn(new Date(NaN), 5))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 5));
            }
        },
        {
            name: 'addISOWeekYears',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/addISOWeekYears/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'addMilliseconds',
            label: 'adds the given number of milliseconds',
            source: 'src/addMilliseconds/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 10, 12, 45, 30, 0),\n      750\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 10, 12, 45, 30, 0),
                    750
                ));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 45, 30, 750);
            }
        },
        {
            name: 'addMilliseconds',
            label: 'converts a fractional number to an integer',
            source: 'src/addMilliseconds/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 10, 12, 45, 30, 0),\n      750.75\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 10, 12, 45, 30, 0),
                    750.75
                ));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 45, 30, 750);
            }
        },
        {
            name: 'addMilliseconds',
            label: 'implicitly converts number arguments',
            source: 'src/addMilliseconds/test.ts',
            input: "(fn(\n      new Date(2014, 6  , 10, 12, 45, 30, 5),\n      \n      '750'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 10, 12, 45, 30, 5),

                    '750'
                ));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 45, 30, 755);
            }
        },
        {
            name: 'addMilliseconds',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/addMilliseconds/test.ts',
            input: '(fn(new Date(NaN), 750))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 750));
            }
        },
        {
            name: 'addMilliseconds',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/addMilliseconds/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'addMinutes',
            label: 'adds the given number of minutes',
            source: 'src/addMinutes/test.ts',
            input: '(fn(new Date(2014, 6  , 10, 12, 0), 30))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 10, 12, 0), 30));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 30);
            }
        },
        {
            name: 'addMinutes',
            label: 'converts a fractional number to an integer',
            source: 'src/addMinutes/test.ts',
            input: '(fn(new Date(2014, 6  , 10, 12, 0), 30.99))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 10, 12, 0), 30.99));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 30);
            }
        },
        {
            name: 'addMinutes',
            label: 'implicitly converts number arguments',
            source: 'src/addMinutes/test.ts',
            input: "(fn(\n      new Date(2014, 6  , 10, 12, 5),\n      \n      '30'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 10, 12, 5),

                    '30'
                ));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 35);
            }
        },
        {
            name: 'addMinutes',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/addMinutes/test.ts',
            input: '(fn(new Date(NaN), 30))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 30));
            }
        },
        {
            name: 'addMinutes',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/addMinutes/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'addMonths',
            label: 'adds the given number of months',
            source: 'src/addMonths/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 5))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 5));
            },
            expected: function () {
                return new Date(2015, 1, 1);
            }
        },
        {
            name: 'addMonths',
            label: 'converts a fractional number to an integer',
            source: 'src/addMonths/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 5.75))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 5.75));
            },
            expected: function () {
                return new Date(2015, 1, 1);
            }
        },
        {
            name: 'addMonths',
            label: 'works well if the desired month h days and the provided date is in the last day of a month',
            source: 'src/addMonths/test.ts',
            input: '(fn((new Date(2014, 11  , 31)), 2))',
            run: function (fn) {
                return (fn((new Date(2014, 11, 31)), 2));
            },
            expected: function () {
                return new Date(2015, 1, 28);
            }
        },
        {
            name: 'addMonths',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/addMonths/test.ts',
            input: '(fn(new Date(NaN), 5))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 5));
            }
        },
        {
            name: 'addMonths',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/addMonths/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'addQuarters',
            label: 'adds the given number of quarters',
            source: 'src/addQuarters/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 1))',
            legacy: 'addQuarters',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 1));
            },
            expected: function () {
                return new Date(2014, 11, 1);
            }
        },
        {
            name: 'addQuarters',
            label: 'converts a fractional number to an integer',
            source: 'src/addQuarters/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 1.91))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 1.91));
            },
            expected: function () {
                return new Date(2014, 11, 1);
            }
        },
        {
            name: 'addQuarters',
            label: 'works well if the desired month h days and the provided date is in the last day of a month',
            source: 'src/addQuarters/test.ts',
            input: '(fn((new Date(2014, 11  , 31)), 3))',
            run: function (fn) {
                return (fn((new Date(2014, 11, 31)), 3));
            },
            expected: function () {
                return new Date(2015, 8, 30);
            }
        },
        {
            name: 'addQuarters',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/addQuarters/test.ts',
            input: '(fn(new Date(NaN), 1))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 1));
            }
        },
        {
            name: 'addQuarters',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/addQuarters/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'addSeconds',
            label: 'adds the given number of seconds',
            source: 'src/addSeconds/test.ts',
            input: '(fn(new Date(2014, 6  , 10, 12, 45, 0), 30))',
            legacy: 'addSeconds',
            run: function (fn) {
                return (fn(new Date(2014, 6, 10, 12, 45, 0), 30));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 45, 30);
            }
        },
        {
            name: 'addSeconds',
            label: 'converts a fractional number to an integer',
            source: 'src/addSeconds/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 10, 12, 45, 0),\n      30.777\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 10, 12, 45, 0),
                    30.777
                ));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 45, 30);
            }
        },
        {
            name: 'addSeconds',
            label: 'implicitly converts number arguments',
            source: 'src/addSeconds/test.ts',
            input: "(fn(\n      new Date(2014, 6  , 10, 12, 45, 5),\n      \n      '30'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 10, 12, 45, 5),

                    '30'
                ));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 45, 35);
            }
        },
        {
            name: 'addSeconds',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/addSeconds/test.ts',
            input: '(fn(new Date(NaN), 30))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 30));
            }
        },
        {
            name: 'addSeconds',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/addSeconds/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'addWeeks',
            label: 'adds the given number of weeks',
            source: 'src/addWeeks/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 4))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 4));
            },
            expected: function () {
                return new Date(2014, 8, 29);
            }
        },
        {
            name: 'addWeeks',
            label: 'converts a fractional number to an integer',
            source: 'src/addWeeks/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 4.95))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 4.95));
            },
            expected: function () {
                return new Date(2014, 8, 29);
            }
        },
        {
            name: 'addWeeks',
            label: 'implicitly converts number arguments',
            source: 'src/addWeeks/test.ts',
            input: "(fn(\n      new Date(2014, 8  , 1),\n      \n      '4'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1),

                    '4'
                ));
            },
            expected: function () {
                return new Date(2014, 8, 29);
            }
        },
        {
            name: 'addWeeks',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/addWeeks/test.ts',
            input: '(fn(new Date(NaN), 4))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 4));
            }
        },
        {
            name: 'addWeeks',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/addWeeks/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'addYears',
            label: 'adds the given number of years',
            source: 'src/addYears/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 5))',
            legacy: 'addYears',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 5));
            },
            expected: function () {
                return new Date(2019, 8, 1);
            }
        },
        {
            name: 'addYears',
            label: 'converts a fractional number to an integer',
            source: 'src/addYears/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 5.555))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 5.555));
            },
            expected: function () {
                return new Date(2019, 8, 1);
            }
        },
        {
            name: 'addYears',
            label: 'handles the leap years properly',
            source: 'src/addYears/test.ts',
            input: '(fn(new Date(2016, 1  , 29), 1))',
            run: function (fn) {
                return (fn(new Date(2016, 1, 29), 1));
            },
            expected: function () {
                return new Date(2017, 1, 28);
            }
        },
        {
            name: 'addYears',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/addYears/test.ts',
            input: '(fn(new Date(NaN), 5))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 5));
            }
        },
        {
            name: 'addYears',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/addYears/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'sub',
            label: 'subtracts the duration from the given date',
            source: 'src/sub/test.ts',
            input: '(fn(new Date(2017, 5  , 15, 15, 29, 20), {\n      years: 2,\n      months: 9,\n      weeks: 1,\n      days: 7,\n      hours: 5,\n      minutes: 9,\n      seconds: 30\n    }))',
            run: function (fn) {
                return (fn(new Date(2017, 5, 15, 15, 29, 20), {
                    years: 2,
                    months: 9,
                    weeks: 1,
                    days: 7,
                    hours: 5,
                    minutes: 9,
                    seconds: 30
                }));
            },
            expected: function () {
                return new Date(2014, 8, 1, 10, 19, 50);
            }
        },
        {
            name: 'sub',
            label: 'accepts a timestamp',
            source: 'src/sub/test.ts',
            input: '(fn(new Date(2014, 8  , 1, 14).getTime(), {\n      hours: 4\n    }))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1, 14).getTime(), {
                    hours: 4
                }));
            },
            expected: function () {
                return new Date(2014, 8, 1, 10);
            }
        },
        {
            name: 'sub',
            label: 'works well if the desired month h days and the provided date is in the last day of a month',
            source: 'src/sub/test.ts',
            input: '(fn((new Date(2014, 11  , 31)), { months: 3 }))',
            run: function (fn) {
                return (fn((new Date(2014, 11, 31)), { months: 3 }));
            },
            expected: function () {
                return new Date(2014, 8, 30);
            }
        },
        {
            name: 'sub',
            label: 'returns same date object when passed empty duration values',
            source: 'src/sub/test.ts',
            input: '(fn(new Date(2014, 8  , 1, 10).getTime(), {\n      years: undefined,\n      months: undefined,\n      weeks: undefined,\n      days: undefined,\n      hours: undefined,\n      minutes: undefined,\n      seconds: undefined\n    }))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1, 10).getTime(), {
                    years: undefined,
                    months: undefined,
                    weeks: undefined,
                    days: undefined,
                    hours: undefined,
                    minutes: undefined,
                    seconds: undefined
                }));
            },
            expected: function () {
                return new Date(2014, 8, 1, 10);
            }
        },
        {
            name: 'sub',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/sub/test.ts',
            input: '(fn(new Date(NaN), { hours: 5 }))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), { hours: 5 }));
            }
        },
        {
            name: 'sub',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/sub/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'subBusinessDays',
            label: 'substract the given number of business days',
            source: 'src/subBusinessDays/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 10))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 10));
            },
            expected: function () {
                return new Date(2014, 7, 18);
            }
        },
        {
            name: 'subBusinessDays',
            label: 'accepts a timestamp',
            source: 'src/subBusinessDays/test.ts',
            input: '(fn(new Date(2014, 8  , 1).getTime(), 10))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1).getTime(), 10));
            },
            expected: function () {
                return new Date(2014, 7, 18);
            }
        },
        {
            name: 'subBusinessDays',
            label: 'implicitly converts number arguments',
            source: 'src/subBusinessDays/test.ts',
            input: "(fn(\n      new Date(2014, 8  , 1),\n      \n      '10'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1),

                    '10'
                ));
            },
            expected: function () {
                return new Date(2014, 7, 18);
            }
        },
        {
            name: 'subBusinessDays',
            label: 'handles negative amount',
            source: 'src/subBusinessDays/test.ts',
            input: '(fn(new Date(2014, 7  , 18), -10))',
            run: function (fn) {
                return (fn(new Date(2014, 7, 18), -10));
            },
            expected: function () {
                return new Date(2014, 8, 1);
            }
        },
        {
            name: 'subBusinessDays',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/subBusinessDays/test.ts',
            input: '(fn(new Date(NaN), 10))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 10));
            }
        },
        {
            name: 'subBusinessDays',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/subBusinessDays/test.ts',
            input: 'fn(new Date(2014, 8  , 1))',
            throws: 'TypeError',
            run: function (fn) {
                return fn(new Date(2014, 8, 1));
            }
        },
        {
            name: 'subDays',
            label: 'subtracts the given number of days',
            source: 'src/subDays/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 10))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 10));
            },
            expected: function () {
                return new Date(2014, 7, 22);
            }
        },
        {
            name: 'subDays',
            label: 'converts a fractional number to an integer',
            source: 'src/subDays/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 10.85))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 10.85));
            },
            expected: function () {
                return new Date(2014, 7, 22);
            }
        },
        {
            name: 'subDays',
            label: 'implicitly converts number arguments',
            source: 'src/subDays/test.ts',
            input: "(fn(\n      new Date(2014, 8  , 1),\n      \n      '10'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1),

                    '10'
                ));
            },
            expected: function () {
                return new Date(2014, 7, 22);
            }
        },
        {
            name: 'subDays',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/subDays/test.ts',
            input: '(fn(new Date(NaN), 10))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 10));
            }
        },
        {
            name: 'subDays',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/subDays/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'subHours',
            label: 'subtracts the given numbers of hours',
            source: 'src/subHours/test.ts',
            input: '(fn(new Date(2014, 6  , 11, 1, 0), 2))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 11, 1, 0), 2));
            },
            expected: function () {
                return new Date(2014, 6, 10, 23, 0);
            }
        },
        {
            name: 'subHours',
            label: 'converts a fractional number to an integer',
            source: 'src/subHours/test.ts',
            input: '(fn(new Date(2014, 6  , 11, 1, 0), 2.22))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 11, 1, 0), 2.22));
            },
            expected: function () {
                return new Date(2014, 6, 10, 23, 0);
            }
        },
        {
            name: 'subHours',
            label: 'implicitly converts number arguments',
            source: 'src/subHours/test.ts',
            input: "(fn(\n      new Date(2014, 6  , 11, 1, 0),\n      \n      '2'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 11, 1, 0),

                    '2'
                ));
            },
            expected: function () {
                return new Date(2014, 6, 10, 23, 0);
            }
        },
        {
            name: 'subHours',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/subHours/test.ts',
            input: '(fn(new Date(NaN), 2))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 2));
            }
        },
        {
            name: 'subHours',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/subHours/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'subISOWeekYears',
            label: 'subtracts the given number of ISO week-numbering years',
            source: 'src/subISOWeekYears/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 5))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 5));
            },
            expected: function () {
                return new Date(2009, 7, 31);
            }
        },
        {
            name: 'subISOWeekYears',
            label: 'converts a fractional number to an integer',
            source: 'src/subISOWeekYears/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 5.555))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 5.555));
            },
            expected: function () {
                return new Date(2009, 7, 31);
            }
        },
        {
            name: 'subISOWeekYears',
            label: 'implicitly converts number arguments',
            source: 'src/subISOWeekYears/test.ts',
            input: "(fn(\n      new Date(2014, 8  , 1),\n      \n      '5'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1),

                    '5'
                ));
            },
            expected: function () {
                return new Date(2009, 7, 31);
            }
        },
        {
            name: 'subISOWeekYears',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/subISOWeekYears/test.ts',
            input: '(fn(new Date(NaN), 5))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 5));
            }
        },
        {
            name: 'subISOWeekYears',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/subISOWeekYears/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'subMilliseconds',
            label: 'subtracts the given number of milliseconds',
            source: 'src/subMilliseconds/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 10, 12, 45, 30, 0),\n      750\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 10, 12, 45, 30, 0),
                    750
                ));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 45, 29, 250);
            }
        },
        {
            name: 'subMilliseconds',
            label: 'converts a fractional number to an integer',
            source: 'src/subMilliseconds/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 10, 12, 45, 30, 0),\n      750.75\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 10, 12, 45, 30, 0),
                    750.75
                ));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 45, 29, 250);
            }
        },
        {
            name: 'subMilliseconds',
            label: 'implicitly converts number arguments',
            source: 'src/subMilliseconds/test.ts',
            input: "(fn(\n      new Date(2014, 6  , 10, 12, 45, 30, 0),\n      \n      '750'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 10, 12, 45, 30, 0),

                    '750'
                ));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 45, 29, 250);
            }
        },
        {
            name: 'subMilliseconds',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/subMilliseconds/test.ts',
            input: '(fn(new Date(NaN), 750))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 750));
            }
        },
        {
            name: 'subMilliseconds',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/subMilliseconds/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'subMinutes',
            label: 'subtracts the given number of minutes',
            source: 'src/subMinutes/test.ts',
            input: '(fn(new Date(2014, 6  , 10, 12, 0), 30))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 10, 12, 0), 30));
            },
            expected: function () {
                return new Date(2014, 6, 10, 11, 30);
            }
        },
        {
            name: 'subMinutes',
            label: 'converts a fractional number to an integer',
            source: 'src/subMinutes/test.ts',
            input: '(fn(new Date(2014, 6  , 10, 12, 0), 30.4))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 10, 12, 0), 30.4));
            },
            expected: function () {
                return new Date(2014, 6, 10, 11, 30);
            }
        },
        {
            name: 'subMinutes',
            label: 'implicitly converts number arguments',
            source: 'src/subMinutes/test.ts',
            input: "(fn(\n      new Date(2014, 6  , 10, 12, 0),\n      \n      '30'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 10, 12, 0),

                    '30'
                ));
            },
            expected: function () {
                return new Date(2014, 6, 10, 11, 30);
            }
        },
        {
            name: 'subMinutes',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/subMinutes/test.ts',
            input: '(fn(new Date(NaN), 30))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 30));
            }
        },
        {
            name: 'subMinutes',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/subMinutes/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'subMonths',
            label: 'subtracts the given number of months',
            source: 'src/subMonths/test.ts',
            input: '(fn(new Date(2015, 1  , 1), 5))',
            legacy: 'subMonths',
            run: function (fn) {
                return (fn(new Date(2015, 1, 1), 5));
            },
            expected: function () {
                return new Date(2014, 8, 1);
            }
        },
        {
            name: 'subMonths',
            label: 'converts a fractional number to an integer',
            source: 'src/subMonths/test.ts',
            input: '(fn(new Date(2015, 1  , 1), 5.999))',
            run: function (fn) {
                return (fn(new Date(2015, 1, 1), 5.999));
            },
            expected: function () {
                return new Date(2014, 8, 1);
            }
        },
        {
            name: 'subMonths',
            label: 'works well if the desired month h days and the provided date is in the last day of a month',
            source: 'src/subMonths/test.ts',
            input: '(fn((new Date(2014, 11  , 31)), 3))',
            run: function (fn) {
                return (fn((new Date(2014, 11, 31)), 3));
            },
            expected: function () {
                return new Date(2014, 8, 30);
            }
        },
        {
            name: 'subMonths',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/subMonths/test.ts',
            input: '(fn(new Date(NaN), 5))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 5));
            }
        },
        {
            name: 'subMonths',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/subMonths/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'subQuarters',
            label: 'subtracts the given number of quarters',
            source: 'src/subQuarters/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 3))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 3));
            },
            expected: function () {
                return new Date(2013, 11, 1);
            }
        },
        {
            name: 'subQuarters',
            label: 'converts a fractional number to an integer',
            source: 'src/subQuarters/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 3.33))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 3.33));
            },
            expected: function () {
                return new Date(2013, 11, 1);
            }
        },
        {
            name: 'subQuarters',
            label: 'works well if the desired month h days and the provided date is in the last day of a month',
            source: 'src/subQuarters/test.ts',
            input: '(fn((new Date(2014, 11  , 31)), 1))',
            run: function (fn) {
                return (fn((new Date(2014, 11, 31)), 1));
            },
            expected: function () {
                return new Date(2014, 8, 30);
            }
        },
        {
            name: 'subQuarters',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/subQuarters/test.ts',
            input: '(fn(new Date(NaN), 3))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 3));
            }
        },
        {
            name: 'subQuarters',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/subQuarters/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'subSeconds',
            label: 'subtracts the given number of seconds',
            source: 'src/subSeconds/test.ts',
            input: '(fn(new Date(2014, 6  , 10, 12, 45, 0), 30))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 10, 12, 45, 0), 30));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 44, 30);
            }
        },
        {
            name: 'subSeconds',
            label: 'converts a fractional number to an integer',
            source: 'src/subSeconds/test.ts',
            input: '(fn(new Date(2014, 6  , 10, 12, 45, 0), 30.5))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 10, 12, 45, 0), 30.5));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 44, 30);
            }
        },
        {
            name: 'subSeconds',
            label: 'implicitly converts number arguments',
            source: 'src/subSeconds/test.ts',
            input: "(fn(\n      new Date(2014, 6  , 10, 12, 45, 0),\n      \n      '30'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 10, 12, 45, 0),

                    '30'
                ));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 44, 30);
            }
        },
        {
            name: 'subSeconds',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/subSeconds/test.ts',
            input: '(fn(new Date(NaN), 30))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 30));
            }
        },
        {
            name: 'subSeconds',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/subSeconds/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'subWeeks',
            label: 'subtracts the given number of weeks',
            source: 'src/subWeeks/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 4))',
            legacy: 'subWeeks',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 4));
            },
            expected: function () {
                return new Date(2014, 7, 4);
            }
        },
        {
            name: 'subWeeks',
            label: 'converts a fractional number to an integer',
            source: 'src/subWeeks/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 4.2))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 4.2));
            },
            expected: function () {
                return new Date(2014, 7, 4);
            }
        },
        {
            name: 'subWeeks',
            label: 'implicitly converts number arguments',
            source: 'src/subWeeks/test.ts',
            input: "(fn(\n      new Date(2014, 8  , 1),\n      \n      '4'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1),

                    '4'
                ));
            },
            expected: function () {
                return new Date(2014, 7, 4);
            }
        },
        {
            name: 'subWeeks',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/subWeeks/test.ts',
            input: '(fn(new Date(NaN), 4))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 4));
            }
        },
        {
            name: 'subWeeks',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/subWeeks/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'subYears',
            label: 'subtracts the given number of years',
            source: 'src/subYears/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 5))',
            legacy: 'subYears',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 5));
            },
            expected: function () {
                return new Date(2009, 8, 1);
            }
        },
        {
            name: 'subYears',
            label: 'converts a fractional number to an integer',
            source: 'src/subYears/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 5.1))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 5.1));
            },
            expected: function () {
                return new Date(2009, 8, 1);
            }
        },
        {
            name: 'subYears',
            label: 'handles the leap years properly',
            source: 'src/subYears/test.ts',
            input: '(fn(new Date(2016, 1  , 29), 1))',
            run: function (fn) {
                return (fn(new Date(2016, 1, 29), 1));
            },
            expected: function () {
                return new Date(2015, 1, 28);
            }
        },
        {
            name: 'subYears',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/subYears/test.ts',
            input: '(fn(new Date(NaN), 5))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 5));
            }
        },
        {
            name: 'subYears',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/subYears/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        }
    ];
}

module.exports = cases;
