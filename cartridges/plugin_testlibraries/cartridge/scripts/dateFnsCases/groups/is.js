'use strict';

/**
 * Predicate cases from date-fns 2.30.0.
 * Each expected value is the assertion from that function's upstream test.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'isAfter',
            label: 'returns true if the first date is after the second one',
            source: 'src/isAfter/test.ts',
            input: '(fn(\n      new Date(1989, 6  , 10),\n      new Date(1987, 1  , 11)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(1989, 6, 10),
                    new Date(1987, 1, 11)
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isAfter',
            label: 'accepts a timestamp',
            source: 'src/isAfter/test.ts',
            input: '(fn(\n      new Date(1989, 6  , 10).getTime(),\n      new Date(1987, 1  , 11).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(1989, 6, 10).getTime(),
                    new Date(1987, 1, 11).getTime()
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isAfter',
            label: 'returns false if the both dates are `Invalid Date`',
            source: 'src/isAfter/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isAfter',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/isAfter/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'isBefore',
            label: 'returns true if the first date is before the second one',
            source: 'src/isBefore/test.ts',
            input: '(fn(\n      new Date(1987, 1  , 11),\n      new Date(1989, 6  , 10)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(1987, 1, 11),
                    new Date(1989, 6, 10)
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isBefore',
            label: 'accepts a timestamp',
            source: 'src/isBefore/test.ts',
            input: '(fn(\n      new Date(1987, 1  , 11).getTime(),\n      new Date(1989, 6  , 10).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(1987, 1, 11).getTime(),
                    new Date(1989, 6, 10).getTime()
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isBefore',
            label: 'returns false if the both dates are `Invalid Date`',
            source: 'src/isBefore/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isBefore',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/isBefore/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'isEqual',
            label: 'returns true if the given dates are equal',
            source: 'src/isEqual/test.ts',
            input: '(fn(\n      new Date(1987, 1  , 11),\n      new Date(1987, 1  , 11)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(1987, 1, 11),
                    new Date(1987, 1, 11)
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isEqual',
            label: 'returns false if the first date is `Invalid Date`',
            source: 'src/isEqual/test.ts',
            input: '(fn(new Date(NaN), new Date(1989, 6  , 10)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(1989, 6, 10)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isEqual',
            label: 'returns false if the both dates are `Invalid Date`',
            source: 'src/isEqual/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isEqual',
            label: 'returns false if the given dates are not equal',
            source: 'src/isEqual/test.ts',
            input: '(fn(\n      new Date(1989, 6  , 10),\n      new Date(1987, 1  , 11)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(1989, 6, 10),
                    new Date(1987, 1, 11)
                ));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isEqual',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/isEqual/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'isExists',
            label: 'returns true if the given date is valid',
            source: 'src/isExists/test.ts',
            input: '(fn(2018, 0, 31))',
            run: function (fn) {
                return (fn(2018, 0, 31));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isExists',
            label: 'returns false if the given date is invalid',
            source: 'src/isExists/test.ts',
            input: '(fn(2018, 1  , 31))',
            run: function (fn) {
                return (fn(2018, 1, 31));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isFirstDayOfMonth',
            label: 'returns true if the given date is in the last day of month',
            source: 'src/isFirstDayOfMonth/test.ts',
            input: '(fn(new Date(2014, 9  , 1)))',
            run: function (fn) {
                return (fn(new Date(2014, 9, 1)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isFirstDayOfMonth',
            label: 'accepts a timestamp',
            source: 'src/isFirstDayOfMonth/test.ts',
            input: '(fn((new Date(2014, 9  , 1).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 9, 1).getTime())));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isFirstDayOfMonth',
            label: 'returns false if the given date is `Invalid Date`',
            source: 'src/isFirstDayOfMonth/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isFriday',
            label: 'returns true if the given date is Friday',
            source: 'src/isFriday/test.ts',
            input: '(fn(new Date(2014, 8  , 26)))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 26)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isFriday',
            label: 'accepts a timestamp',
            source: 'src/isFriday/test.ts',
            input: '(fn(new Date(2014, 1  , 14).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 1, 14).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isFriday',
            label: 'returns false if the given date is `Invalid Date`',
            source: 'src/isFriday/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isFriday',
            label: 'returns false if the given date is not Friday',
            source: 'src/isFriday/test.ts',
            input: '(fn(new Date(2014, 8  , 25)))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 25)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isFuture',
            label: 'returns true if the given date is in the future',
            source: 'src/isFuture/test.ts',
            input: '(fn(new Date(2014, 9  , 31)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 9, 31)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isFuture',
            label: 'returns false if the given date is now',
            source: 'src/isFuture/test.ts',
            input: '(fn(new Date(2014, 8  , 25)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 8, 25)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isFuture',
            label: 'accepts a timestamp',
            source: 'src/isFuture/test.ts',
            input: '(fn(new Date(2014, 9  , 31).getTime()))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 9, 31).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isFuture',
            label: 'returns false if the given date is in the past',
            source: 'src/isFuture/test.ts',
            input: '(fn(new Date(2014, 8  , 1)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 8, 1)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isLastDayOfMonth',
            label: 'returns true if the given date is in the last day of month',
            source: 'src/isLastDayOfMonth/test.ts',
            input: '(fn(new Date(2014, 9  , 31)))',
            run: function (fn) {
                return (fn(new Date(2014, 9, 31)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isLastDayOfMonth',
            label: 'accepts a timestamp',
            source: 'src/isLastDayOfMonth/test.ts',
            input: '(fn((new Date(2014, 9  , 31).getTime())))',
            run: function (fn) {
                return (fn((new Date(2014, 9, 31).getTime())));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isLastDayOfMonth',
            label: 'returns false if the given date is `Invalid Date`',
            source: 'src/isLastDayOfMonth/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isLeapYear',
            label: 'returns true if the given date is in the leap year',
            source: 'src/isLeapYear/test.ts',
            input: '(fn(new Date(2012, 6  , 2)))',
            run: function (fn) {
                return (fn(new Date(2012, 6, 2)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isLeapYear',
            label: 'works for the years divisible by 400',
            source: 'src/isLeapYear/test.ts',
            input: '(fn(new Date(2000, 6  , 2)))',
            run: function (fn) {
                return (fn(new Date(2000, 6, 2)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isLeapYear',
            label: 'returns false if the given date is `Invalid Date`',
            source: 'src/isLeapYear/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isLeapYear',
            label: 'returns false if the given date is not in the leap year',
            source: 'src/isLeapYear/test.ts',
            input: '(fn(new Date(2014, 6  , 2)))',
            run: function (fn) {
                return (fn(new Date(2014, 6, 2)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isMonday',
            label: 'returns true if the given date is Monday',
            source: 'src/isMonday/test.ts',
            input: '(fn(new Date(2014, 8  , 22)))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 22)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isMonday',
            label: 'accepts a timestamp',
            source: 'src/isMonday/test.ts',
            input: '(fn(new Date(2014, 1  , 10).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 1, 10).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isMonday',
            label: 'returns false if the given date is `Invalid Date`',
            source: 'src/isMonday/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isMonday',
            label: 'returns false if the given date is not Monday',
            source: 'src/isMonday/test.ts',
            input: '(fn(new Date(2014, 8  , 25)))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 25)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isPast',
            label: 'returns true if the given date is in the past',
            source: 'src/isPast/test.ts',
            input: '(fn(new Date(2014, 6  , 2)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 6, 2)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isPast',
            label: 'returns false if the given date is now',
            source: 'src/isPast/test.ts',
            input: '(fn(new Date(2014, 8  , 25)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 8, 25)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isPast',
            label: 'accepts a timestamp',
            source: 'src/isPast/test.ts',
            input: '(fn(new Date(2014, 6  , 2).getTime()))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 6, 2).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isPast',
            label: 'returns false if the given date is in the future',
            source: 'src/isPast/test.ts',
            input: '(fn(new Date(2014, 11  , 31)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 11, 31)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameDay',
            label: 'returns true if the given dates have the same day',
            source: 'src/isSameDay/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 4, 6, 0),\n      new Date(2014, 8  , 4, 18, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 4, 6, 0),
                    new Date(2014, 8, 4, 18, 0)
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSameDay',
            label: 'returns false if the first date is `Invalid Date`',
            source: 'src/isSameDay/test.ts',
            input: '(fn(new Date(NaN), new Date(1989, 6  , 10)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(1989, 6, 10)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameDay',
            label: 'returns false if the both dates are `Invalid Date`',
            source: 'src/isSameDay/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameDay',
            label: 'returns false if the given dates have different days',
            source: 'src/isSameDay/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 4, 23, 59),\n      new Date(2014, 8  , 5, 0, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 4, 23, 59),
                    new Date(2014, 8, 5, 0, 0)
                ));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameDay',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/isSameDay/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'isSameHour',
            label: 'returns true if the given dates have the same hour',
            source: 'src/isSameHour/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 4, 6, 0),\n      new Date(2014, 8  , 4, 6, 30)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 4, 6, 0),
                    new Date(2014, 8, 4, 6, 30)
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSameHour',
            label: 'returns false if the first date is `Invalid Date`',
            source: 'src/isSameHour/test.ts',
            input: '(fn(new Date(NaN), new Date(1989, 6  , 10)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(1989, 6, 10)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameHour',
            label: 'returns false if the both dates are `Invalid Date`',
            source: 'src/isSameHour/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameHour',
            label: 'returns false if the given dates have different hours',
            source: 'src/isSameHour/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 4, 6, 0),\n      new Date(2014, 8  , 4, 5, 0)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 4, 6, 0),
                    new Date(2014, 8, 4, 5, 0)
                ));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameHour',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/isSameHour/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'isSameISOWeek',
            label: 'returns true if the given dates have the same ISO week',
            source: 'src/isSameISOWeek/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 1),\n      new Date(2014, 8  , 7)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1),
                    new Date(2014, 8, 7)
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSameISOWeek',
            label: 'returns false if the first date is `Invalid Date`',
            source: 'src/isSameISOWeek/test.ts',
            input: '(fn(new Date(NaN), new Date(1989, 6  , 10)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(1989, 6, 10)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameISOWeek',
            label: 'returns false if the both dates are `Invalid Date`',
            source: 'src/isSameISOWeek/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameISOWeek',
            label: 'returns false if the given dates have different ISO weeks',
            source: 'src/isSameISOWeek/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 1),\n      new Date(2014, 8  , 14)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 1),
                    new Date(2014, 8, 14)
                ));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameISOWeek',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/isSameISOWeek/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'isSameISOWeekYear',
            label: 'returns true if the given dates have the same ISO week-numbering year',
            source: 'src/isSameISOWeekYear/test.ts',
            input: '(fn(\n      new Date(2003, 11  , 29),\n      new Date(2005, 0  , 2)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2003, 11, 29),
                    new Date(2005, 0, 2)
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSameISOWeekYear',
            label: 'returns false if the first date is `Invalid Date`',
            source: 'src/isSameISOWeekYear/test.ts',
            input: '(fn(\n      new Date(NaN),\n      new Date(1989, 6  , 10)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(NaN),
                    new Date(1989, 6, 10)
                ));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameISOWeekYear',
            label: 'returns false if the both dates are `Invalid Date`',
            source: 'src/isSameISOWeekYear/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameISOWeekYear',
            label: 'returns false if the given dates have different ISO week-numbering years',
            source: 'src/isSameISOWeekYear/test.ts',
            input: '(fn(\n      new Date(2014, 11  , 28),\n      new Date(2014, 11  , 29)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 11, 28),
                    new Date(2014, 11, 29)
                ));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameISOWeekYear',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/isSameISOWeekYear/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'isSameMinute',
            label: 'returns true if the given dates have the same minute',
            source: 'src/isSameMinute/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 4, 6, 30),\n      new Date(2014, 8  , 4, 6, 30, 15)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 4, 6, 30),
                    new Date(2014, 8, 4, 6, 30, 15)
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSameMinute',
            label: 'returns false if the first date is `Invalid Date`',
            source: 'src/isSameMinute/test.ts',
            input: '(fn(new Date(NaN), new Date(1989, 6  , 10)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(1989, 6, 10)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameMinute',
            label: 'returns false if the both dates are `Invalid Date`',
            source: 'src/isSameMinute/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameMinute',
            label: 'returns false if the given dates have different minutes',
            source: 'src/isSameMinute/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 4, 6, 30, 59),\n      new Date(2014, 8  , 4, 6, 31)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 4, 6, 30, 59),
                    new Date(2014, 8, 4, 6, 31)
                ));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameMinute',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/isSameMinute/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'isSameMonth',
            label: 'returns true if the given dates have the same month (and year)',
            source: 'src/isSameMonth/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 2),\n      new Date(2014, 8  , 25)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 2),
                    new Date(2014, 8, 25)
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSameMonth',
            label: 'returns false if the first date is `Invalid Date`',
            source: 'src/isSameMonth/test.ts',
            input: '(fn(new Date(NaN), new Date(1989, 6  , 10)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(1989, 6, 10)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameMonth',
            label: 'returns false if the both dates are `Invalid Date`',
            source: 'src/isSameMonth/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameMonth',
            label: 'returns false if the given dates have different months',
            source: 'src/isSameMonth/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 2),\n      new Date(2013, 8  , 25)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 2),
                    new Date(2013, 8, 25)
                ));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameMonth',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/isSameMonth/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'isSameQuarter',
            label: 'returns true if the given dates have the same quarter (and year)',
            source: 'src/isSameQuarter/test.ts',
            input: '(fn(\n      new Date(2014, 0  , 1),\n      new Date(2014, 2  , 8)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 0, 1),
                    new Date(2014, 2, 8)
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSameQuarter',
            label: 'returns false if the first date is `Invalid Date`',
            source: 'src/isSameQuarter/test.ts',
            input: '(fn(new Date(NaN), new Date(1989, 6  , 10)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(1989, 6, 10)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameQuarter',
            label: 'returns false if the both dates are `Invalid Date`',
            source: 'src/isSameQuarter/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameQuarter',
            label: 'returns false if the given dates have different quarters',
            source: 'src/isSameQuarter/test.ts',
            input: '(fn(\n      new Date(2014, 0  , 1),\n      new Date(2013, 8  , 25)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 0, 1),
                    new Date(2013, 8, 25)
                ));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameQuarter',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/isSameQuarter/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'isSameSecond',
            label: 'returns true if the given dates have the same second',
            source: 'src/isSameSecond/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 4, 6, 30, 15),\n      new Date(2014, 8  , 4, 6, 30, 15, 500)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 4, 6, 30, 15),
                    new Date(2014, 8, 4, 6, 30, 15, 500)
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSameSecond',
            label: 'returns false if the first date is `Invalid Date`',
            source: 'src/isSameSecond/test.ts',
            input: '(fn(new Date(NaN), new Date(1989, 6  , 10)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(1989, 6, 10)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameSecond',
            label: 'returns false if the both dates are `Invalid Date`',
            source: 'src/isSameSecond/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameSecond',
            label: 'returns false if the given dates have different seconds',
            source: 'src/isSameSecond/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 4, 6, 30, 58, 999),\n      new Date(2014, 8  , 4, 6, 30, 59)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 4, 6, 30, 58, 999),
                    new Date(2014, 8, 4, 6, 30, 59)
                ));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameSecond',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/isSameSecond/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'isSameWeek',
            label: 'returns true if the given dates have the same week',
            source: 'src/isSameWeek/test.ts',
            input: '(fn(\n      new Date(2014, 7  , 31),\n      new Date(2014, 8  , 4)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 7, 31),
                    new Date(2014, 8, 4)
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSameWeek',
            label: 'accepts a timestamp',
            source: 'src/isSameWeek/test.ts',
            input: '(fn(\n      new Date(2014, 7  , 31).getTime(),\n      new Date(2014, 8  , 4).getTime()\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 7, 31).getTime(),
                    new Date(2014, 8, 4).getTime()
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSameWeek',
            label: 'returns false if the both dates are `Invalid Date`',
            source: 'src/isSameWeek/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameWeek',
            label: 'returns false if the given dates have different weeks',
            source: 'src/isSameWeek/test.ts',
            input: '(fn(\n      new Date(2014, 7  , 30),\n      new Date(2014, 8  , 4)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 7, 30),
                    new Date(2014, 8, 4)
                ));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameWeek',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/isSameWeek/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'isSameYear',
            label: 'returns true if the given dates have the same year',
            source: 'src/isSameYear/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 2),\n      new Date(2014, 8  , 25)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 2),
                    new Date(2014, 8, 25)
                ));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSameYear',
            label: 'returns false if the first date is `Invalid Date`',
            source: 'src/isSameYear/test.ts',
            input: '(fn(new Date(NaN), new Date(1989, 6  , 10)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(1989, 6, 10)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameYear',
            label: 'returns false if the both dates are `Invalid Date`',
            source: 'src/isSameYear/test.ts',
            input: '(fn(new Date(NaN), new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN), new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameYear',
            label: 'returns false if the given dates have different years',
            source: 'src/isSameYear/test.ts',
            input: '(fn(\n      new Date(2014, 8  , 2),\n      new Date(2013, 8  , 25)\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(2014, 8, 2),
                    new Date(2013, 8, 25)
                ));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSameYear',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/isSameYear/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'isSaturday',
            label: 'returns true if the given date is Saturday',
            source: 'src/isSaturday/test.ts',
            input: '(fn(new Date(2014, 8  , 27)))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 27)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSaturday',
            label: 'accepts a timestamp',
            source: 'src/isSaturday/test.ts',
            input: '(fn(new Date(2014, 1  , 15).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 1, 15).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSaturday',
            label: 'returns false if the given date is `Invalid Date`',
            source: 'src/isSaturday/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSaturday',
            label: 'returns false if the given date is not Saturday',
            source: 'src/isSaturday/test.ts',
            input: '(fn(new Date(2014, 8  , 25)))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 25)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSunday',
            label: 'returns true if the given date is Sunday',
            source: 'src/isSunday/test.ts',
            input: '(fn(new Date(2014, 8  , 21)))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 21)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSunday',
            label: 'accepts a timestamp',
            source: 'src/isSunday/test.ts',
            input: '(fn(new Date(2014, 1  , 9).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 1, 9).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isSunday',
            label: 'returns false if the given date is `Invalid Date`',
            source: 'src/isSunday/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isSunday',
            label: 'returns false if the given date is not Sunday',
            source: 'src/isSunday/test.ts',
            input: '(fn(new Date(2014, 8  , 25)))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 25)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isThisHour',
            label: 'returns true if the given date and the current date have the same hour',
            source: 'src/isThisHour/test.ts',
            input: 'fn((new Date(2014, 8  , 25, 18)))',
            clock: [2014, 8, 25, 18, 30, 15, 500],
            run: function (fn) {
                return fn((new Date(2014, 8, 25, 18)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThisHour',
            label: 'returns false if the given date and the current date have different hours',
            source: 'src/isThisHour/test.ts',
            input: 'fn((new Date(2014, 8  , 25, 19)))',
            clock: [2014, 8, 25, 18, 30, 15, 500],
            run: function (fn) {
                return fn((new Date(2014, 8, 25, 19)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isThisHour',
            label: 'accepts a timestamp',
            source: 'src/isThisHour/test.ts',
            input: 'fn((new Date(2014, 8  , 25, 18, 45).getTime()))',
            clock: [2014, 8, 25, 18, 30, 15, 500],
            run: function (fn) {
                return fn((new Date(2014, 8, 25, 18, 45).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThisISOWeek',
            label: 'returns true if the given date and the current date have the same ISO week',
            source: 'src/isThisISOWeek/test.ts',
            input: 'fn((new Date(2014, 8  , 22)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return fn((new Date(2014, 8, 22)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThisISOWeek',
            label: 'returns false if the given date and the current date have different ISO weeks',
            source: 'src/isThisISOWeek/test.ts',
            input: 'fn((new Date(2014, 8  , 21)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return fn((new Date(2014, 8, 21)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isThisISOWeek',
            label: 'accepts a timestamp',
            source: 'src/isThisISOWeek/test.ts',
            input: 'fn((new Date(2014, 8  , 29).getTime()))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return fn((new Date(2014, 8, 29).getTime()));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isThisMinute',
            label: 'returns true if the given date and the current date have the same minute',
            source: 'src/isThisMinute/test.ts',
            input: 'fn((new Date(2014, 8  , 25, 18, 30)))',
            clock: [2014, 8, 25, 18, 30, 15, 500],
            run: function (fn) {
                return fn((new Date(2014, 8, 25, 18, 30)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThisMinute',
            label: 'returns false if the given date and the current date have different minutes',
            source: 'src/isThisMinute/test.ts',
            input: 'fn((new Date(2014, 8  , 25, 18, 31)))',
            clock: [2014, 8, 25, 18, 30, 15, 500],
            run: function (fn) {
                return fn((new Date(2014, 8, 25, 18, 31)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isThisMinute',
            label: 'accepts a timestamp',
            source: 'src/isThisMinute/test.ts',
            input: 'fn((new Date(2014, 8  , 25, 18, 30, 30).getTime()))',
            clock: [2014, 8, 25, 18, 30, 15, 500],
            run: function (fn) {
                return fn((new Date(2014, 8, 25, 18, 30, 30).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThisMonth',
            label: 'returns true if the given date and the current date have the same month (and year)',
            source: 'src/isThisMonth/test.ts',
            input: 'fn((new Date(2014, 8  , 15)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return fn((new Date(2014, 8, 15)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThisMonth',
            label: 'returns false if the given date and the current date have different months',
            source: 'src/isThisMonth/test.ts',
            input: 'fn((new Date(2013, 7  , 31)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return fn((new Date(2013, 7, 31)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isThisMonth',
            label: 'accepts a timestamp',
            source: 'src/isThisMonth/test.ts',
            input: 'fn((new Date(2014, 8  , 30).getTime()))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return fn((new Date(2014, 8, 30).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThisQuarter',
            label: 'returns true if the given date and the current date have the same quarter (and year)',
            source: 'src/isThisQuarter/test.ts',
            input: 'fn((new Date(2014, 6  , 2)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return fn((new Date(2014, 6, 2)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThisQuarter',
            label: 'returns false if the given date and the current date have different quarters',
            source: 'src/isThisQuarter/test.ts',
            input: 'fn((new Date(2014, 1  , 11)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return fn((new Date(2014, 1, 11)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isThisQuarter',
            label: 'accepts a timestamp',
            source: 'src/isThisQuarter/test.ts',
            input: 'fn((new Date(2014, 6  , 2).getTime()))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return fn((new Date(2014, 6, 2).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThisSecond',
            label: 'returns true if the given date and the current date have the same second',
            source: 'src/isThisSecond/test.ts',
            input: 'fn((new Date(2014, 8  , 25, 18, 30, 15)))',
            clock: [2014, 8, 25, 18, 30, 15, 500],
            run: function (fn) {
                return fn((new Date(2014, 8, 25, 18, 30, 15)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThisSecond',
            label: 'returns false if the given date and the current date have different seconds',
            source: 'src/isThisSecond/test.ts',
            input: 'fn((new Date(2014, 8  , 25, 18, 30, 16)))',
            clock: [2014, 8, 25, 18, 30, 15, 500],
            run: function (fn) {
                return fn((new Date(2014, 8, 25, 18, 30, 16)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isThisSecond',
            label: 'accepts a timestamp',
            source: 'src/isThisSecond/test.ts',
            input: 'fn((new Date(2014, 8  , 25, 18, 30, 15, 250).getTime()))',
            clock: [2014, 8, 25, 18, 30, 15, 500],
            run: function (fn) {
                return fn((new Date(2014, 8, 25, 18, 30, 15, 250).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThisWeek',
            label: 'returns true if the given date and the current date have the same week',
            source: 'src/isThisWeek/test.ts',
            input: 'fn((new Date(2014, 8  , 21)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return fn((new Date(2014, 8, 21)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThisWeek',
            label: 'allows to specify which day is the first day of the week',
            source: 'src/isThisWeek/test.ts',
            input: 'fn((new Date(2014, 8  , 28)), { weekStartsOn: 1 })',
            clock: [2014, 8, 25],
            run: function (fn) {
                return fn((new Date(2014, 8, 28)), { weekStartsOn: 1 });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThisWeek',
            label: 'accepts a timestamp',
            source: 'src/isThisWeek/test.ts',
            input: 'fn((new Date(2014, 8  , 21).getTime()))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return fn((new Date(2014, 8, 21).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThisWeek',
            label: 'returns false if the given date and the current date have different weeks',
            source: 'src/isThisWeek/test.ts',
            input: 'fn((new Date(2014, 8  , 29)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return fn((new Date(2014, 8, 29)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isThisYear',
            label: 'returns true if the given date and the current date have the same year',
            source: 'src/isThisYear/test.ts',
            input: 'fn((new Date(2014, 6  , 2)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return fn((new Date(2014, 6, 2)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThisYear',
            label: 'returns false if the given date and the current date have different years',
            source: 'src/isThisYear/test.ts',
            input: 'fn((new Date(2015, 6  , 2)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return fn((new Date(2015, 6, 2)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isThisYear',
            label: 'accepts a timestamp',
            source: 'src/isThisYear/test.ts',
            input: 'fn((new Date(2014, 6  , 2).getTime()))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return fn((new Date(2014, 6, 2).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThursday',
            label: 'returns true if the given date is Thursday',
            source: 'src/isThursday/test.ts',
            input: '(fn(new Date(2014, 8  , 25)))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 25)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThursday',
            label: 'accepts a timestamp',
            source: 'src/isThursday/test.ts',
            input: '(fn(new Date(2014, 1  , 13).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 1, 13).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isThursday',
            label: 'returns false if the given date is `Invalid Date`',
            source: 'src/isThursday/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isThursday',
            label: 'returns false if the given date is not Thursday',
            source: 'src/isThursday/test.ts',
            input: '(fn(new Date(2014, 8  , 24)))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 24)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isToday',
            label: 'returns true if the given date is today',
            source: 'src/isToday/test.ts',
            input: '(fn(new Date(2014, 8  , 25)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 8, 25)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isToday',
            label: 'returns false if the given date is not today',
            source: 'src/isToday/test.ts',
            input: '(fn(new Date(2014, 8  , 26)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 8, 26)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isToday',
            label: 'accepts a timestamp',
            source: 'src/isToday/test.ts',
            input: '(fn(new Date(2014, 8  , 25).getTime()))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 8, 25).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isTomorrow',
            label: 'returns true if the given date is tomorrow',
            source: 'src/isTomorrow/test.ts',
            input: '(fn(new Date(2014, 8  , 26)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 8, 26)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isTomorrow',
            label: 'returns false if the given date is not tomorrow',
            source: 'src/isTomorrow/test.ts',
            input: '(fn(new Date(2014, 8  , 25)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 8, 25)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isTomorrow',
            label: 'accepts a timestamp',
            source: 'src/isTomorrow/test.ts',
            input: '(fn(new Date(2014, 8  , 26).getTime()))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 8, 26).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isTuesday',
            label: 'returns true if the given date is Tuesday',
            source: 'src/isTuesday/test.ts',
            input: '(fn(new Date(2014, 8  , 23)))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 23)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isTuesday',
            label: 'accepts a timestamp',
            source: 'src/isTuesday/test.ts',
            input: '(fn(new Date(2014, 1  , 11).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 1, 11).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isTuesday',
            label: 'returns false if the given date is `Invalid Date`',
            source: 'src/isTuesday/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isTuesday',
            label: 'returns false if the given date is not Tuesday',
            source: 'src/isTuesday/test.ts',
            input: '(fn(new Date(2014, 8  , 25)))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 25)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isValid',
            label: 'returns true if the given date is valid',
            source: 'src/isValid/test.ts',
            input: '(fn(new Date()))',
            run: function (fn) {
                return (fn(new Date()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isValid',
            label: 'accepts a timestamp',
            source: 'src/isValid/test.ts',
            input: 'fn(new Date(2014, 1  , 11).getTime())',
            run: function (fn) {
                return fn(new Date(2014, 1, 11).getTime());
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isValid',
            label: 'treats null  invalid date',
            source: 'src/isValid/test.ts',
            input: '(fn(null))',
            run: function (fn) {
                return (fn(null));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isValid',
            label: 'returns false if the given date is invalid',
            source: 'src/isValid/test.ts',
            input: "(fn(new Date('')))",
            run: function (fn) {
                return (fn(new Date('')));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isWednesday',
            label: 'returns true if the given date is Wednesday',
            source: 'src/isWednesday/test.ts',
            input: '(fn(new Date(2014, 8  , 24)))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 24)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isWednesday',
            label: 'accepts a timestamp',
            source: 'src/isWednesday/test.ts',
            input: '(fn(new Date(2014, 1  , 12).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 1, 12).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isWednesday',
            label: 'returns false if the given date is `Invalid Date`',
            source: 'src/isWednesday/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isWednesday',
            label: 'returns false if the given date is not Wednesday',
            source: 'src/isWednesday/test.ts',
            input: '(fn(new Date(2014, 8  , 25)))',
            run: function (fn) {
                return (fn(new Date(2014, 8, 25)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isWeekend',
            label: 'returns true if the given date is in a weekend',
            source: 'src/isWeekend/test.ts',
            input: '(fn(new Date(2014, 9  , 5)))',
            legacy: 'isWeekend',
            run: function (fn) {
                return (fn(new Date(2014, 9, 5)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isWeekend',
            label: 'accepts a timestamp',
            source: 'src/isWeekend/test.ts',
            input: '(fn(new Date(2014, 9  , 5).getTime()))',
            run: function (fn) {
                return (fn(new Date(2014, 9, 5).getTime()));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isWeekend',
            label: 'returns false if the given date is `Invalid Date`',
            source: 'src/isWeekend/test.ts',
            input: '(fn(new Date(NaN)))',
            run: function (fn) {
                return (fn(new Date(NaN)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isWeekend',
            label: 'returns false if the given date is not in a weekend',
            source: 'src/isWeekend/test.ts',
            input: '(fn(new Date(2014, 9  , 6)))',
            run: function (fn) {
                return (fn(new Date(2014, 9, 6)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isWithinInterval',
            label: 'returns true if the given date in within the given interval',
            source: 'src/isWithinInterval/test.ts',
            input: '(fn(new Date(2014, 9  , 31), {\n      start: new Date(2014, 8  , 1),\n      end: new Date(2014, 11  , 31)\n    }))',
            legacy: 'isWithinInterval',
            run: function (fn) {
                return (fn(new Date(2014, 9, 31), {
                    start: new Date(2014, 8, 1),
                    end: new Date(2014, 11, 31)
                }));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isWithinInterval',
            label: 'returns true if the given date and the both boundaries are the same',
            source: 'src/isWithinInterval/test.ts',
            input: '(fn(new Date(2014, 11  , 31), {\n      start: new Date(2014, 11  , 31),\n      end: new Date(2014, 11  , 31)\n    }))',
            run: function (fn) {
                return (fn(new Date(2014, 11, 31), {
                    start: new Date(2014, 11, 31),
                    end: new Date(2014, 11, 31)
                }));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isWithinInterval',
            label: 'returns false if the given date is `Invalid Date`',
            source: 'src/isWithinInterval/test.ts',
            input: '(fn(new Date(NaN), {\n      start: new Date(2014, 8  , 1),\n      end: new Date(2014, 11  , 31)\n    }))',
            run: function (fn) {
                return (fn(new Date(NaN), {
                    start: new Date(2014, 8, 1),
                    end: new Date(2014, 11, 31)
                }));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isWithinInterval',
            label: 'returns false if the given date is outside of the interval',
            source: 'src/isWithinInterval/test.ts',
            input: '(fn(new Date(2014, 1  , 11), {\n      start: new Date(2014, 8  , 1),\n      end: new Date(2014, 11  , 31)\n    }))',
            run: function (fn) {
                return (fn(new Date(2014, 1, 11), {
                    start: new Date(2014, 8, 1),
                    end: new Date(2014, 11, 31)
                }));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isWithinInterval',
            label: 'throws TypeError exception if passed less than 2 arguments',
            source: 'src/isWithinInterval/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'isYesterday',
            label: 'returns true if the given date is yesterday',
            source: 'src/isYesterday/test.ts',
            input: '(fn(new Date(2014, 8  , 24)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 8, 24)));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isYesterday',
            label: 'returns false if the given date is not yesterday',
            source: 'src/isYesterday/test.ts',
            input: '(fn(new Date(2014, 8  , 25)))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 8, 25)));
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isYesterday',
            label: 'accepts a timestamp',
            source: 'src/isYesterday/test.ts',
            input: '(fn(new Date(2014, 8  , 24).getTime()))',
            clock: [2014, 8, 25],
            run: function (fn) {
                return (fn(new Date(2014, 8, 24).getTime()));
            },
            expected: function () {
                return true;
            }
        }
    ];
}

module.exports = cases;
