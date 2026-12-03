'use strict';

/**
 * Getter cases from date-fns 2.30.0.
 * Each expected value is the assertion from that function's upstream test.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'getDate',
            label: 'returns the day of the month of the given date',
            source: 'src/getDate/test.ts',
            input: '(fn(new Date(2012, 1  , 29)))',
            run: function (fn) {
                return (fn(new Date(2012, 1, 29)));
            },
            expected: function () {
                return 29;
            }
        },
        {
            name: 'getDate',
            label: 'accepts a timestamp',
            source: 'src/getDate/test.ts',
            input: '(fn(new Date(2014, 11  , 31).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 11, 31).getTime()));
            },
            expected: function () {
                return 31;
            }
        },
        {
            name: 'getDate',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getDate/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getDay',
            label: 'returns the day of the week of the given date',
            source: 'src/getDay/test.ts',
            input: '(fn(new Date(2012, 1  , 29)))',
            run: function (fn) {
                return (fn(new Date(2012, 1, 29)));
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'getDay',
            label: 'accepts a timestamp',
            source: 'src/getDay/test.ts',
            input: '(fn(new Date(2014, 5  , 1).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 5, 1).getTime()));
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'getDay',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getDay/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getDayOfYear',
            label: 'returns the day of the year of the given date',
            source: 'src/getDayOfYear/test.ts',
            input: '(fn(new Date(2014, 6  , 2)))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 2)));
            },
            expected: function () {
                return 183;
            }
        },
        {
            name: 'getDayOfYear',
            label: 'accepts a timestamp',
            source: 'src/getDayOfYear/test.ts',
            input: '(fn(new Date(2014, 0  , 2).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 0, 2).getTime()));
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'getDayOfYear',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getDayOfYear/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getDaysInMonth',
            label: 'returns the number of days in the month of the given date',
            source: 'src/getDaysInMonth/test.ts',
            input: '(fn(new Date(2100, 1  , 11)))',
            run: function (fn) {
                return (fn(new Date(2100, 1, 11)));
            },
            expected: function () {
                return 28;
            }
        },
        {
            name: 'getDaysInMonth',
            label: 'accepts a timestamp',
            source: 'src/getDaysInMonth/test.ts',
            input: '(fn((new Date(2014, 6  , 2).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 6, 2).getTime())));
            },
            expected: function () {
                return 31;
            }
        },
        {
            name: 'getDaysInMonth',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getDaysInMonth/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getDaysInYear',
            label: 'returns the number of days in the year of the given date',
            source: 'src/getDaysInYear/test.ts',
            input: '(fn(new Date(2014, 6  , 2)))',
            legacy: 'getDaysInYear',
            run: function (fn) {
                return (fn(new Date(2014, 6, 2)));
            },
            expected: function () {
                return 365;
            }
        },
        {
            name: 'getDaysInYear',
            label: 'works for the years divisible by 400',
            source: 'src/getDaysInYear/test.ts',
            input: '(fn(new Date(2000, 6  , 2)))',
            run: function (fn) {
                return (fn(new Date(2000, 6, 2)));
            },
            expected: function () {
                return 366;
            }
        },
        {
            name: 'getDaysInYear',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getDaysInYear/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getDaysInYear',
            label: 'works for the years divisible by 100 but not by 400',
            source: 'src/getDaysInYear/test.ts',
            input: '(fn(new Date(2100, 6  , 2)))',
            run: function (fn) {
                return (fn(new Date(2100, 6, 2)));
            },
            expected: function () {
                return 365;
            }
        },
        {
            name: 'getDecade',
            label: 'returns the decade for a the given date',
            source: 'src/getDecade/test.ts',
            input: '(fn(new Date(1971, 10  , 8)))',
            run: function (fn) {
                return (fn(new Date(1971, 10, 8)));
            },
            expected: function () {
                return 1970;
            }
        },
        {
            name: 'getDecade',
            label: 'accepts a timestamp',
            source: 'src/getDecade/test.ts',
            input: '(fn(new Date(1969, 6  , 20).getTime()))',
            run: function (fn) {
                return (fn(new Date(1969, 6, 20).getTime()));
            },
            expected: function () {
                return 1960;
            }
        },
        {
            name: 'getDecade',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getDecade/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getHours',
            label: 'returns the hours of the given date',
            source: 'src/getHours/test.ts',
            input: '(fn(new Date(2012, 1  , 29, 11, 45)))',
            run: function (fn) {
                return (fn(new Date(2012, 1, 29, 11, 45)));
            },
            expected: function () {
                return 11;
            }
        },
        {
            name: 'getHours',
            label: 'accepts a timestamp',
            source: 'src/getHours/test.ts',
            input: '(fn(new Date(2014, 3  , 2, 23, 30).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 3, 2, 23, 30).getTime()));
            },
            expected: function () {
                return 23;
            }
        },
        {
            name: 'getHours',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getHours/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getISODay',
            label: 'returns the day of the ISO week of the given date',
            source: 'src/getISODay/test.ts',
            input: '(fn(new Date(2012, 1  , 29)))',
            run: function (fn) {
                return (fn(new Date(2012, 1, 29)));
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'getISODay',
            label: 'accepts a timestamp',
            source: 'src/getISODay/test.ts',
            input: '(fn(new Date(2014, 5  , 1).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 5, 1).getTime()));
            },
            expected: function () {
                return 7;
            }
        },
        {
            name: 'getISODay',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getISODay/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getISOWeek',
            label: 'returns the ISO week of the given date',
            source: 'src/getISOWeek/test.ts',
            input: '(fn(new Date(2005, 0  , 2)))',
            run: function (fn) {
                return (fn(new Date(2005, 0, 2)));
            },
            expected: function () {
                return 53;
            }
        },
        {
            name: 'getISOWeek',
            label: 'returns the ISO week at 1 May 2016',
            source: 'src/getISOWeek/test.ts',
            input: '(fn(new Date(2016, 4  , 1)))',
            run: function (fn) {
                return (fn(new Date(2016, 4, 1)));
            },
            expected: function () {
                return 17;
            }
        },
        {
            name: 'getISOWeek',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getISOWeek/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getISOWeekYear',
            label: 'returns the ISO week-numbering year of the given date',
            source: 'src/getISOWeekYear/test.ts',
            input: '(fn(new Date(2007, 11  , 31)))',
            run: function (fn) {
                return (fn(new Date(2007, 11, 31)));
            },
            expected: function () {
                return 2008;
            }
        },
        {
            name: 'getISOWeekYear',
            label: 'accepts a timestamp',
            source: 'src/getISOWeekYear/test.ts',
            input: '(fn(new Date(2005, 0  , 1).getTime()))',
            run: function (fn) {
                return (fn(new Date(2005, 0, 1).getTime()));
            },
            expected: function () {
                return 2004;
            }
        },
        {
            name: 'getISOWeekYear',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getISOWeekYear/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getISOWeeksInYear',
            label: 'returns the number of ISO weeks in the ISO week-numbering year of the given date',
            source: 'src/getISOWeeksInYear/test.ts',
            input: '(fn(new Date(2015, 1  , 11)))',
            run: function (fn) {
                return (fn(new Date(2015, 1, 11)));
            },
            expected: function () {
                return 53;
            }
        },
        {
            name: 'getISOWeeksInYear',
            label: 'accepts a timestamp',
            source: 'src/getISOWeeksInYear/test.ts',
            input: '(fn((new Date(2003, 11  , 30).getTime())))',
            run: function (fn) {
                return (fn((new Date(2003, 11, 30).getTime())));
            },
            expected: function () {
                return 53;
            }
        },
        {
            name: 'getISOWeeksInYear',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getISOWeeksInYear/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getMilliseconds',
            label: 'returns the milliseconds of the given date',
            source: 'src/getMilliseconds/test.ts',
            input: '(fn(\n      new Date(2012, 1  , 29, 11, 45, 5, 123)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2012, 1, 29, 11, 45, 5, 123)
                ));
            },
            expected: function () {
                return 123;
            }
        },
        {
            name: 'getMilliseconds',
            label: 'accepts a timestamp',
            source: 'src/getMilliseconds/test.ts',
            input: '(fn(\n      new Date(2014, 3  , 2, 23, 30, 42, 500).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 3, 2, 23, 30, 42, 500).getTime()
                ));
            },
            expected: function () {
                return 500;
            }
        },
        {
            name: 'getMilliseconds',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getMilliseconds/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getMinutes',
            label: 'returns the minutes of the given date',
            source: 'src/getMinutes/test.ts',
            input: '(fn(new Date(2012, 1  , 29, 11, 45, 5)))',
            run: function (fn) {
                return (fn(new Date(2012, 1, 29, 11, 45, 5)));
            },
            expected: function () {
                return 45;
            }
        },
        {
            name: 'getMinutes',
            label: 'accepts a timestamp',
            source: 'src/getMinutes/test.ts',
            input: '(fn(new Date(2014, 3  , 2, 23, 30).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 3, 2, 23, 30).getTime()));
            },
            expected: function () {
                return 30;
            }
        },
        {
            name: 'getMinutes',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getMinutes/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getMonth',
            label: 'returns the month of the given date',
            source: 'src/getMonth/test.ts',
            input: '(fn(new Date(2012, 1  , 29)))',
            run: function (fn) {
                return (fn(new Date(2012, 1, 29)));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'getMonth',
            label: 'accepts a timestamp',
            source: 'src/getMonth/test.ts',
            input: '(fn(new Date(2014, 3  , 2).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 3, 2).getTime()));
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'getMonth',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getMonth/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getOverlappingDaysInIntervals',
            label: 'returns 0 for a valid non overlapping interval before another interval',
            source: 'src/getOverlappingDaysInIntervals/test.ts',
            input: '(fn(\n        { start: (new Date(2016, 10, 10, 13, 0, 0)), end: (new Date(2016, 11, 3, 15, 0, 0)) },\n        { start: (new Date(2016, 9, 25)), end: (new Date(2016, 10, 9)) }\n      ))',
            run: function (fn) {
                return (fn(
                    { start: (new Date(2016, 10, 10, 13, 0, 0)), end: (new Date(2016, 11, 3, 15, 0, 0)) },
                    { start: (new Date(2016, 9, 25)), end: (new Date(2016, 10, 9)) }
                ));
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'getOverlappingDaysInIntervals',
            label: 'rounds up the result to include each started overlapping day',
            source: 'src/getOverlappingDaysInIntervals/test.ts',
            input: '(fn(\n        { start: (new Date(2016, 10, 10, 13, 0, 0)), end: (new Date(2016, 11, 3, 15, 0, 0)) },\n        { start: (new Date(2016, 10, 14, 9, 0, 0)), end: (new Date(2016, 10, 15, 18, 0, 0)) }\n      ))',
            run: function (fn) {
                return (fn(
                    { start: (new Date(2016, 10, 10, 13, 0, 0)), end: (new Date(2016, 11, 3, 15, 0, 0)) },
                    { start: (new Date(2016, 10, 14, 9, 0, 0)), end: (new Date(2016, 10, 15, 18, 0, 0)) }
                ));
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'getOverlappingDaysInIntervals',
            label: 'accepts a timestamp',
            source: 'src/getOverlappingDaysInIntervals/test.ts',
            input: '(fn(\n      { start: (new Date(2016, 10, 10, 13, 0, 0).getTime()), end: (new Date(2016, 11, 3, 15, 0, 0).getTime()) },\n      { start: (new Date(2016, 10, 5).getTime()), end: (new Date(2016, 10, 14).getTime()) }\n    ))',
            run: function (fn) {
                return (fn(
                    { start: (new Date(2016, 10, 10, 13, 0, 0).getTime()), end: (new Date(2016, 11, 3, 15, 0, 0).getTime()) },
                    { start: (new Date(2016, 10, 5).getTime()), end: (new Date(2016, 10, 14).getTime()) }
                ));
            },
            expected: function () {
                return 4;
            }
        },
        {
            name: 'getOverlappingDaysInIntervals',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/getOverlappingDaysInIntervals/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'getQuarter',
            label: 'returns the quarter of the given date',
            source: 'src/getQuarter/test.ts',
            input: '(fn(new Date(2014, 6  , 2)))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 2)));
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'getQuarter',
            label: 'accepts a timestamp',
            source: 'src/getQuarter/test.ts',
            input: '(fn(new Date(2014, 3  , 2).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 3, 2).getTime()));
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'getQuarter',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getQuarter/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getSeconds',
            label: 'returns the seconds of the given date',
            source: 'src/getSeconds/test.ts',
            input: '(fn(new Date(2012, 1  , 29, 11, 45, 5, 123)))',
            run: function (fn) {
                return (fn(new Date(2012, 1, 29, 11, 45, 5, 123)));
            },
            expected: function () {
                return 5;
            }
        },
        {
            name: 'getSeconds',
            label: 'accepts a timestamp',
            source: 'src/getSeconds/test.ts',
            input: '(fn(\n      new Date(2014, 3  , 2, 23, 30, 42).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 3, 2, 23, 30, 42).getTime()
                ));
            },
            expected: function () {
                return 42;
            }
        },
        {
            name: 'getSeconds',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getSeconds/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getTime',
            label: 'returns the timestamp of the given date',
            source: 'src/getTime/test.ts',
            input: '(fn(new Date((1483228800000))))',
            run: function (fn) {
                return (fn(new Date((1483228800000))));
            },
            expected: function () {
                return (1483228800000);
            }
        },
        {
            name: 'getTime',
            label: 'accepts a timestamp (and returns it unchanged)',
            source: 'src/getTime/test.ts',
            input: '(fn((804643200000)))',
            run: function (fn) {
                return (fn((804643200000)));
            },
            expected: function () {
                return (804643200000);
            }
        },
        {
            name: 'getTime',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getTime/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getUnixTime',
            label: 'returns the timestamp of the given date',
            source: 'src/getUnixTime/test.ts',
            input: '(fn(new Date((1483228800000))))',
            run: function (fn) {
                return (fn(new Date((1483228800000))));
            },
            expected: function () {
                return Math.floor((1483228800000) / 1000);
            }
        },
        {
            name: 'getUnixTime',
            label: 'accepts a timestamp (and returns it unchanged)',
            source: 'src/getUnixTime/test.ts',
            input: '(fn((804643200000)))',
            run: function (fn) {
                return (fn((804643200000)));
            },
            expected: function () {
                return Math.floor((804643200000) / 1000);
            }
        },
        {
            name: 'getUnixTime',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getUnixTime/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getWeek',
            label: 'returns the local week of year of the given date',
            source: 'src/getWeek/test.ts',
            input: '(fn(new Date(2005, 0  , 2)))',
            run: function (fn) {
                return (fn(new Date(2005, 0, 2)));
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'getWeek',
            label: 'accepts a timestamp',
            source: 'src/getWeek/test.ts',
            input: '(fn(new Date(2008, 11  , 29).getTime()))',
            run: function (fn) {
                return (fn(new Date(2008, 11, 29).getTime()));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'getWeek',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getWeek/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getWeekOfMonth',
            label: 'returns the week of the month of the given date',
            source: 'src/getWeekOfMonth/test.ts',
            input: '(fn(new Date(2017, 10  , 15)))',
            run: function (fn) {
                return (fn(new Date(2017, 10, 15)));
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'getWeekOfMonth',
            label: 'allows to specify which day is the first day of the week',
            source: 'src/getWeekOfMonth/test.ts',
            input: '(fn(new Date(2017, 9  , 1), {\n      weekStartsOn: 1\n    }))',
            run: function (fn) {
                return (fn(new Date(2017, 9, 1), {
                    weekStartsOn: 1
                }));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'getWeekOfMonth',
            label: 'returns the week of the month of the given date, when the given date is sunday',
            source: 'src/getWeekOfMonth/test.ts',
            input: '(fn(new Date(2019, 4  , 5), {\n      weekStartsOn: 1\n    }))',
            run: function (fn) {
                return (fn(new Date(2019, 4, 5), {
                    weekStartsOn: 1
                }));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'getWeekOfMonth',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getWeekOfMonth/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getWeekYear',
            label: 'returns the local week-numbering year of the given date',
            source: 'src/getWeekYear/test.ts',
            input: '(fn(new Date(2004, 11  , 26)))',
            run: function (fn) {
                return (fn(new Date(2004, 11, 26)));
            },
            expected: function () {
                return 2005;
            }
        },
        {
            name: 'getWeekYear',
            label: 'accepts a timestamp',
            source: 'src/getWeekYear/test.ts',
            input: '(fn(new Date(2000, 11  , 30).getTime()))',
            run: function (fn) {
                return (fn(new Date(2000, 11, 30).getTime()));
            },
            expected: function () {
                return 2000;
            }
        },
        {
            name: 'getWeekYear',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getWeekYear/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getWeeksInMonth',
            label: 'returns the number of calendar weeks the month in the given date spans',
            source: 'src/getWeeksInMonth/test.ts',
            input: '(fn(new Date(2015, 1  , 8, 18, 0)))',
            run: function (fn) {
                return (fn(new Date(2015, 1, 8, 18, 0)));
            },
            expected: function () {
                return 4;
            }
        },
        {
            name: 'getWeeksInMonth',
            label: 'accepts timestamps',
            source: 'src/getWeeksInMonth/test.ts',
            input: '(fn(\n      new Date(2017, 3  , 8, 18, 0).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2017, 3, 8, 18, 0).getTime()
                ));
            },
            expected: function () {
                return 6;
            }
        },
        {
            name: 'getWeeksInMonth',
            label: 'returns NaN if the date is `Invalid Date`',
            source: 'src/getWeeksInMonth/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'getYear',
            label: 'returns the year of the given date',
            source: 'src/getYear/test.ts',
            input: '(fn(new Date(2014, 6  , 2)))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 2)));
            },
            expected: function () {
                return 2014;
            }
        },
        {
            name: 'getYear',
            label: 'accepts a timestamp',
            source: 'src/getYear/test.ts',
            input: '(fn(new Date(2000, 3  , 2).getTime()))',
            run: function (fn) {
                return (fn(new Date(2000, 3, 2).getTime()));
            },
            expected: function () {
                return 2000;
            }
        },
        {
            name: 'getYear',
            label: 'returns NaN if the given date is invalid',
            source: 'src/getYear/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        }
    ];
}

module.exports = cases;
