'use strict';

/**
 * Interval walking cases from date-fns 2.30.0.
 * Each expected value is the assertion from that function's upstream test.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'eachDayOfInterval',
            label: 'returns an array with starts of days from the day of the start date to the day of the end date',
            source: 'src/eachDayOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 9  , 6),\n      end: new Date(2014, 9  , 12)\n    }))',
            legacy: 'eachDayOfInterval',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 9, 6),
                    end: new Date(2014, 9, 12)
                }));
            },
            expected: function () {
                return [
                    new Date(2014, 9, 6),
                    new Date(2014, 9, 7),
                    new Date(2014, 9, 8),
                    new Date(2014, 9, 9),
                    new Date(2014, 9, 10),
                    new Date(2014, 9, 11),
                    new Date(2014, 9, 12)
                ];
            }
        },
        {
            name: 'eachDayOfInterval',
            label: 'handles the dates that are not starts of days',
            source: 'src/eachDayOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 9  , 6, 6, 35),\n      end: new Date(2014, 9  , 12, 22, 15)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 9, 6, 6, 35),
                    end: new Date(2014, 9, 12, 22, 15)
                }));
            },
            expected: function () {
                return [
                    new Date(2014, 9, 6),
                    new Date(2014, 9, 7),
                    new Date(2014, 9, 8),
                    new Date(2014, 9, 9),
                    new Date(2014, 9, 10),
                    new Date(2014, 9, 11),
                    new Date(2014, 9, 12)
                ];
            }
        },
        {
            name: 'eachDayOfInterval',
            label: 'returns one day if the both arguments are the same',
            source: 'src/eachDayOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 9  , 6, 14),\n      end: new Date(2014, 9  , 6, 14)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 9, 6, 14),
                    end: new Date(2014, 9, 6, 14)
                }));
            },
            expected: function () {
                return [new Date(2014, 9, 6)];
            }
        },
        {
            name: 'eachHourOfInterval',
            label: 'returns an array with starts of hours from the hour of the start date to the hour of the end date',
            source: 'src/eachHourOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 9  , 6, 12),\n      end: new Date(2014, 9  , 6, 15)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 9, 6, 12),
                    end: new Date(2014, 9, 6, 15)
                }));
            },
            expected: function () {
                return [
                    new Date(2014, 9, 6, 12),
                    new Date(2014, 9, 6, 13),
                    new Date(2014, 9, 6, 14),
                    new Date(2014, 9, 6, 15)
                ];
            }
        },
        {
            name: 'eachHourOfInterval',
            label: 'handles the hours that are not starts of hours',
            source: 'src/eachHourOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 9  , 6, 12, 59, 59, 999),\n      end: new Date(2014, 9  , 6, 15, 59, 59, 999)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 9, 6, 12, 59, 59, 999),
                    end: new Date(2014, 9, 6, 15, 59, 59, 999)
                }));
            },
            expected: function () {
                return [
                    new Date(2014, 9, 6, 12),
                    new Date(2014, 9, 6, 13),
                    new Date(2014, 9, 6, 14),
                    new Date(2014, 9, 6, 15)
                ];
            }
        },
        {
            name: 'eachHourOfInterval',
            label: 'returns one hour if the both arguments are the same',
            source: 'src/eachHourOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 9  , 6, 12, 35),\n      end: new Date(2014, 9  , 6, 12, 35)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 9, 6, 12, 35),
                    end: new Date(2014, 9, 6, 12, 35)
                }));
            },
            expected: function () {
                return [new Date(2014, 9, 6, 12)];
            }
        },
        {
            name: 'eachMinuteOfInterval',
            label: 'should return an array of Date objects containing a Date for each minute between the interval',
            source: 'src/eachMinuteOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2020, 10, 14, 13, 0),\n      end: new Date(2020, 10, 14, 13, 5)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2020, 10, 14, 13, 0),
                    end: new Date(2020, 10, 14, 13, 5)
                }));
            },
            expected: function () {
                return [
                    new Date(2020, 10, 14, 13, 0),
                    new Date(2020, 10, 14, 13, 1),
                    new Date(2020, 10, 14, 13, 2),
                    new Date(2020, 10, 14, 13, 3),
                    new Date(2020, 10, 14, 13, 4),
                    new Date(2020, 10, 14, 13, 5)
                ];
            }
        },
        {
            name: 'eachMinuteOfInterval',
            label: 'should handle all the minutes that are not in the begining',
            source: 'src/eachMinuteOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2020, 10, 14, 13, 0, 33),\n      end: new Date(2020, 10, 14, 13, 2)\n    }))[0]',
            run: function (fn) {
                return (fn({
                    start: new Date(2020, 10, 14, 13, 0, 33),
                    end: new Date(2020, 10, 14, 13, 2)
                }))[0];
            },
            expected: function () {
                return new Date(2020, 10, 14, 13);
            }
        },
        {
            name: 'eachMinuteOfInterval',
            label: 'should handle all the minutes that are not in the begining',
            source: 'src/eachMinuteOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2020, 10, 14, 13, 0, 33),\n      end: new Date(2020, 10, 14, 13, 2)\n    }))[2]',
            run: function (fn) {
                return (fn({
                    start: new Date(2020, 10, 14, 13, 0, 33),
                    end: new Date(2020, 10, 14, 13, 2)
                }))[2];
            },
            expected: function () {
                return new Date(2020, 10, 14, 13, 2);
            }
        },
        {
            name: 'eachMonthOfInterval',
            label: 'returns an array with starts of months from the month of the start date to the month of the end date',
            source: 'src/eachMonthOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 2  , 6),\n      end: new Date(2014, 7  , 12)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 2, 6),
                    end: new Date(2014, 7, 12)
                }));
            },
            expected: function () {
                return [
                    new Date(2014, 2, 1),
                    new Date(2014, 3, 1),
                    new Date(2014, 4, 1),
                    new Date(2014, 5, 1),
                    new Date(2014, 6, 1),
                    new Date(2014, 7, 1)
                ];
            }
        },
        {
            name: 'eachMonthOfInterval',
            label: 'handles the dates that are not containing days',
            source: 'src/eachMonthOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 2  ),\n      end: new Date(2014, 7  )\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 2),
                    end: new Date(2014, 7)
                }));
            },
            expected: function () {
                return [
                    new Date(2014, 2, 1),
                    new Date(2014, 3, 1),
                    new Date(2014, 4, 1),
                    new Date(2014, 5, 1),
                    new Date(2014, 6, 1),
                    new Date(2014, 7, 1)
                ];
            }
        },
        {
            name: 'eachMonthOfInterval',
            label: 'returns one month if the both arguments are the same',
            source: 'src/eachMonthOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 9  , 6, 14),\n      end: new Date(2014, 9  , 6, 14)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 9, 6, 14),
                    end: new Date(2014, 9, 6, 14)
                }));
            },
            expected: function () {
                return [new Date(2014, 9, 1)];
            }
        },
        {
            name: 'eachMonthOfInterval',
            label: 'handles the dates that are not starts of days',
            source: 'src/eachMonthOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 2  , 6, 6, 35),\n      end: new Date(2014, 7  , 12, 22, 15)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 2, 6, 6, 35),
                    end: new Date(2014, 7, 12, 22, 15)
                }));
            },
            expected: function () {
                return [
                    new Date(2014, 2, 1),
                    new Date(2014, 3, 1),
                    new Date(2014, 4, 1),
                    new Date(2014, 5, 1),
                    new Date(2014, 6, 1),
                    new Date(2014, 7, 1)
                ];
            }
        },
        {
            name: 'eachQuarterOfInterval',
            label: 'returns an array with starts of quarters from the quarter of the start date to the quarter of the end date',
            source: 'src/eachQuarterOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 2  , 6),\n      end: new Date(2014, 7  , 12)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 2, 6),
                    end: new Date(2014, 7, 12)
                }));
            },
            expected: function () {
                return [
                    new Date(2014, 0, 1),
                    new Date(2014, 3, 1),
                    new Date(2014, 6, 1)
                ];
            }
        },
        {
            name: 'eachQuarterOfInterval',
            label: 'handles the dates that are not containing days',
            source: 'src/eachQuarterOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 2  ),\n      end: new Date(2014, 7  )\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 2),
                    end: new Date(2014, 7)
                }));
            },
            expected: function () {
                return [
                    new Date(2014, 0, 1),
                    new Date(2014, 3, 1),
                    new Date(2014, 6, 1)
                ];
            }
        },
        {
            name: 'eachQuarterOfInterval',
            label: 'returns one quarter if the both arguments are the same',
            source: 'src/eachQuarterOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 9  , 6, 14),\n      end: new Date(2014, 9  , 6, 14)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 9, 6, 14),
                    end: new Date(2014, 9, 6, 14)
                }));
            },
            expected: function () {
                return [new Date(2014, 9, 1)];
            }
        },
        {
            name: 'eachQuarterOfInterval',
            label: 'handles the dates that are not starts of days',
            source: 'src/eachQuarterOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 2  , 6, 6, 35),\n      end: new Date(2014, 7  , 12, 22, 15)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 2, 6, 6, 35),
                    end: new Date(2014, 7, 12, 22, 15)
                }));
            },
            expected: function () {
                return [
                    new Date(2014, 0, 1),
                    new Date(2014, 3, 1),
                    new Date(2014, 6, 1)
                ];
            }
        },
        {
            name: 'eachWeekOfInterval',
            label: 'returns an array with starts of weeks from the week of the start date to the week of the end date',
            source: 'src/eachWeekOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 9  , 6),\n      end: new Date(2014, 10  , 23)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 9, 6),
                    end: new Date(2014, 10, 23)
                }));
            },
            expected: function () {
                return [
                    new Date(2014, 9, 5),
                    new Date(2014, 9, 12),
                    new Date(2014, 9, 19),
                    new Date(2014, 9, 26),
                    new Date(2014, 10, 2),
                    new Date(2014, 10, 9),
                    new Date(2014, 10, 16),
                    new Date(2014, 10, 23)
                ];
            }
        },
        {
            name: 'eachWeekOfInterval',
            label: 'considers the weekStartsOn option',
            source: 'src/eachWeekOfInterval/test.ts',
            input: '(fn(\n      {\n        start: new Date(2014, 9  , 6, 6, 35),\n        end: new Date(2014, 10  , 25, 22, 15)\n      },\n      { weekStartsOn: 2 }\n    ))',
            run: function (fn) {
                return (fn(
                    {
                        start: new Date(2014, 9, 6, 6, 35),
                        end: new Date(2014, 10, 25, 22, 15)
                    },
                    { weekStartsOn: 2 }
                ));
            },
            expected: function () {
                return [
                    new Date(2014, 8, 30),
                    new Date(2014, 9, 7),
                    new Date(2014, 9, 14),
                    new Date(2014, 9, 21),
                    new Date(2014, 9, 28),
                    new Date(2014, 10, 4),
                    new Date(2014, 10, 11),
                    new Date(2014, 10, 18),
                    new Date(2014, 10, 25)
                ];
            }
        },
        {
            name: 'eachWeekOfInterval',
            label: 'returns one day if the both arguments are the same',
            source: 'src/eachWeekOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 9  , 6, 14),\n      end: new Date(2014, 9  , 6, 14)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 9, 6, 14),
                    end: new Date(2014, 9, 6, 14)
                }));
            },
            expected: function () {
                return [new Date(2014, 9, 5)];
            }
        },
        {
            name: 'eachWeekOfInterval',
            label: 'handles the dates that are not starts/ends of days and weeks',
            source: 'src/eachWeekOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 9  , 6, 6, 35),\n      end: new Date(2014, 10  , 25, 22, 16)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 9, 6, 6, 35),
                    end: new Date(2014, 10, 25, 22, 16)
                }));
            },
            expected: function () {
                return [
                    new Date(2014, 9, 5),
                    new Date(2014, 9, 12),
                    new Date(2014, 9, 19),
                    new Date(2014, 9, 26),
                    new Date(2014, 10, 2),
                    new Date(2014, 10, 9),
                    new Date(2014, 10, 16),
                    new Date(2014, 10, 23)
                ];
            }
        },
        {
            name: 'eachWeekendOfInterval',
            label: 'returns all weekends within the interval',
            source: 'src/eachWeekendOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2018, 8  , 17),\n      end: new Date(2018, 8  , 30)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2018, 8, 17),
                    end: new Date(2018, 8, 30)
                }));
            },
            expected: function () {
                return [
                    new Date(2018, 8, 22),
                    new Date(2018, 8, 23),
                    new Date(2018, 8, 29),
                    new Date(2018, 8, 30)
                ];
            }
        },
        {
            name: 'eachWeekendOfInterval',
            label: 'returns all weekends within the interval when starting on a weekend',
            source: 'src/eachWeekendOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2018, 8  , 22),\n      end: new Date(2018, 8  , 30)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2018, 8, 22),
                    end: new Date(2018, 8, 30)
                }));
            },
            expected: function () {
                return [
                    new Date(2018, 8, 22),
                    new Date(2018, 8, 23),
                    new Date(2018, 8, 29),
                    new Date(2018, 8, 30)
                ];
            }
        },
        {
            name: 'eachWeekendOfMonth',
            label: 'returns all weekends of the given month',
            source: 'src/eachWeekendOfMonth/test.ts',
            input: '(fn(new Date(2022, 1, 20)))',
            run: function (fn) {
                return (fn(new Date(2022, 1, 20)));
            },
            expected: function () {
                return [
                    new Date(2022, 1, 5),
                    new Date(2022, 1, 6),
                    new Date(2022, 1, 12),
                    new Date(2022, 1, 13),
                    new Date(2022, 1, 19),
                    new Date(2022, 1, 20),
                    new Date(2022, 1, 26),
                    new Date(2022, 1, 27)
                ];
            }
        },
        {
            name: 'eachWeekendOfMonth',
            label: 'throws RangeError when the expected year is NaN',
            source: 'src/eachWeekendOfMonth/test.ts',
            input: 'fn(NaN)',
            throws: 'RangeError',
            run: function (fn) {
                return fn(NaN);
            }
        },
        {
            name: 'eachWeekendOfYear',
            label: 'returns all weekends of the given year',
            source: 'src/eachWeekendOfYear/test.ts',
            input: '(fn(new Date(2020, 0, 1))).length',
            legacy: 'eachWeekendOfYear',
            run: function (fn) {
                return (fn(new Date(2020, 0, 1))).length;
            },
            expected: function () {
                return 104;
            }
        },
        {
            name: 'eachWeekendOfYear',
            label: 'returns all weekends of the given year',
            source: 'src/eachWeekendOfYear/test.ts',
            input: '(fn(new Date(2020, 0, 1)))[0]',
            run: function (fn) {
                return (fn(new Date(2020, 0, 1)))[0];
            },
            expected: function () {
                return new Date(2020, 0, 4);
            }
        },
        {
            name: 'eachWeekendOfYear',
            label: 'returns all weekends of the given year',
            source: 'src/eachWeekendOfYear/test.ts',
            input: '(fn(new Date(2020, 0, 1)))[103]',
            run: function (fn) {
                return (fn(new Date(2020, 0, 1)))[103];
            },
            expected: function () {
                return new Date(2020, 11, 27);
            }
        },
        {
            name: 'eachWeekendOfYear',
            label: 'throws RangeError exception when date is invalid',
            source: 'src/eachWeekendOfYear/test.ts',
            input: 'fn(new Date(NaN))',
            throws: 'RangeError',
            run: function (fn) {
                return fn(new Date(NaN));
            }
        },
        {
            name: 'eachYearOfInterval',
            label: 'returns an array with starts of days from the day of the start date to the day of the end date',
            source: 'src/eachYearOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2012, 9  , 6),\n      end: new Date(2017, 9  , 12)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2012, 9, 6),
                    end: new Date(2017, 9, 12)
                }));
            },
            expected: function () {
                return [
                    new Date(2012, 0, 1),
                    new Date(2013, 0, 1),
                    new Date(2014, 0, 1),
                    new Date(2015, 0, 1),
                    new Date(2016, 0, 1),
                    new Date(2017, 0, 1)
                ];
            }
        },
        {
            name: 'eachYearOfInterval',
            label: 'handles the dates that are not starts of days',
            source: 'src/eachYearOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2012, 9  , 6, 6, 35),\n      end: new Date(2017, 9  , 12, 22, 15)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2012, 9, 6, 6, 35),
                    end: new Date(2017, 9, 12, 22, 15)
                }));
            },
            expected: function () {
                return [
                    new Date(2012, 0, 1),
                    new Date(2013, 0, 1),
                    new Date(2014, 0, 1),
                    new Date(2015, 0, 1),
                    new Date(2016, 0, 1),
                    new Date(2017, 0, 1)
                ];
            }
        },
        {
            name: 'eachYearOfInterval',
            label: 'returns one year if the both arguments are the same',
            source: 'src/eachYearOfInterval/test.ts',
            input: '(fn({\n      start: new Date(2014, 9  , 6, 14),\n      end: new Date(2014, 9  , 6, 14)\n    }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2014, 9, 6, 14),
                    end: new Date(2014, 9, 6, 14)
                }));
            },
            expected: function () {
                return [new Date(2014, 0, 1)];
            }
        }
    ];
}

module.exports = cases;
