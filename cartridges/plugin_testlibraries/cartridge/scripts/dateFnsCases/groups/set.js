'use strict';

/**
 * Setter cases from date-fns 2.30.0.
 * Each expected value is the assertion from that function's upstream test.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'set',
            label: 'sets all values',
            source: 'src/set/test.ts',
            input: '(fn(new Date(2013, 0  ), {\n      year: 2014,\n      month: 8, \n      date: 20,\n      hours: 12,\n      minutes: 12,\n      seconds: 12,\n      milliseconds: 12\n    })).toString()',
            run: function (fn) {
                return (fn(new Date(2013, 0), {
                    year: 2014,
                    month: 8,
                    date: 20,
                    hours: 12,
                    minutes: 12,
                    seconds: 12,
                    milliseconds: 12
                })).toString();
            },
            expected: function () {
                return new Date(2014, 8, 20, 12, 12, 12, 12).toString();
            }
        },
        {
            name: 'set',
            label: 'hours overflow into days',
            source: 'src/set/test.ts',
            input: '(fn(new Date(2014, 8  , 19), { hours: 24 }))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 19), { hours: 24 }));
            },
            expected: function () {
                return new Date(2014, 8, 20);
            }
        },
        {
            name: 'set',
            label: 'returns Invalid Date the initial date w Date ',
            source: 'src/set/test.ts',
            input: '(fn(new Date(NaN), { year: 2019 })).getTime()',
            run: function (fn) {
                return (fn(new Date(NaN), { year: 2019 })).getTime();
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'set',
            label: 'sets the last day of new month if the initial date w last day of a longer month',
            source: 'src/set/test.ts',
            input: '(fn(new Date(2014, 7  , 31), {\n        month: 8  \n      }))',
            run: function (fn) {
                return (fn(new Date(2014, 7, 31), {
                    month: 8
                }));
            },
            expected: function () {
                return new Date(2014, 8, 30);
            }
        },
        {
            name: 'setDate',
            label: 'sets the day of the month',
            source: 'src/setDate/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 30))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 30));
            },
            expected: function () {
                return new Date(2014, 8, 30);
            }
        },
        {
            name: 'setDate',
            label: 'converts a fractional number to an integer',
            source: 'src/setDate/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 30.3))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 30.3));
            },
            expected: function () {
                return new Date(2014, 8, 30);
            }
        },
        {
            name: 'setDate',
            label: 'implicitly converts number arguments',
            source: 'src/setDate/test.ts',
            input: "(fn(\n      new Date(2014, 8  , 1),\n      \n      '30'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1),

                    '30'
                ));
            },
            expected: function () {
                return new Date(2014, 8, 30);
            }
        },
        {
            name: 'setDate',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/setDate/test.ts',
            input: '(fn(new Date(NaN), 30))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 30));
            }
        },
        {
            name: 'setDate',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/setDate/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'setDay',
            label: 'sets the day of the week',
            source: 'src/setDay/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 0))',
            legacy: 'setDay',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 0));
            },
            expected: function () {
                return new Date(2014, 7, 31);
            }
        },
        {
            name: 'setDay',
            label: 'allows to specify which day is the first day of the week',
            source: 'src/setDay/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 7, {\n        weekStartsOn: 1\n      }))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 7, {
                    weekStartsOn: 1
                }));
            },
            expected: function () {
                return new Date(2014, 8, 8);
            }
        },
        {
            name: 'setDay',
            label: 'implicitly converts number arguments',
            source: 'src/setDay/test.ts',
            input: "(fn(\n      new Date(2014, 8  , 1),\n      \n      '5'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1),

                    '5'
                ));
            },
            expected: function () {
                return new Date(2014, 8, 5);
            }
        },
        {
            name: 'setDay',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/setDay/test.ts',
            input: '(fn(new Date(NaN), 0))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 0));
            }
        },
        {
            name: 'setDay',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/setDay/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'setDayOfYear',
            label: 'sets the day of the year',
            source: 'src/setDayOfYear/test.ts',
            input: '(fn(new Date(2014, 6  , 2), 2))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 2), 2));
            },
            expected: function () {
                return new Date(2014, 0, 2);
            }
        },
        {
            name: 'setDayOfYear',
            label: 'converts a fractional number to an integer',
            source: 'src/setDayOfYear/test.ts',
            input: '(fn(new Date(2014, 6  , 2), 2.75))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 2), 2.75));
            },
            expected: function () {
                return new Date(2014, 0, 2);
            }
        },
        {
            name: 'setDayOfYear',
            label: 'implicitly converts number arguments',
            source: 'src/setDayOfYear/test.ts',
            input: "(fn(\n      new Date(2014, 6  , 2),\n      \n      '2'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 2),

                    '2'
                ));
            },
            expected: function () {
                return new Date(2014, 0, 2);
            }
        },
        {
            name: 'setDayOfYear',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/setDayOfYear/test.ts',
            input: '(fn(new Date(NaN), 2))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 2));
            }
        },
        {
            name: 'setDayOfYear',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/setDayOfYear/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'setHours',
            label: 'sets the amount of hours',
            source: 'src/setHours/test.ts',
            input: '(fn(new Date(2014, 8  , 1, 11, 30), 4))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1, 11, 30), 4));
            },
            expected: function () {
                return new Date(2014, 8, 1, 4, 30);
            }
        },
        {
            name: 'setHours',
            label: 'converts a fractional number to an integer',
            source: 'src/setHours/test.ts',
            input: '(fn(new Date(2014, 8  , 1, 11, 30), 4.123))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1, 11, 30), 4.123));
            },
            expected: function () {
                return new Date(2014, 8, 1, 4, 30);
            }
        },
        {
            name: 'setHours',
            label: 'implicitly converts number arguments',
            source: 'src/setHours/test.ts',
            input: "(fn(\n      new Date(2014, 8  , 1, 11, 30),\n      \n      '4'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1, 11, 30),

                    '4'
                ));
            },
            expected: function () {
                return new Date(2014, 8, 1, 4, 30);
            }
        },
        {
            name: 'setHours',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/setHours/test.ts',
            input: '(fn(new Date(NaN), 4))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 4));
            }
        },
        {
            name: 'setHours',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/setHours/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'setISODay',
            label: 'sets the day of the ISO week',
            source: 'src/setISODay/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 3))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 3));
            },
            expected: function () {
                return new Date(2014, 8, 3);
            }
        },
        {
            name: 'setISODay',
            label: 'sets the day of the last ISO week',
            source: 'src/setISODay/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 0))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 0));
            },
            expected: function () {
                return new Date(2014, 7, 31);
            }
        },
        {
            name: 'setISODay',
            label: 'implicitly converts number arguments',
            source: 'src/setISODay/test.ts',
            input: "(fn(\n      new Date(2014, 8  , 1),\n      \n      '3'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1),

                    '3'
                ));
            },
            expected: function () {
                return new Date(2014, 8, 3);
            }
        },
        {
            name: 'setISODay',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/setISODay/test.ts',
            input: '(fn(new Date(NaN), 3))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 3));
            }
        },
        {
            name: 'setISODay',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/setISODay/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'setISOWeek',
            label: 'sets the ISO week',
            source: 'src/setISOWeek/test.ts',
            input: '(fn(new Date(2004, 7  , 7), 53))',
            legacy: 'setISOWeek',
            run: function (fn) {
                return (fn(new Date(2004, 7, 7), 53));
            },
            expected: function () {
                return new Date(2005, 0, 1);
            }
        },
        {
            name: 'setISOWeek',
            label: 'converts a fractional number to an integer',
            source: 'src/setISOWeek/test.ts',
            input: '(fn(new Date(2004, 7  , 7), 53.53))',
            run: function (fn) {
                return (fn(new Date(2004, 7, 7), 53.53));
            },
            expected: function () {
                return new Date(2005, 0, 1);
            }
        },
        {
            name: 'setISOWeek',
            label: 'implicitly converts number arguments',
            source: 'src/setISOWeek/test.ts',
            input: "(fn(\n      new Date(2004, 7  , 7),\n      \n      '53'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2004, 7, 7),

                    '53'
                ));
            },
            expected: function () {
                return new Date(2005, 0, 1);
            }
        },
        {
            name: 'setISOWeek',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/setISOWeek/test.ts',
            input: '(fn(new Date(NaN), 53))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 53));
            }
        },
        {
            name: 'setISOWeek',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/setISOWeek/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'setISOWeekYear',
            label: 'sets the ISO week-numbering year, saving the ISO week and the day of the week',
            source: 'src/setISOWeekYear/test.ts',
            input: '(fn(new Date(2008, 11  , 29), 2007))',
            run: function (fn) {
                return (fn(new Date(2008, 11, 29), 2007));
            },
            expected: function () {
                return new Date(2007, 0, 1);
            }
        },
        {
            name: 'setISOWeekYear',
            label: 'converts a fractional number to an integer',
            source: 'src/setISOWeekYear/test.ts',
            input: '(fn(new Date(2008, 11  , 29), 2007.7002))',
            run: function (fn) {
                return (fn(new Date(2008, 11, 29), 2007.7002));
            },
            expected: function () {
                return new Date(2007, 0, 1);
            }
        },
        {
            name: 'setISOWeekYear',
            label: 'implicitly converts number arguments',
            source: 'src/setISOWeekYear/test.ts',
            input: "(fn(\n      new Date(2008, 11  , 29),\n      \n      '2007'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2008, 11, 29),

                    '2007'
                ));
            },
            expected: function () {
                return new Date(2007, 0, 1);
            }
        },
        {
            name: 'setISOWeekYear',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/setISOWeekYear/test.ts',
            input: '(fn(new Date(NaN), 2007))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 2007));
            }
        },
        {
            name: 'setISOWeekYear',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/setISOWeekYear/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'setMilliseconds',
            label: 'sets the milliseconds',
            source: 'src/setMilliseconds/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 1, 11, 30, 40, 500),\n      300\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1, 11, 30, 40, 500),
                    300
                ));
            },
            expected: function () {
                return new Date(2014, 8, 1, 11, 30, 40, 300);
            }
        },
        {
            name: 'setMilliseconds',
            label: 'converts a fractional number to an integer',
            source: 'src/setMilliseconds/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 1, 11, 30, 40, 500),\n      300.999\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1, 11, 30, 40, 500),
                    300.999
                ));
            },
            expected: function () {
                return new Date(2014, 8, 1, 11, 30, 40, 300);
            }
        },
        {
            name: 'setMilliseconds',
            label: 'implicitly converts number arguments',
            source: 'src/setMilliseconds/test.ts',
            input: "(fn(\n      new Date(2014, 8  , 1, 11, 30, 40, 500),\n      \n      '300'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1, 11, 30, 40, 500),

                    '300'
                ));
            },
            expected: function () {
                return new Date(2014, 8, 1, 11, 30, 40, 300);
            }
        },
        {
            name: 'setMilliseconds',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/setMilliseconds/test.ts',
            input: '(fn(new Date(NaN), 300))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 300));
            }
        },
        {
            name: 'setMilliseconds',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/setMilliseconds/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'setMinutes',
            label: 'sets the minutes',
            source: 'src/setMinutes/test.ts',
            input: '(fn(new Date(2014, 8  , 1, 11, 30, 40), 45))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1, 11, 30, 40), 45));
            },
            expected: function () {
                return new Date(2014, 8, 1, 11, 45, 40);
            }
        },
        {
            name: 'setMinutes',
            label: 'converts a fractional number to an integer',
            source: 'src/setMinutes/test.ts',
            input: '(fn(new Date(2014, 8  , 1, 11, 30, 40), 45.54))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1, 11, 30, 40), 45.54));
            },
            expected: function () {
                return new Date(2014, 8, 1, 11, 45, 40);
            }
        },
        {
            name: 'setMinutes',
            label: 'implicitly converts number arguments',
            source: 'src/setMinutes/test.ts',
            input: "(fn(\n      new Date(2014, 8  , 1, 11, 30, 40),\n      \n      '45'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1, 11, 30, 40),

                    '45'
                ));
            },
            expected: function () {
                return new Date(2014, 8, 1, 11, 45, 40);
            }
        },
        {
            name: 'setMinutes',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/setMinutes/test.ts',
            input: '(fn(new Date(NaN), 45))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 45));
            }
        },
        {
            name: 'setMinutes',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/setMinutes/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'setMonth',
            label: 'sets the month',
            source: 'src/setMonth/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 1))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 1));
            },
            expected: function () {
                return new Date(2014, 1, 1);
            }
        },
        {
            name: 'setMonth',
            label: 'accepts a timestamp',
            source: 'src/setMonth/test.ts',
            input: '(fn(new Date(2014, 8  , 1).getTime(), 11))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1).getTime(), 11));
            },
            expected: function () {
                return new Date(2014, 11, 1);
            }
        },
        {
            name: 'setMonth',
            label: 'implicitly converts number arguments',
            source: 'src/setMonth/test.ts',
            input: "(fn(\n      new Date(2014, 8  , 1),\n      \n      '1'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1),

                    '1'
                ));
            },
            expected: function () {
                return new Date(2014, 1, 1);
            }
        },
        {
            name: 'setMonth',
            label: 'sets the last day of the month if the original date w last day of a longer month',
            source: 'src/setMonth/test.ts',
            input: '(fn(new Date(2014, 11  , 31), 1))',
            run: function (fn) {
                return (fn(new Date(2014, 11, 31), 1));
            },
            expected: function () {
                return new Date(2014, 1, 28);
            }
        },
        {
            name: 'setMonth',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/setMonth/test.ts',
            input: '(fn(new Date(NaN), 1))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 1));
            }
        },
        {
            name: 'setMonth',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/setMonth/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'setQuarter',
            label: 'sets the quarter of the year',
            source: 'src/setQuarter/test.ts',
            input: '(fn(new Date(2014, 6  , 2), 1))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 2), 1));
            },
            expected: function () {
                return new Date(2014, 0, 2);
            }
        },
        {
            name: 'setQuarter',
            label: 'accepts a timestamp',
            source: 'src/setQuarter/test.ts',
            input: '(fn(new Date(2014, 6  , 1).getTime(), 4))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 1).getTime(), 4));
            },
            expected: function () {
                return new Date(2014, 9, 1);
            }
        },
        {
            name: 'setQuarter',
            label: 'implicitly converts number arguments',
            source: 'src/setQuarter/test.ts',
            input: "(fn(\n      new Date(2014, 6  , 2),\n      \n      '1'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 2),

                    '1'
                ));
            },
            expected: function () {
                return new Date(2014, 0, 2);
            }
        },
        {
            name: 'setQuarter',
            label: 'sets the last day of the month if the original date w last day of a longer month',
            source: 'src/setQuarter/test.ts',
            input: '(fn(new Date(2014, 10  , 30), 1))',
            run: function (fn) {
                return (fn(new Date(2014, 10, 30), 1));
            },
            expected: function () {
                return new Date(2014, 1, 28);
            }
        },
        {
            name: 'setQuarter',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/setQuarter/test.ts',
            input: '(fn(new Date(NaN), 1))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 1));
            }
        },
        {
            name: 'setQuarter',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/setQuarter/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'setSeconds',
            label: 'sets the seconds',
            source: 'src/setSeconds/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 1, 11, 30, 40, 500),\n      45\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1, 11, 30, 40, 500),
                    45
                ));
            },
            expected: function () {
                return new Date(2014, 8, 1, 11, 30, 45, 500);
            }
        },
        {
            name: 'setSeconds',
            label: 'converts a fractional number to an integer',
            source: 'src/setSeconds/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 1, 11, 30, 40, 500),\n      45.54\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1, 11, 30, 40, 500),
                    45.54
                ));
            },
            expected: function () {
                return new Date(2014, 8, 1, 11, 30, 45, 500);
            }
        },
        {
            name: 'setSeconds',
            label: 'implicitly converts number arguments',
            source: 'src/setSeconds/test.ts',
            input: "(fn(\n      new Date(2014, 8  , 1, 11, 30, 40, 500),\n      \n      '45'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1, 11, 30, 40, 500),

                    '45'
                ));
            },
            expected: function () {
                return new Date(2014, 8, 1, 11, 30, 45, 500);
            }
        },
        {
            name: 'setSeconds',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/setSeconds/test.ts',
            input: '(fn(new Date(NaN), 45))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 45));
            }
        },
        {
            name: 'setSeconds',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/setSeconds/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'setWeek',
            label: 'sets the local week',
            source: 'src/setWeek/test.ts',
            input: '(fn(new Date(2005, 0  , 2), 1))',
            run: function (fn) {
                return (fn(new Date(2005, 0, 2), 1));
            },
            expected: function () {
                return new Date(2004, 11, 26);
            }
        },
        {
            name: 'setWeek',
            label: 'converts a fractional number to an integer',
            source: 'src/setWeek/test.ts',
            input: '(fn(new Date(2005, 0  , 2), 1.9))',
            run: function (fn) {
                return (fn(new Date(2005, 0, 2), 1.9));
            },
            expected: function () {
                return new Date(2004, 11, 26);
            }
        },
        {
            name: 'setWeek',
            label: 'implicitly converts number arguments',
            source: 'src/setWeek/test.ts',
            input: "(fn(\n      new Date(2004, 7  , 7),\n      \n      '53'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2004, 7, 7),

                    '53'
                ));
            },
            expected: function () {
                return new Date(2005, 0, 1);
            }
        },
        {
            name: 'setWeek',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/setWeek/test.ts',
            input: '(fn(new Date(NaN), 53))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 53));
            }
        },
        {
            name: 'setWeek',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/setWeek/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'setWeekYear',
            label: 'sets the local week-numbering year, saving the week and the day of the week',
            source: 'src/setWeekYear/test.ts',
            input: '(fn(new Date(2010, 0  , 2), 2004))',
            run: function (fn) {
                return (fn(new Date(2010, 0, 2), 2004));
            },
            expected: function () {
                return new Date(2004, 0, 3);
            }
        },
        {
            name: 'setWeekYear',
            label: 'converts a fractional number to an integer',
            source: 'src/setWeekYear/test.ts',
            input: '(fn(new Date(2010, 0  , 2), 2004.2004))',
            run: function (fn) {
                return (fn(new Date(2010, 0, 2), 2004.2004));
            },
            expected: function () {
                return new Date(2004, 0, 3);
            }
        },
        {
            name: 'setWeekYear',
            label: 'implicitly converts number arguments',
            source: 'src/setWeekYear/test.ts',
            input: "(fn(\n      new Date(2008, 11  , 29),\n      \n      '2007'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2008, 11, 29),

                    '2007'
                ));
            },
            expected: function () {
                return new Date(2007, 0, 1);
            }
        },
        {
            name: 'setWeekYear',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/setWeekYear/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'setYear',
            label: 'sets the year',
            source: 'src/setYear/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 2013))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 2013));
            },
            expected: function () {
                return new Date(2013, 8, 1);
            }
        },
        {
            name: 'setYear',
            label: 'converts a fractional number to an integer',
            source: 'src/setYear/test.ts',
            input: '(fn(new Date(2014, 8  , 1), 2013.987654321))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 1), 2013.987654321));
            },
            expected: function () {
                return new Date(2013, 8, 1);
            }
        },
        {
            name: 'setYear',
            label: 'implicitly converts number arguments',
            source: 'src/setYear/test.ts',
            input: "(fn(\n      new Date(2014, 8  , 1),\n      \n      '2013'\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1),

                    '2013'
                ));
            },
            expected: function () {
                return new Date(2013, 8, 1);
            }
        },
        {
            name: 'setYear',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/setYear/test.ts',
            input: '(fn(new Date(NaN), 2013))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN), 2013));
            }
        },
        {
            name: 'setYear',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/setYear/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        }
    ];
}

module.exports = cases;
