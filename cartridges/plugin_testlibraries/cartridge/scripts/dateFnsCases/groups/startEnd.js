'use strict';

/**
 * Start, end, and last-day cases from date-fns 2.30.0.
 * Each expected value is the assertion from that function's upstream test.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'endOfDay',
            label: 'returns the date with the time set to 23:59:59.999',
            source: 'src/endOfDay/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 8, 2, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfDay',
            label: 'accepts a timestamp',
            source: 'src/endOfDay/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0).getTime())));
            },
            expected: function () {
                return new Date(2014, 8, 2, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfDay',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/endOfDay/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'endOfDecade',
            label: 'returns the date with the time set to 23:59:59.999 and the date set to the last millisecond of a decade',
            source: 'src/endOfDecade/test.ts',
            input: '(fn((new Date(2017, 3  , 10, 0, 0, 0))))',
            run: function (fn) {
                return (fn((new Date(2017, 3, 10, 0, 0, 0))));
            },
            expected: function () {
                return new Date(2019, 11, 31, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfDecade',
            label: 'accepts a timestamp',
            source: 'src/endOfDecade/test.ts',
            input: '(fn((new Date(2007, 9  , 10, 0, 0, 0).getTime())))',
            run: function (fn) {
                return (fn((new Date(2007, 9, 10, 0, 0, 0).getTime())));
            },
            expected: function () {
                return new Date(2009, 11, 31, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfDecade',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/endOfDecade/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'endOfHour',
            label: 'returns the date with the time set to the last millisecond before an hour ends',
            source: 'src/endOfHour/test.ts',
            input: '(fn((new Date(2014, 11, 1, 22, 15))))',
            run: function (fn) {
                return (fn((new Date(2014, 11, 1, 22, 15))));
            },
            expected: function () {
                return new Date(2014, 11, 1, 22, 59, 59, 999);
            }
        },
        {
            name: 'endOfHour',
            label: 'accepts a timestamp',
            source: 'src/endOfHour/test.ts',
            input: '(fn(new Date(2014, 11, 1, 22, 15).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 11, 1, 22, 15).getTime()));
            },
            expected: function () {
                return new Date(2014, 11, 1, 22, 59, 59, 999);
            }
        },
        {
            name: 'endOfHour',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/endOfHour/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'endOfISOWeek',
            label: 'returns the date with the time set to 23:59:59:999 and the date set to the last day of an ISO week',
            source: 'src/endOfISOWeek/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 8, 7, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfISOWeek',
            label: 'accepts a timestamp',
            source: 'src/endOfISOWeek/test.ts',
            input: '(fn((new Date(2014, 1  , 11, 11, 55, 0).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 1, 11, 11, 55, 0).getTime())));
            },
            expected: function () {
                return new Date(2014, 1, 16, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfISOWeek',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/endOfISOWeek/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'endOfISOWeekYear',
            label: 'returns the date with the time set to 23:59:59.999 and the date set to the last day of an ISO year',
            source: 'src/endOfISOWeekYear/test.ts',
            input: '(fn(new Date(2009, 0  , 1, 16, 0)))',
            run: function (fn) {
                return (fn(new Date(2009, 0, 1, 16, 0)));
            },
            expected: function () {
                return new Date(2010, 0, 3, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfISOWeekYear',
            label: 'accepts a timestamp',
            source: 'src/endOfISOWeekYear/test.ts',
            input: '(fn(\n      new Date(2005, 0  , 1, 6, 0).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2005, 0, 1, 6, 0).getTime()
                ));
            },
            expected: function () {
                return new Date(2005, 0, 2, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfISOWeekYear',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/endOfISOWeekYear/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'endOfMinute',
            label: 'returns the date with the time set to the last millisecond before a minute ends',
            source: 'src/endOfMinute/test.ts',
            input: '(fn((new Date(2014, 11, 1, 22, 15))))',
            run: function (fn) {
                return (fn((new Date(2014, 11, 1, 22, 15))));
            },
            expected: function () {
                return new Date(2014, 11, 1, 22, 15, 59, 999);
            }
        },
        {
            name: 'endOfMinute',
            label: 'accepts a timestamp',
            source: 'src/endOfMinute/test.ts',
            input: '(fn(new Date(2014, 11, 1, 22, 15).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 11, 1, 22, 15).getTime()));
            },
            expected: function () {
                return new Date(2014, 11, 1, 22, 15, 59, 999);
            }
        },
        {
            name: 'endOfMinute',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/endOfMinute/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'endOfMonth',
            label: 'returns the date with the time set to 23:59:59.999 and the date set to the last day of a month',
            source: 'src/endOfMonth/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 8, 30, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfMonth',
            label: 'works for last month in year',
            source: 'src/endOfMonth/test.ts',
            input: '(fn((new Date(2014, 11  , 1, 0, 0, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 11, 1, 0, 0, 0))));
            },
            expected: function () {
                return new Date(2014, 11, 31, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfMonth',
            label: 'works for last day of month',
            source: 'src/endOfMonth/test.ts',
            input: '(fn((new Date(2014, 9  , 31))))',
            run: function (fn) {
                return (fn((new Date(2014, 9, 31))));
            },
            expected: function () {
                return new Date(2014, 9, 31, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfMonth',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/endOfMonth/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'endOfQuarter',
            label: 'returns the date with the time set to 23:59:59.999 and the date set to the last day of a quarter',
            source: 'src/endOfQuarter/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 8, 30, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfQuarter',
            label: 'accepts a timestamp',
            source: 'src/endOfQuarter/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0).getTime())));
            },
            expected: function () {
                return new Date(2014, 8, 30, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfQuarter',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/endOfQuarter/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'endOfSecond',
            label: 'returns the date with the time set to the last millisecond before a second ends',
            source: 'src/endOfSecond/test.ts',
            input: '(fn((new Date(2014, 11, 1, 22, 15, 30))))',
            run: function (fn) {
                return (fn((new Date(2014, 11, 1, 22, 15, 30))));
            },
            expected: function () {
                return new Date(2014, 11, 1, 22, 15, 30, 999);
            }
        },
        {
            name: 'endOfSecond',
            label: 'accepts a timestamp',
            source: 'src/endOfSecond/test.ts',
            input: '(fn(new Date(2014, 11, 1, 22, 15, 45).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 11, 1, 22, 15, 45).getTime()));
            },
            expected: function () {
                return new Date(2014, 11, 1, 22, 15, 45, 999);
            }
        },
        {
            name: 'endOfSecond',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/endOfSecond/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'endOfToday',
            label: 'returns the current date with the time settled to 23:59:59.999',
            source: 'src/endOfToday/test.ts',
            input: '(fn())',
            clock: [2014, 8, 25, 14, 30, 45, 500],
            legacy: 'endOfToday',
            run: function (fn) {
                return (fn());
            },
            expected: function () {
                return new Date(2014, 8, 25, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfTomorrow',
            label: 'returns tomorrow with the time settled to 23:59:59.999',
            source: 'src/endOfTomorrow/test.ts',
            input: '(fn())',
            clock: [2014, 8, 25, 14, 30, 45, 500],
            run: function (fn) {
                return (fn());
            },
            expected: function () {
                return new Date(2014, 8, 26, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfWeek',
            label: 'returns the date with the time set to 23:59:59:999 and the date set to the last day of a week',
            source: 'src/endOfWeek/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 8, 6, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfWeek',
            label: 'it returns the end of a week',
            source: 'src/endOfWeek/test.ts',
            input: '(fn((new Date(2014, 9  , 6)), { weekStartsOn: 3 }))',
            run: function (fn) {
                return (fn((new Date(2014, 9, 6)), { weekStartsOn: 3 }));
            },
            expected: function () {
                return new Date(2014, 9, 7, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfWeek',
            label: 'handles the week at the end of a year',
            source: 'src/endOfWeek/test.ts',
            input: '(fn((new Date(2014, 11  , 29)), { weekStartsOn: 5 }))',
            run: function (fn) {
                return (fn((new Date(2014, 11, 29)), { weekStartsOn: 5 }));
            },
            expected: function () {
                return new Date(2015, 0, 1, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfWeek',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/endOfWeek/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'endOfYear',
            label: 'returns the date with the time set to 23:59:59.999 and the date set to the last day of a year',
            source: 'src/endOfYear/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 11, 31, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfYear',
            label: 'accepts a timestamp',
            source: 'src/endOfYear/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0).getTime())));
            },
            expected: function () {
                return new Date(2014, 11, 31, 23, 59, 59, 999);
            }
        },
        {
            name: 'endOfYear',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/endOfYear/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'endOfYesterday',
            label: 'returns yesterday with the time settled to 23:59:59.999',
            source: 'src/endOfYesterday/test.ts',
            input: '(fn())',
            clock: [2014, 8, 25, 14, 30, 45, 500],
            run: function (fn) {
                return (fn());
            },
            expected: function () {
                return new Date(2014, 8, 24, 23, 59, 59, 999);
            }
        },
        {
            name: 'lastDayOfDecade',
            label: 'returns the date with the time set to 00:00:00 and the date set to the last day of a decade',
            source: 'src/lastDayOfDecade/test.ts',
            input: '(fn((new Date(1985, 9  , 20))))',
            run: function (fn) {
                return (fn((new Date(1985, 9, 20))));
            },
            expected: function () {
                return new Date(1989, 11, 31);
            }
        },
        {
            name: 'lastDayOfDecade',
            label: 'accepts a timestamp',
            source: 'src/lastDayOfDecade/test.ts',
            input: '(fn((new Date(1975, 0  , 19).getTime())))',
            run: function (fn) {
                return (fn((new Date(1975, 0, 19).getTime())));
            },
            expected: function () {
                return new Date(1979, 11, 31);
            }
        },
        {
            name: 'lastDayOfDecade',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/lastDayOfDecade/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'lastDayOfISOWeek',
            label: 'returns the date with the time set to 00:00:00 and the date set to the last day of an ISO week',
            source: 'src/lastDayOfISOWeek/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 8, 7);
            }
        },
        {
            name: 'lastDayOfISOWeek',
            label: 'accepts a timestamp',
            source: 'src/lastDayOfISOWeek/test.ts',
            input: '(fn((new Date(2014, 1  , 11, 11, 55, 0).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 1, 11, 11, 55, 0).getTime())));
            },
            expected: function () {
                return new Date(2014, 1, 16);
            }
        },
        {
            name: 'lastDayOfISOWeek',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/lastDayOfISOWeek/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'lastDayOfISOWeekYear',
            label: 'returns the date with the time set to 00:00:00 and the date set to the last day of an ISO year',
            source: 'src/lastDayOfISOWeekYear/test.ts',
            input: '(fn(new Date(2009, 0  , 1, 16, 0)))',
            run: function (fn) {
                return (fn(new Date(2009, 0, 1, 16, 0)));
            },
            expected: function () {
                return new Date(2010, 0, 3);
            }
        },
        {
            name: 'lastDayOfISOWeekYear',
            label: 'accepts a timestamp',
            source: 'src/lastDayOfISOWeekYear/test.ts',
            input: '(fn(\n      new Date(2005, 0  , 1, 6, 0).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2005, 0, 1, 6, 0).getTime()
                ));
            },
            expected: function () {
                return new Date(2005, 0, 2);
            }
        },
        {
            name: 'lastDayOfISOWeekYear',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/lastDayOfISOWeekYear/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'lastDayOfMonth',
            label: 'returns the date with the time set to 00:00:00 and the date set to the last day of a month',
            source: 'src/lastDayOfMonth/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 8, 30);
            }
        },
        {
            name: 'lastDayOfMonth',
            label: 'works for the February of a leap year',
            source: 'src/lastDayOfMonth/test.ts',
            input: '(fn((new Date(2012, 1  , 11, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2012, 1, 11, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2012, 1, 29);
            }
        },
        {
            name: 'lastDayOfMonth',
            label: 'works for the February of a non-leap year',
            source: 'src/lastDayOfMonth/test.ts',
            input: '(fn((new Date(2014, 1  , 11, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 1, 11, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 1, 28);
            }
        },
        {
            name: 'lastDayOfMonth',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/lastDayOfMonth/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'lastDayOfQuarter',
            label: 'returns the date with the time set to 00:00:00 and the date set to the last day of a quarter',
            source: 'src/lastDayOfQuarter/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 8, 30);
            }
        },
        {
            name: 'lastDayOfQuarter',
            label: 'accepts a timestamp',
            source: 'src/lastDayOfQuarter/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0).getTime())));
            },
            expected: function () {
                return new Date(2014, 8, 30);
            }
        },
        {
            name: 'lastDayOfQuarter',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/lastDayOfQuarter/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'lastDayOfWeek',
            label: 'returns the date with the time set to 00:00:00 and the date set to the last day of a week',
            source: 'src/lastDayOfWeek/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 8, 6);
            }
        },
        {
            name: 'lastDayOfWeek',
            label: 'it returns the last day of a week',
            source: 'src/lastDayOfWeek/test.ts',
            input: '(fn((new Date(2014, 9  , 6)), { weekStartsOn: 3 }))',
            run: function (fn) {
                return (fn((new Date(2014, 9, 6)), { weekStartsOn: 3 }));
            },
            expected: function () {
                return new Date(2014, 9, 7);
            }
        },
        {
            name: 'lastDayOfWeek',
            label: 'handles the week at the end of a year',
            source: 'src/lastDayOfWeek/test.ts',
            input: '(fn((new Date(2014, 11  , 29)), { weekStartsOn: 5 }))',
            run: function (fn) {
                return (fn((new Date(2014, 11, 29)), { weekStartsOn: 5 }));
            },
            expected: function () {
                return new Date(2015, 0, 1);
            }
        },
        {
            name: 'lastDayOfWeek',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/lastDayOfWeek/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'lastDayOfYear',
            label: 'returns the date with the time set to 00:00:00 and the date set to the last day of a year',
            source: 'src/lastDayOfYear/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 11, 31);
            }
        },
        {
            name: 'lastDayOfYear',
            label: 'accepts a timestamp',
            source: 'src/lastDayOfYear/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0).getTime())));
            },
            expected: function () {
                return new Date(2014, 11, 31);
            }
        },
        {
            name: 'lastDayOfYear',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/lastDayOfYear/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'startOfDay',
            label: 'returns the date with the time set to 00:00:00',
            source: 'src/startOfDay/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            legacy: 'startOfDay',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 8, 2, 0, 0, 0, 0);
            }
        },
        {
            name: 'startOfDay',
            label: 'accepts a timestamp',
            source: 'src/startOfDay/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0).getTime())));
            },
            expected: function () {
                return new Date(2014, 8, 2, 0, 0, 0, 0);
            }
        },
        {
            name: 'startOfDay',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/startOfDay/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'startOfDecade',
            label: 'returns the date with the time set to 00:00:00 and the date set to the first day of a year',
            source: 'src/startOfDecade/test.ts',
            input: '(fn((new Date(1953, 3  , 13))))',
            run: function (fn) {
                return (fn((new Date(1953, 3, 13))));
            },
            expected: function () {
                return new Date(1950, 0, 1);
            }
        },
        {
            name: 'startOfDecade',
            label: 'accepts a timestamp',
            source: 'src/startOfDecade/test.ts',
            input: '(fn((new Date(1984, 9  , 14).getTime())))',
            run: function (fn) {
                return (fn((new Date(1984, 9, 14).getTime())));
            },
            expected: function () {
                return new Date(1980, 0, 1);
            }
        },
        {
            name: 'startOfDecade',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/startOfDecade/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'startOfHour',
            label: 'returns the date with the time set to the first millisecond of an hour',
            source: 'src/startOfHour/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55))))',
            legacy: 'startOfHour',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55))));
            },
            expected: function () {
                return new Date(2014, 8, 2, 11);
            }
        },
        {
            name: 'startOfHour',
            label: 'accepts a timestamp',
            source: 'src/startOfHour/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55).getTime())));
            },
            expected: function () {
                return new Date(2014, 8, 2, 11);
            }
        },
        {
            name: 'startOfHour',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/startOfHour/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'startOfISOWeek',
            label: 'returns the date with the time set to 00:00:00 and the date set to the first day of an ISO week',
            source: 'src/startOfISOWeek/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 8, 1);
            }
        },
        {
            name: 'startOfISOWeek',
            label: 'accepts a timestamp',
            source: 'src/startOfISOWeek/test.ts',
            input: '(fn((new Date(2014, 1  , 11, 11, 55, 0).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 1, 11, 11, 55, 0).getTime())));
            },
            expected: function () {
                return new Date(2014, 1, 10);
            }
        },
        {
            name: 'startOfISOWeek',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/startOfISOWeek/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'startOfISOWeekYear',
            label: 'returns the date with the time set to 00:00:00 and the date set to the first day of an ISO year',
            source: 'src/startOfISOWeekYear/test.ts',
            input: '(fn(new Date(2009, 0  , 1, 16, 0)))',
            run: function (fn) {
                return (fn(new Date(2009, 0, 1, 16, 0)));
            },
            expected: function () {
                return new Date(2008, 11, 29, 0, 0, 0, 0);
            }
        },
        {
            name: 'startOfISOWeekYear',
            label: 'accepts a timestamp',
            source: 'src/startOfISOWeekYear/test.ts',
            input: '(fn(\n      new Date(2005, 0  , 1, 6, 0).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2005, 0, 1, 6, 0).getTime()
                ));
            },
            expected: function () {
                return new Date(2003, 11, 29, 0, 0, 0, 0);
            }
        },
        {
            name: 'startOfISOWeekYear',
            label: 'correctly handles years in which 4 January is Sunday',
            source: 'src/startOfISOWeekYear/test.ts',
            input: '(fn(new Date(2009, 6  , 2)))',
            run: function (fn) {
                return (fn(new Date(2009, 6, 2)));
            },
            expected: function () {
                return new Date(2008, 11, 29);
            }
        },
        {
            name: 'startOfISOWeekYear',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/startOfISOWeekYear/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'startOfMinute',
            label: 'returns the date with the time set to the first millisecond of a minute',
            source: 'src/startOfMinute/test.ts',
            input: '(fn((new Date(2014, 11  , 1, 22, 15, 45, 400))))',
            run: function (fn) {
                return (fn((new Date(2014, 11, 1, 22, 15, 45, 400))));
            },
            expected: function () {
                return new Date(2014, 11, 1, 22, 15);
            }
        },
        {
            name: 'startOfMinute',
            label: 'accepts a timestamp',
            source: 'src/startOfMinute/test.ts',
            input: '(fn((new Date(2014, 11  , 1, 22, 15).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 11, 1, 22, 15).getTime())));
            },
            expected: function () {
                return new Date(2014, 11, 1, 22, 15);
            }
        },
        {
            name: 'startOfMinute',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/startOfMinute/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'startOfMonth',
            label: 'returns the date with the time set to 00:00:00 and the date set to the first day of a month',
            source: 'src/startOfMonth/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 8, 1);
            }
        },
        {
            name: 'startOfMonth',
            label: 'accepts a timestamp',
            source: 'src/startOfMonth/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0).getTime())));
            },
            expected: function () {
                return new Date(2014, 8, 1);
            }
        },
        {
            name: 'startOfMonth',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/startOfMonth/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'startOfQuarter',
            label: 'returns the date with the time set to 00:00:00 and the date set to the first day of a quarter',
            source: 'src/startOfQuarter/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 6, 1);
            }
        },
        {
            name: 'startOfQuarter',
            label: 'accepts a timestamp',
            source: 'src/startOfQuarter/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0).getTime())));
            },
            expected: function () {
                return new Date(2014, 6, 1);
            }
        },
        {
            name: 'startOfQuarter',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/startOfQuarter/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'startOfSecond',
            label: 'returns the date with the time set to the first millisecond of a second',
            source: 'src/startOfSecond/test.ts',
            input: '(fn((new Date(2014, 11  , 1, 22, 15, 45, 400))))',
            run: function (fn) {
                return (fn((new Date(2014, 11, 1, 22, 15, 45, 400))));
            },
            expected: function () {
                return new Date(2014, 11, 1, 22, 15, 45);
            }
        },
        {
            name: 'startOfSecond',
            label: 'accepts a timestamp',
            source: 'src/startOfSecond/test.ts',
            input: '(fn((new Date(2014, 11  , 1, 22, 15, 45, 400).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 11, 1, 22, 15, 45, 400).getTime())));
            },
            expected: function () {
                return new Date(2014, 11, 1, 22, 15, 45);
            }
        },
        {
            name: 'startOfSecond',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/startOfSecond/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'startOfToday',
            label: 'returns the current date with the time setted to 00:00:00',
            source: 'src/startOfToday/test.ts',
            input: '(fn())',
            clock: [2014, 8, 25, 14, 30, 45, 500],
            run: function (fn) {
                return (fn());
            },
            expected: function () {
                return new Date(2014, 8, 25);
            }
        },
        {
            name: 'startOfTomorrow',
            label: 'returns the start of tomorrow',
            source: 'src/startOfTomorrow/test.ts',
            input: '(fn())',
            clock: [2014, 8, 25, 14, 30, 45, 500],
            run: function (fn) {
                return (fn());
            },
            expected: function () {
                return new Date(2014, 8, 26);
            }
        },
        {
            name: 'startOfWeek',
            label: 'returns the date with the time set to 00:00:00 and the date set to the first day of a week',
            source: 'src/startOfWeek/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 7, 31);
            }
        },
        {
            name: 'startOfWeek',
            label: 'it returns the start of a week',
            source: 'src/startOfWeek/test.ts',
            input: '(fn((new Date(2014, 9  , 6)), { weekStartsOn: 3 }))',
            run: function (fn) {
                return (fn((new Date(2014, 9, 6)), { weekStartsOn: 3 }));
            },
            expected: function () {
                return new Date(2014, 9, 1);
            }
        },
        {
            name: 'startOfWeek',
            label: 'handles the week at the start of a year',
            source: 'src/startOfWeek/test.ts',
            input: '(fn((new Date(2014, 0  , 1))))',
            run: function (fn) {
                return (fn((new Date(2014, 0, 1))));
            },
            expected: function () {
                return new Date(2013, 11, 29);
            }
        },
        {
            name: 'startOfWeek',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/startOfWeek/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'startOfWeekYear',
            label: 'returns the date with the time set to 00:00:00 and the date set to the first day of a week year',
            source: 'src/startOfWeekYear/test.ts',
            input: '(fn(new Date(2005, 6  , 2)))',
            run: function (fn) {
                return (fn(new Date(2005, 6, 2)));
            },
            expected: function () {
                return new Date(2004, 11, 26, 0, 0, 0, 0);
            }
        },
        {
            name: 'startOfWeekYear',
            label: 'accepts a timestamp',
            source: 'src/startOfWeekYear/test.ts',
            input: '(fn(\n      new Date(2005, 0  , 1, 6, 0).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2005, 0, 1, 6, 0).getTime()
                ));
            },
            expected: function () {
                return new Date(2004, 11, 26, 0, 0, 0, 0);
            }
        },
        {
            name: 'startOfWeekYear',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/startOfWeekYear/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'startOfYear',
            label: 'returns the date with the time set to 00:00:00 and the date set to the first day of a year',
            source: 'src/startOfYear/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0))))',
            legacy: 'startOfYear',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0))));
            },
            expected: function () {
                return new Date(2014, 0, 1, 0, 0, 0, 0);
            }
        },
        {
            name: 'startOfYear',
            label: 'accepts a timestamp',
            source: 'src/startOfYear/test.ts',
            input: '(fn((new Date(2014, 8  , 2, 11, 55, 0).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 8, 2, 11, 55, 0).getTime())));
            },
            expected: function () {
                return new Date(2014, 0, 1, 0, 0, 0, 0);
            }
        },
        {
            name: 'startOfYear',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/startOfYear/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'startOfYesterday',
            label: 'returns the start of yesterday',
            source: 'src/startOfYesterday/test.ts',
            input: '(fn())',
            clock: [2014, 8, 25, 14, 30, 45, 500],
            run: function (fn) {
                return (fn());
            },
            expected: function () {
                return new Date(2014, 8, 24);
            }
        }
    ];
}

module.exports = cases;
