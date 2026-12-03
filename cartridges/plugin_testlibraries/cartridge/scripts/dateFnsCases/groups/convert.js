'use strict';

/**
 * Unit conversion cases from date-fns 2.30.0.
 * Each expected value is the assertion from that function's upstream test.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'daysToWeeks',
            label: 'converts days to weeks',
            source: 'src/daysToWeeks/test.ts',
            input: 'fn(7)',
            run: function (fn) {
                return fn(7);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'daysToWeeks',
            label: 'uses floor rounding',
            source: 'src/daysToWeeks/test.ts',
            input: 'fn(6)',
            run: function (fn) {
                return fn(6);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'daysToWeeks',
            label: 'handles border values',
            source: 'src/daysToWeeks/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'hoursToMilliseconds',
            label: 'converts hours to milliseconds',
            source: 'src/hoursToMilliseconds/test.ts',
            input: 'fn(1)',
            run: function (fn) {
                return fn(1);
            },
            expected: function () {
                return 3600000;
            }
        },
        {
            name: 'hoursToMilliseconds',
            label: 'uses floor rounding',
            source: 'src/hoursToMilliseconds/test.ts',
            input: 'fn(0.123456)',
            run: function (fn) {
                return fn(0.123456);
            },
            expected: function () {
                return 444441;
            }
        },
        {
            name: 'hoursToMilliseconds',
            label: 'handles border values',
            source: 'src/hoursToMilliseconds/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'hoursToMinutes',
            label: 'converts hours to minutes',
            source: 'src/hoursToMinutes/test.ts',
            input: 'fn(1)',
            run: function (fn) {
                return fn(1);
            },
            expected: function () {
                return 60;
            }
        },
        {
            name: 'hoursToMinutes',
            label: 'uses floor rounding',
            source: 'src/hoursToMinutes/test.ts',
            input: 'fn(0.123)',
            run: function (fn) {
                return fn(0.123);
            },
            expected: function () {
                return 7;
            }
        },
        {
            name: 'hoursToMinutes',
            label: 'handles border values',
            source: 'src/hoursToMinutes/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'hoursToSeconds',
            label: 'converts hours to seconds',
            source: 'src/hoursToSeconds/test.ts',
            input: 'fn(1)',
            run: function (fn) {
                return fn(1);
            },
            expected: function () {
                return 3600;
            }
        },
        {
            name: 'hoursToSeconds',
            label: 'uses floor rounding',
            source: 'src/hoursToSeconds/test.ts',
            input: 'fn(0.123)',
            run: function (fn) {
                return fn(0.123);
            },
            expected: function () {
                return 442;
            }
        },
        {
            name: 'hoursToSeconds',
            label: 'handles border values',
            source: 'src/hoursToSeconds/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'intervalToDuration',
            label: 'returns correct duration for Feb 29 on leap year + 1 month - issue 1778',
            source: 'src/intervalToDuration/test.ts',
            input: '(fn({\n        start: new Date(2020, 1, 29),\n        end: new Date(2020, 2, 29)\n      }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2020, 1, 29),
                    end: new Date(2020, 2, 29)
                }));
            },
            expected: function () {
                return ({
                    years: 0,
                    months: 1,
                    days: 0,
                    hours: 0,
                    minutes: 0,
                    seconds: 0
                });
            }
        },
        {
            name: 'intervalToDuration',
            label: 'returns correct duration for Feb 28 to Aug 29 interval',
            source: 'src/intervalToDuration/test.ts',
            input: '(fn({\n          start: new Date(2021, 1, 28),\n          end: new Date(2021, 7, 29)\n        }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2021, 1, 28),
                    end: new Date(2021, 7, 29)
                }));
            },
            expected: function () {
                return ({
                    years: 0,
                    months: 6,
                    days: 1,
                    hours: 0,
                    minutes: 0,
                    seconds: 0
                });
            }
        },
        {
            name: 'intervalToDuration',
            label: 'returns correct duration for Apr 30 to May 31 interval',
            source: 'src/intervalToDuration/test.ts',
            input: '(fn({\n          start: new Date(2021, 3, 30),\n          end: new Date(2021, 4, 31)\n        }))',
            run: function (fn) {
                return (fn({
                    start: new Date(2021, 3, 30),
                    end: new Date(2021, 4, 31)
                }));
            },
            expected: function () {
                return ({
                    years: 0,
                    months: 1,
                    days: 1,
                    hours: 0,
                    minutes: 0,
                    seconds: 0
                });
            }
        },
        {
            name: 'intervalToDuration',
            label: "throws a RangeError if interval's start date invalid",
            source: 'src/intervalToDuration/test.ts',
            input: 'fn(({\n      start: new Date(NaN),\n      end: new Date(2020, 0, 1)\n    }))',
            throws: 'RangeError',
            run: function (fn) {
                return fn(({
                    start: new Date(NaN),
                    end: new Date(2020, 0, 1)
                }));
            }
        },
        {
            name: 'milliseconds',
            label: 'converts years to milliseconds',
            source: 'src/milliseconds/test.ts',
            input: '(fn({ years: 2 }))',
            run: function (fn) {
                return (fn({ years: 2 }));
            },
            expected: function () {
                return 63113904000;
            }
        },
        {
            name: 'milliseconds',
            label: 'converts hours to milliseconds',
            source: 'src/milliseconds/test.ts',
            input: '(fn({ hours: 2 }))',
            run: function (fn) {
                return (fn({ hours: 2 }));
            },
            expected: function () {
                return 7200000;
            }
        },
        {
            name: 'milliseconds',
            label: 'returns 0 for an empty duration',
            source: 'src/milliseconds/test.ts',
            input: '(fn({}))',
            run: function (fn) {
                return (fn({}));
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'millisecondsToHours',
            label: 'converts milliseconds to hours',
            source: 'src/millisecondsToHours/test.ts',
            input: 'fn(3600000)',
            run: function (fn) {
                return fn(3600000);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'millisecondsToHours',
            label: 'uses floor rounding',
            source: 'src/millisecondsToHours/test.ts',
            input: 'fn(3599999)',
            run: function (fn) {
                return fn(3599999);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'millisecondsToHours',
            label: 'handles border values',
            source: 'src/millisecondsToHours/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'millisecondsToMinutes',
            label: 'converts milliseconds to minutes',
            source: 'src/millisecondsToMinutes/test.ts',
            input: 'fn(60000)',
            run: function (fn) {
                return fn(60000);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'millisecondsToMinutes',
            label: 'uses floor rounding',
            source: 'src/millisecondsToMinutes/test.ts',
            input: 'fn(59999)',
            run: function (fn) {
                return fn(59999);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'millisecondsToMinutes',
            label: 'handles border values',
            source: 'src/millisecondsToMinutes/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'millisecondsToSeconds',
            label: 'converts milliseconds to seconds',
            source: 'src/millisecondsToSeconds/test.ts',
            input: 'fn(1000)',
            run: function (fn) {
                return fn(1000);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'millisecondsToSeconds',
            label: 'uses floor rounding',
            source: 'src/millisecondsToSeconds/test.ts',
            input: 'fn(999)',
            run: function (fn) {
                return fn(999);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'millisecondsToSeconds',
            label: 'handles border values',
            source: 'src/millisecondsToSeconds/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'minutesToHours',
            label: 'converts minutes to hours',
            source: 'src/minutesToHours/test.ts',
            input: 'fn(60)',
            run: function (fn) {
                return fn(60);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'minutesToHours',
            label: 'uses floor rounding',
            source: 'src/minutesToHours/test.ts',
            input: 'fn(59)',
            run: function (fn) {
                return fn(59);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'minutesToHours',
            label: 'handles border values',
            source: 'src/minutesToHours/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'minutesToMilliseconds',
            label: 'converts minutes to milliseconds',
            source: 'src/minutesToMilliseconds/test.ts',
            input: 'fn(1)',
            run: function (fn) {
                return fn(1);
            },
            expected: function () {
                return 60000;
            }
        },
        {
            name: 'minutesToMilliseconds',
            label: 'uses floor rounding',
            source: 'src/minutesToMilliseconds/test.ts',
            input: 'fn(0.123456)',
            run: function (fn) {
                return fn(0.123456);
            },
            expected: function () {
                return 7407;
            }
        },
        {
            name: 'minutesToMilliseconds',
            label: 'handles border values',
            source: 'src/minutesToMilliseconds/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'minutesToSeconds',
            label: 'converts minutes to seconds',
            source: 'src/minutesToSeconds/test.ts',
            input: 'fn(1)',
            run: function (fn) {
                return fn(1);
            },
            expected: function () {
                return 60;
            }
        },
        {
            name: 'minutesToSeconds',
            label: 'uses floor rounding',
            source: 'src/minutesToSeconds/test.ts',
            input: 'fn(0.123456)',
            run: function (fn) {
                return fn(0.123456);
            },
            expected: function () {
                return 7;
            }
        },
        {
            name: 'minutesToSeconds',
            label: 'handles border values',
            source: 'src/minutesToSeconds/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'monthsToQuarters',
            label: 'converts months to quarters',
            source: 'src/monthsToQuarters/test.ts',
            input: 'fn(3)',
            run: function (fn) {
                return fn(3);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'monthsToQuarters',
            label: 'uses floor rounding',
            source: 'src/monthsToQuarters/test.ts',
            input: 'fn(2)',
            run: function (fn) {
                return fn(2);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'monthsToQuarters',
            label: 'handles border values',
            source: 'src/monthsToQuarters/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'monthsToYears',
            label: 'converts months to years',
            source: 'src/monthsToYears/test.ts',
            input: 'fn(12)',
            run: function (fn) {
                return fn(12);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'monthsToYears',
            label: 'uses floor rounding',
            source: 'src/monthsToYears/test.ts',
            input: 'fn(11)',
            run: function (fn) {
                return fn(11);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'monthsToYears',
            label: 'handles border values',
            source: 'src/monthsToYears/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'quartersToMonths',
            label: 'converts quarters to months',
            source: 'src/quartersToMonths/test.ts',
            input: 'fn(1)',
            run: function (fn) {
                return fn(1);
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'quartersToMonths',
            label: 'uses floor rounding',
            source: 'src/quartersToMonths/test.ts',
            input: 'fn(0.3)',
            run: function (fn) {
                return fn(0.3);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'quartersToMonths',
            label: 'handles border values',
            source: 'src/quartersToMonths/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'quartersToYears',
            label: 'converts quarters to years',
            source: 'src/quartersToYears/test.ts',
            input: 'fn(4)',
            run: function (fn) {
                return fn(4);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'quartersToYears',
            label: 'uses floor rounding',
            source: 'src/quartersToYears/test.ts',
            input: 'fn(3)',
            run: function (fn) {
                return fn(3);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'quartersToYears',
            label: 'handles border values',
            source: 'src/quartersToYears/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'roundToNearestMinutes',
            label: 'rounds given date to the nearest minute by default',
            source: 'src/roundToNearestMinutes/test.ts',
            input: '(fn(\n      new Date(2014, 6  , 10, 12, 16, 16)\n    ))',
            legacy: 'roundToNearestMinutes',
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 10, 12, 16, 16)
                ));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 16, 0);
            }
        },
        {
            name: 'roundToNearestMinutes',
            label: 'rounds according to the passed mode - floor',
            source: 'src/roundToNearestMinutes/test.ts',
            input: "(fn(\n      new Date(2014, 6  , 10, 12, 10, 30, 5),\n      { roundingMethod: 'floor' }\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 10, 12, 10, 30, 5),
                    { roundingMethod: 'floor' }
                ));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 11, 0);
            }
        },
        {
            name: 'roundToNearestMinutes',
            label: 'rounds according to the passed mode - trunc - when nearestTo is provided',
            source: 'src/roundToNearestMinutes/test.ts',
            input: "(fn(\n      new Date(2014, 6  , 10, 12, 10, 30, 5),\n      { nearestTo: 10, roundingMethod: 'trunc' }\n    ))",
            run: function (fn) {
                return (fn(
                    new Date(2014, 6, 10, 12, 10, 30, 5),
                    { nearestTo: 10, roundingMethod: 'trunc' }
                ));
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 10, 0);
            }
        },
        {
            name: 'roundToNearestMinutes',
            label: 'returns `Invalid Date` if the given date is invalid',
            source: 'src/roundToNearestMinutes/test.ts',
            input: '(fn(new Date(NaN)))',
            invalid: true,
            run: function (fn) {
                return (fn(new Date(NaN)));
            }
        },
        {
            name: 'roundToNearestMinutes',
            label: 'throws `RangeError` if nearestTo is not between 1 and 30',
            source: 'src/roundToNearestMinutes/test.ts',
            input: 'fn((new Date(2014, 6  , 10, 12, 10, 30)), { nearestTo: 31 })',
            throws: 'RangeError',
            run: function (fn) {
                return fn((new Date(2014, 6, 10, 12, 10, 30)), { nearestTo: 31 });
            }
        },
        {
            name: 'secondsToHours',
            label: 'converts seconds to hours',
            source: 'src/secondsToHours/test.ts',
            input: 'fn(3600)',
            run: function (fn) {
                return fn(3600);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'secondsToHours',
            label: 'uses floor rounding',
            source: 'src/secondsToHours/test.ts',
            input: 'fn(3599)',
            run: function (fn) {
                return fn(3599);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'secondsToHours',
            label: 'handles border values',
            source: 'src/secondsToHours/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'secondsToMilliseconds',
            label: 'converts seconds to milliseconds',
            source: 'src/secondsToMilliseconds/test.ts',
            input: 'fn(1)',
            run: function (fn) {
                return fn(1);
            },
            expected: function () {
                return 1000;
            }
        },
        {
            name: 'secondsToMilliseconds',
            label: 'handles border values',
            source: 'src/secondsToMilliseconds/test.ts',
            input: 'fn(1.5)',
            run: function (fn) {
                return fn(1.5);
            },
            expected: function () {
                return 1500;
            }
        },
        {
            name: 'secondsToMilliseconds',
            label: 'handles border values',
            source: 'src/secondsToMilliseconds/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'secondsToMinutes',
            label: 'converts seconds to minutes',
            source: 'src/secondsToMinutes/test.ts',
            input: 'fn(60)',
            run: function (fn) {
                return fn(60);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'secondsToMinutes',
            label: 'uses floor rounding',
            source: 'src/secondsToMinutes/test.ts',
            input: 'fn(59)',
            run: function (fn) {
                return fn(59);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'secondsToMinutes',
            label: 'handles border values',
            source: 'src/secondsToMinutes/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'weeksToDays',
            label: 'converts weeks to days',
            source: 'src/weeksToDays/test.ts',
            input: 'fn(1)',
            run: function (fn) {
                return fn(1);
            },
            expected: function () {
                return 7;
            }
        },
        {
            name: 'weeksToDays',
            label: 'uses floor rounding',
            source: 'src/weeksToDays/test.ts',
            input: 'fn(0.1)',
            run: function (fn) {
                return fn(0.1);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'weeksToDays',
            label: 'handles border values',
            source: 'src/weeksToDays/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'yearsToMonths',
            label: 'converts years to months',
            source: 'src/yearsToMonths/test.ts',
            input: 'fn(1)',
            run: function (fn) {
                return fn(1);
            },
            expected: function () {
                return 12;
            }
        },
        {
            name: 'yearsToMonths',
            label: 'uses floor rounding',
            source: 'src/yearsToMonths/test.ts',
            input: 'fn(0.1)',
            run: function (fn) {
                return fn(0.1);
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'yearsToMonths',
            label: 'handles border values',
            source: 'src/yearsToMonths/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'yearsToQuarters',
            label: 'converts years to quarters',
            source: 'src/yearsToQuarters/test.ts',
            input: 'fn(1)',
            run: function (fn) {
                return fn(1);
            },
            expected: function () {
                return 4;
            }
        },
        {
            name: 'yearsToQuarters',
            label: 'uses floor rounding',
            source: 'src/yearsToQuarters/test.ts',
            input: 'fn(0.2)',
            run: function (fn) {
                return fn(0.2);
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'yearsToQuarters',
            label: 'handles border values',
            source: 'src/yearsToQuarters/test.ts',
            input: 'fn(0)',
            run: function (fn) {
                return fn(0);
            },
            expected: function () {
                return 0;
            }
        }
    ];
}

module.exports = cases;
