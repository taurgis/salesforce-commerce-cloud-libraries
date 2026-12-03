'use strict';

/**
 * Difference cases from date-fns 2.30.0.
 * Each expected value is the assertion from that function's upstream test.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'differenceInBusinessDays',
            label: 'returns the number of business days between the given dates, excluding weekends',
            source: 'src/differenceInBusinessDays/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 18),\n      new Date(2014, 0  , 10)\n    ))',
            legacy: 'differenceInBusinessDays',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 18),
                    new Date(2014, 0, 10)
                ));
            },
            expected: function () {
                return 135;
            }
        },
        {
            name: 'differenceInBusinessDays',
            label: 'the difference is less than a day, but the given dates are in different calendar days',
            source: 'src/differenceInBusinessDays/test.ts',
            input: '(fn(\n        new Date(2014, 8  , 5, 0, 0),\n        new Date(2014, 8  , 4, 23, 59)\n      ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 5, 0, 0),
                    new Date(2014, 8, 4, 23, 59)
                ));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'differenceInBusinessDays',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInBusinessDays/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInBusinessDays',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInBusinessDays/test.ts',
            input: '(fn(\n      new Date(2014, 0  , 10),\n      new Date(2014, 6  , 20)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 0, 10),
                    new Date(2014, 6, 20)
                ));
            },
            expected: function () {
                return -135;
            }
        },
        {
            name: 'differenceInBusinessDays',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInBusinessDays/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInCalendarDays',
            label: 'returns the number of calendar days between the given dates',
            source: 'src/differenceInCalendarDays/test.ts',
            input: '(fn(\n      new Date(2012, 6  , 2, 18, 0),\n      new Date(2011, 6  , 2, 6, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2012, 6, 2, 18, 0),
                    new Date(2011, 6, 2, 6, 0)
                ));
            },
            expected: function () {
                return 366;
            }
        },
        {
            name: 'differenceInCalendarDays',
            label: 'the time values of the given the given dates are the same',
            source: 'src/differenceInCalendarDays/test.ts',
            input: '(fn(\n        new Date(2014, 8  , 6, 0, 0),\n        new Date(2014, 8  , 5, 0, 0)\n      ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 6, 0, 0),
                    new Date(2014, 8, 5, 0, 0)
                ));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'differenceInCalendarDays',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInCalendarDays/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInCalendarDays',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInCalendarDays/test.ts',
            input: '(fn(\n      new Date(2011, 6  , 2, 6, 0),\n      new Date(2012, 6  , 2, 18, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2011, 6, 2, 6, 0),
                    new Date(2012, 6, 2, 18, 0)
                ));
            },
            expected: function () {
                return -366;
            }
        },
        {
            name: 'differenceInCalendarDays',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInCalendarDays/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInCalendarISOWeekYears',
            label: 'returns the number of calendar ISO week-numbering years between the given dates',
            source: 'src/differenceInCalendarISOWeekYears/test.ts',
            input: '(fn(\n      new Date(2012, 6  , 2, 18, 0),\n      new Date(2011, 6  , 2, 6, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2012, 6, 2, 18, 0),
                    new Date(2011, 6, 2, 6, 0)
                ));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'differenceInCalendarISOWeekYears',
            label: 'the ISO weeks and weekdays of the given dates are the same',
            source: 'src/differenceInCalendarISOWeekYears/test.ts',
            input: '(fn(\n        new Date(2013, 11  , 30),\n        new Date(2012, 0  , 2)\n      ))',
            run: function (fn) {
                return (fn(
                    new Date(2013, 11, 30),
                    new Date(2012, 0, 2)
                ));
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'differenceInCalendarISOWeekYears',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInCalendarISOWeekYears/test.ts',
            input: '(fn(\n      new Date(NaN),\n      new Date(NaN)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(NaN),
                    new Date(NaN)
                ));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInCalendarISOWeekYears',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInCalendarISOWeekYears/test.ts',
            input: '(fn(\n      new Date(2011, 6  , 2, 6, 0),\n      new Date(2012, 6  , 2, 18, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2011, 6, 2, 6, 0),
                    new Date(2012, 6, 2, 18, 0)
                ));
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'differenceInCalendarISOWeekYears',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInCalendarISOWeekYears/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInCalendarISOWeeks',
            label: 'returns the number of calendar ISO weeks between the given dates',
            source: 'src/differenceInCalendarISOWeeks/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 8, 18, 0),\n      new Date(2014, 5  , 29, 6, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 8, 18, 0),
                    new Date(2014, 5, 29, 6, 0)
                ));
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'differenceInCalendarISOWeeks',
            label: 'the days of weeks of the given dates are the same',
            source: 'src/differenceInCalendarISOWeeks/test.ts',
            input: '(fn(\n        new Date(2014, 6  , 9),\n        new Date(2014, 6  , 2)\n      ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 9),
                    new Date(2014, 6, 2)
                ));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'differenceInCalendarISOWeeks',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInCalendarISOWeeks/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInCalendarISOWeeks',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInCalendarISOWeeks/test.ts',
            input: '(fn(\n      new Date(2014, 5  , 29, 6, 0),\n      new Date(2014, 6  , 8, 18, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 5, 29, 6, 0),
                    new Date(2014, 6, 8, 18, 0)
                ));
            },
            expected: function () {
                return -2;
            }
        },
        {
            name: 'differenceInCalendarISOWeeks',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInCalendarISOWeeks/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInCalendarMonths',
            label: 'returns the number of calendar months between the given dates',
            source: 'src/differenceInCalendarMonths/test.ts',
            input: '(fn(\n      new Date(2012, 6  , 2, 18, 0),\n      new Date(2011, 6  , 2, 6, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2012, 6, 2, 18, 0),
                    new Date(2011, 6, 2, 6, 0)
                ));
            },
            expected: function () {
                return 12;
            }
        },
        {
            name: 'differenceInCalendarMonths',
            label: 'the days of months of the given dates are the same',
            source: 'src/differenceInCalendarMonths/test.ts',
            input: '(fn(\n        new Date(2014, 8  , 6),\n        new Date(2014, 7  , 6)\n      ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 6),
                    new Date(2014, 7, 6)
                ));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'differenceInCalendarMonths',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInCalendarMonths/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInCalendarMonths',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInCalendarMonths/test.ts',
            input: '(fn(\n      new Date(2011, 6  , 2, 6, 0),\n      new Date(2012, 6  , 2, 18, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2011, 6, 2, 6, 0),
                    new Date(2012, 6, 2, 18, 0)
                ));
            },
            expected: function () {
                return -12;
            }
        },
        {
            name: 'differenceInCalendarMonths',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInCalendarMonths/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInCalendarQuarters',
            label: 'returns the number of calendar quarters between the given dates',
            source: 'src/differenceInCalendarQuarters/test.ts',
            input: '(fn(\n      new Date(2012, 6  , 2, 18, 0),\n      new Date(2011, 6  , 2, 6, 0)\n    ))',
            legacy: 'differenceInCalendarQuarters',
            run: function (fn) {
                return (fn(
                    new Date(2012, 6, 2, 18, 0),
                    new Date(2011, 6, 2, 6, 0)
                ));
            },
            expected: function () {
                return 4;
            }
        },
        {
            name: 'differenceInCalendarQuarters',
            label: 'the days of months of the given dates are the same',
            source: 'src/differenceInCalendarQuarters/test.ts',
            input: '(fn(\n        new Date(2014, 3  , 6),\n        new Date(2014, 0  , 6)\n      ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 3, 6),
                    new Date(2014, 0, 6)
                ));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'differenceInCalendarQuarters',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInCalendarQuarters/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInCalendarQuarters',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInCalendarQuarters/test.ts',
            input: '(fn(\n      new Date(2011, 6  , 2, 6, 0),\n      new Date(2012, 6  , 2, 18, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2011, 6, 2, 6, 0),
                    new Date(2012, 6, 2, 18, 0)
                ));
            },
            expected: function () {
                return -4;
            }
        },
        {
            name: 'differenceInCalendarQuarters',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInCalendarQuarters/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInCalendarWeeks',
            label: 'returns the number of calendar weeks between the given dates',
            source: 'src/differenceInCalendarWeeks/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 8, 18, 0),\n      new Date(2014, 5  , 29, 6, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 8, 18, 0),
                    new Date(2014, 5, 29, 6, 0)
                ));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'differenceInCalendarWeeks',
            label: 'the same for the swapped dates',
            source: 'src/differenceInCalendarWeeks/test.ts',
            input: '(fn(\n        new Date(2014, 6  , 5),\n        new Date(2014, 6  , 6)\n      ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 5),
                    new Date(2014, 6, 6)
                ));
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'differenceInCalendarWeeks',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInCalendarWeeks/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInCalendarWeeks',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInCalendarWeeks/test.ts',
            input: '(fn(\n      new Date(2014, 5  , 29, 6, 0),\n      new Date(2014, 6  , 8, 18, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 5, 29, 6, 0),
                    new Date(2014, 6, 8, 18, 0)
                ));
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'differenceInCalendarWeeks',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInCalendarWeeks/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInCalendarYears',
            label: 'returns the number of calendar years between the given dates',
            source: 'src/differenceInCalendarYears/test.ts',
            input: '(fn(\n      new Date(2012, 6  , 2, 18, 0),\n      new Date(2011, 6  , 2, 6, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2012, 6, 2, 18, 0),
                    new Date(2011, 6, 2, 6, 0)
                ));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'differenceInCalendarYears',
            label: 'the days and months of the given dates are the same',
            source: 'src/differenceInCalendarYears/test.ts',
            input: '(fn(\n        new Date(2014, 8  , 5),\n        new Date(2012, 8  , 5)\n      ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 5),
                    new Date(2012, 8, 5)
                ));
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'differenceInCalendarYears',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInCalendarYears/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInCalendarYears',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInCalendarYears/test.ts',
            input: '(fn(\n      new Date(2011, 6  , 2, 6, 0),\n      new Date(2012, 6  , 2, 18, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2011, 6, 2, 6, 0),
                    new Date(2012, 6, 2, 18, 0)
                ));
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'differenceInCalendarYears',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInCalendarYears/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInDays',
            label: 'returns the number of full days between the given dates',
            source: 'src/differenceInDays/test.ts',
            input: '(fn(\n      new Date(2012, 6  , 2, 18, 0),\n      new Date(2011, 6  , 2, 6, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2012, 6, 2, 18, 0),
                    new Date(2011, 6, 2, 6, 0)
                ));
            },
            expected: function () {
                return 366;
            }
        },
        {
            name: 'differenceInDays',
            label: 'the time values of the given dates are the same',
            source: 'src/differenceInDays/test.ts',
            input: '(fn(\n        new Date(2014, 8  , 6, 0, 0),\n        new Date(2014, 8  , 5, 0, 0)\n      ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 6, 0, 0),
                    new Date(2014, 8, 5, 0, 0)
                ));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'differenceInDays',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInDays/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInDays',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInDays/test.ts',
            input: '(fn(\n      new Date(2011, 6  , 2, 6, 0),\n      new Date(2012, 6  , 2, 18, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2011, 6, 2, 6, 0),
                    new Date(2012, 6, 2, 18, 0)
                ));
            },
            expected: function () {
                return -366;
            }
        },
        {
            name: 'differenceInDays',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInDays/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInHours',
            label: 'returns the number of hours between the given dates with `trunc`  default rounding method',
            source: 'src/differenceInHours/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 2, 6, 0, 29),\n      new Date(2014, 6  , 2, 20, 0, 28.973)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 2, 6, 0, 29),
                    new Date(2014, 6, 2, 20, 0, 28.973)
                ));
            },
            expected: function () {
                return -13;
            }
        },
        {
            name: 'differenceInHours',
            label: 'accepts timestamps',
            source: 'src/differenceInHours/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 5, 18, 0).getTime(),\n      new Date(2014, 8  , 5, 6, 0).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 5, 18, 0).getTime(),
                    new Date(2014, 8, 5, 6, 0).getTime()
                ));
            },
            expected: function () {
                return 12;
            }
        },
        {
            name: 'differenceInHours',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInHours/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInHours',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInHours/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 2, 6, 0),\n      new Date(2014, 6  , 2, 20, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 2, 6, 0),
                    new Date(2014, 6, 2, 20, 0)
                ));
            },
            expected: function () {
                return -14;
            }
        },
        {
            name: 'differenceInHours',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInHours/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInISOWeekYears',
            label: 'returns the number of full ISO week-numbering years between the given dates',
            source: 'src/differenceInISOWeekYears/test.ts',
            input: '(fn(\n      new Date(2012, 6  , 2, 18, 0),\n      new Date(2011, 6  , 2, 6, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2012, 6, 2, 18, 0),
                    new Date(2011, 6, 2, 6, 0)
                ));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'differenceInISOWeekYears',
            label: 'the ISO weeks and weekdays of the given dates are the same',
            source: 'src/differenceInISOWeekYears/test.ts',
            input: '(fn(\n        new Date(2013, 11  , 30),\n        new Date(2012, 0  , 2)\n      ))',
            run: function (fn) {
                return (fn(
                    new Date(2013, 11, 30),
                    new Date(2012, 0, 2)
                ));
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'differenceInISOWeekYears',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInISOWeekYears/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInISOWeekYears',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInISOWeekYears/test.ts',
            input: '(fn(\n      new Date(2011, 6  , 2, 6, 0),\n      new Date(2012, 6  , 2, 18, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2011, 6, 2, 6, 0),
                    new Date(2012, 6, 2, 18, 0)
                ));
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'differenceInISOWeekYears',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInISOWeekYears/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInMilliseconds',
            label: 'returns the number of milliseconds between the given dates',
            source: 'src/differenceInMilliseconds/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 2, 12, 30, 20, 700),\n      new Date(2014, 6  , 2, 12, 30, 20, 600)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 2, 12, 30, 20, 700),
                    new Date(2014, 6, 2, 12, 30, 20, 600)
                ));
            },
            expected: function () {
                return 100;
            }
        },
        {
            name: 'differenceInMilliseconds',
            label: 'returns NaN if the first date is `Invalid Date`',
            source: 'src/differenceInMilliseconds/test.ts',
            input: '(fn(\n      new Date(NaN),\n      new Date(2017, 0  , 1)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(NaN),
                    new Date(2017, 0, 1)
                ));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInMilliseconds',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInMilliseconds/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInMilliseconds',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInMilliseconds/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 2, 12, 30, 20, 600),\n      new Date(2014, 6  , 2, 12, 30, 20, 700)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 2, 12, 30, 20, 600),
                    new Date(2014, 6, 2, 12, 30, 20, 700)
                ));
            },
            expected: function () {
                return -100;
            }
        },
        {
            name: 'differenceInMilliseconds',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInMilliseconds/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInMinutes',
            label: 'returns the number of minutes between the given dates',
            source: 'src/differenceInMinutes/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 2, 12, 20),\n      new Date(2014, 6  , 2, 12, 6)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 2, 12, 20),
                    new Date(2014, 6, 2, 12, 6)
                ));
            },
            expected: function () {
                return 14;
            }
        },
        {
            name: 'differenceInMinutes',
            label: 'accepts timestamps',
            source: 'src/differenceInMinutes/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 5, 18, 45).getTime(),\n      new Date(2014, 8  , 5, 18, 15).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 5, 18, 45).getTime(),
                    new Date(2014, 8, 5, 18, 15).getTime()
                ));
            },
            expected: function () {
                return 30;
            }
        },
        {
            name: 'differenceInMinutes',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInMinutes/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInMinutes',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInMinutes/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 2, 12, 6),\n      new Date(2014, 6  , 2, 12, 20)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 2, 12, 6),
                    new Date(2014, 6, 2, 12, 20)
                ));
            },
            expected: function () {
                return -14;
            }
        },
        {
            name: 'differenceInMinutes',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInMinutes/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInMonths',
            label: 'returns the number of full months between the given dates',
            source: 'src/differenceInMonths/test.ts',
            input: '(fn(\n      new Date(2012, 6  , 2, 18, 0),\n      new Date(2011, 6  , 2, 6, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2012, 6, 2, 18, 0),
                    new Date(2011, 6, 2, 6, 0)
                ));
            },
            expected: function () {
                return 12;
            }
        },
        {
            name: 'differenceInMonths',
            label: 'the same for the swapped dates',
            source: 'src/differenceInMonths/test.ts',
            input: '(fn(\n        new Date(2014, 6  , 31),\n        new Date(2014, 7  , 1)\n      ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 31),
                    new Date(2014, 7, 1)
                ));
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'differenceInMonths',
            label: 'returns the number of full months between the given dates - end of Feb',
            source: 'src/differenceInMonths/test.ts',
            input: 'fn(\n          new Date(2012, 1  , 28, 9, 0, 0),\n          new Date(2012, 1  , 28, 10, 0, 0)\n        )',
            run: function (fn) {
                return fn(
                    new Date(2012, 1, 28, 9, 0, 0),
                    new Date(2012, 1, 28, 10, 0, 0)
                );
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'differenceInMonths',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInMonths/test.ts',
            input: '(fn(\n      new Date(2011, 6  , 2, 6, 0),\n      new Date(2012, 6  , 2, 18, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2011, 6, 2, 6, 0),
                    new Date(2012, 6, 2, 18, 0)
                ));
            },
            expected: function () {
                return -12;
            }
        },
        {
            name: 'differenceInMonths',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInMonths/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInQuarters',
            label: 'returns the number of full quarters between the given dates  with `trunc`  default rounding method',
            source: 'src/differenceInQuarters/test.ts',
            input: '(fn(\n      new Date(2012, 6  , 2, 5, 0),\n      new Date(2011, 6  , 2, 6, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2012, 6, 2, 5, 0),
                    new Date(2011, 6, 2, 6, 0)
                ));
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'differenceInQuarters',
            label: 'accepts timestamps',
            source: 'src/differenceInQuarters/test.ts',
            input: '(fn(\n      new Date(2014, 9  , 2).getTime(),\n      new Date(2010, 6  , 2).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 9, 2).getTime(),
                    new Date(2010, 6, 2).getTime()
                ));
            },
            expected: function () {
                return 17;
            }
        },
        {
            name: 'differenceInQuarters',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInQuarters/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInQuarters',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInQuarters/test.ts',
            input: '(fn(\n      new Date(2011, 6  , 2, 6, 0),\n      new Date(2012, 6  , 2, 18, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2011, 6, 2, 6, 0),
                    new Date(2012, 6, 2, 18, 0)
                ));
            },
            expected: function () {
                return -4;
            }
        },
        {
            name: 'differenceInQuarters',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInQuarters/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInSeconds',
            label: 'returns the number of seconds between the given dates with `trunc`  default rounding method',
            source: 'src/differenceInSeconds/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 2, 12, 30, 6, 29),\n      new Date(2014, 6  , 2, 12, 30, 20, 28.777)\n    ))',
            legacy: 'differenceInSeconds',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 2, 12, 30, 6, 29),
                    new Date(2014, 6, 2, 12, 30, 20, 28.777)
                ));
            },
            expected: function () {
                return -13;
            }
        },
        {
            name: 'differenceInSeconds',
            label: 'accepts timestamps',
            source: 'src/differenceInSeconds/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 5, 18, 30, 45).getTime(),\n      new Date(2014, 8  , 5, 18, 30, 15).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 5, 18, 30, 45).getTime(),
                    new Date(2014, 8, 5, 18, 30, 15).getTime()
                ));
            },
            expected: function () {
                return 30;
            }
        },
        {
            name: 'differenceInSeconds',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInSeconds/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInSeconds',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInSeconds/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 2, 12, 30, 6),\n      new Date(2014, 6  , 2, 12, 30, 20)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 2, 12, 30, 6),
                    new Date(2014, 6, 2, 12, 30, 20)
                ));
            },
            expected: function () {
                return -14;
            }
        },
        {
            name: 'differenceInSeconds',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInSeconds/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInWeeks',
            label: 'returns the number of full weeks between the given dates',
            source: 'src/differenceInWeeks/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 8, 18, 0),\n      new Date(2014, 5  , 29, 6, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 8, 18, 0),
                    new Date(2014, 5, 29, 6, 0)
                ));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'differenceInWeeks',
            label: 'accepts timestamps',
            source: 'src/differenceInWeeks/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 12).getTime(),\n      new Date(2014, 6  , 2).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 12).getTime(),
                    new Date(2014, 6, 2).getTime()
                ));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'differenceInWeeks',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInWeeks/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInWeeks',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInWeeks/test.ts',
            input: '(fn(\n      new Date(2014, 5  , 29, 6, 0),\n      new Date(2014, 6  , 8, 18, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 5, 29, 6, 0),
                    new Date(2014, 6, 8, 18, 0)
                ));
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'differenceInWeeks',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInWeeks/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'differenceInYears',
            label: 'returns the number of full years between the given dates',
            source: 'src/differenceInYears/test.ts',
            input: '(fn(\n      new Date(2012, 6  , 2, 18, 0),\n      new Date(2011, 6  , 2, 6, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2012, 6, 2, 18, 0),
                    new Date(2011, 6, 2, 6, 0)
                ));
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'differenceInYears',
            label: 'supports equal dates of different years',
            source: 'src/differenceInYears/test.ts',
            input: '(fn(\n        new Date(2008, 1  , 29, 0, 0),\n        new Date(2004, 1  , 29, 0, 0)\n      ))',
            run: function (fn) {
                return (fn(
                    new Date(2008, 1, 29, 0, 0),
                    new Date(2004, 1, 29, 0, 0)
                ));
            },
            expected: function () {
                return 4;
            }
        },
        {
            name: 'differenceInYears',
            label: 'returns NaN if the both dates are `Invalid Date`',
            source: 'src/differenceInYears/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'differenceInYears',
            label: 'returns a negative number if the time value of the first date is smaller',
            source: 'src/differenceInYears/test.ts',
            input: '(fn(\n      new Date(2011, 6  , 2, 6, 0),\n      new Date(2012, 6  , 2, 18, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2011, 6, 2, 6, 0),
                    new Date(2012, 6, 2, 18, 0)
                ));
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'differenceInYears',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/differenceInYears/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        }
    ];
}

module.exports = cases;
