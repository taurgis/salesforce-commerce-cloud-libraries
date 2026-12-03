'use strict';

/**
 * Behaviour callers hit when moving from the v2.0.0-beta.4 cartridge to 2.30.0.
 * Token examples are the assertions in src/format/test.ts and src/parse/test.ts.
 * The beta.4 tests called format.bind without invoking it, so these call format and parse.
 * @returns {Array<Object>} cases
 */
function cases() {
    var date = new Date(1986, 3, 4, 10, 32, 55, 123);
    return [
        {
            name: 'format',
            label: 'YYYY throws unless useAdditionalWeekYearTokens is set',
            source: 'src/format/test.ts',
            input: "format(1986-04-04, 'YYYY-MM-dd')",
            throws: 'RangeError',
            message: 'Use `yyyy` instead of `YYYY`',
            run: function (fn) {
                return fn(date, 'YYYY-MM-dd');
            }
        },
        {
            name: 'format',
            label: 'YY throws unless useAdditionalWeekYearTokens is set',
            source: 'src/format/test.ts',
            input: "format(1986-04-04, 'YY-MM-dd')",
            throws: 'RangeError',
            message: 'Use `yy` instead of `YY`',
            run: function (fn) {
                return fn(date, 'YY-MM-dd');
            }
        },
        {
            name: 'format',
            label: 'D throws unless useAdditionalDayOfYearTokens is set',
            source: 'src/format/test.ts',
            input: "format(1986-04-04, 'yyyy-MM-D')",
            throws: 'RangeError',
            message: 'Use `d` instead of `D`',
            run: function (fn) {
                return fn(date, 'yyyy-MM-D');
            }
        },
        {
            name: 'format',
            label: 'DD throws unless useAdditionalDayOfYearTokens is set',
            source: 'src/format/test.ts',
            input: "format(1986-04-04, 'yyyy-MM-DD')",
            throws: 'RangeError',
            message: 'Use `dd` instead of `DD`',
            run: function (fn) {
                return fn(date, 'yyyy-MM-DD');
            }
        },
        {
            name: 'format',
            label: 'allows YYYY when useAdditionalWeekYearTokens is set',
            source: 'src/format/test.ts',
            input: "format(2013-12-29, 'YYYY', { useAdditionalWeekYearTokens: true })",
            run: function (fn) {
                return fn(new Date(2013, 11, 29), 'YYYY', { useAdditionalWeekYearTokens: true });
            },
            expected: function () {
                return '2014';
            }
        },
        {
            name: 'format',
            label: 'calendar year stays yyyy',
            source: 'src/format/test.ts',
            input: "format(1986-04-04, 'yyyy-MM-dd')",
            run: function (fn) {
                return fn(date, 'yyyy-MM-dd');
            },
            expected: function () {
                return '1986-04-04';
            }
        },
        {
            name: 'format',
            label: 'allows D when useAdditionalDayOfYearTokens is set',
            source: 'src/format/test.ts',
            input: "format(1986-04-04, 'D', { useAdditionalDayOfYearTokens: true })",
            run: function (fn) {
                return fn(date, 'D', { useAdditionalDayOfYearTokens: true });
            },
            expected: function () {
                return '94';
            }
        },
        {
            name: 'format',
            label: 'day of month stays dd',
            source: 'src/format/test.ts',
            input: "format(1986-04-04, 'd do dd')",
            run: function (fn) {
                return fn(date, 'd do dd');
            },
            expected: function () {
                return '4 4th 04';
            }
        },
        {
            name: 'format',
            label: 'throws RangeError if the time value is invalid',
            source: 'src/format/test.ts',
            input: "format(Invalid Date, 'yyyy-MM-dd')",
            throws: 'RangeError',
            message: 'Invalid time value',
            run: function (fn) {
                return fn(new Date(NaN), 'yyyy-MM-dd');
            }
        },
        {
            name: 'parse',
            label: 'YYYY throws unless useAdditionalWeekYearTokens is set',
            source: 'src/parse/test.ts',
            input: "parse('2016 1', 'YYYY w', ref)",
            throws: 'RangeError',
            message: 'Use `yyyy` instead of `YYYY`',
            run: function (fn) {
                return fn('2016 1', 'YYYY w', new Date(1986, 3, 4));
            }
        },
        {
            name: 'parse',
            label: 'DD throws unless useAdditionalDayOfYearTokens is set',
            source: 'src/parse/test.ts',
            input: "parse('2016 05', 'yyyy DD', ref)",
            throws: 'RangeError',
            message: 'Use `dd` instead of `DD`',
            run: function (fn) {
                return fn('2016 05', 'yyyy DD', new Date(1986, 3, 4));
            }
        },
        {
            name: 'parse',
            label: 'allows D when useAdditionalDayOfYearTokens is set',
            source: 'src/parse/test.ts',
            input: "parse('2016 5', 'yyyy D', ref, { useAdditionalDayOfYearTokens: true })",
            run: function (fn) {
                return fn('2016 5', 'yyyy D', new Date(1986, 3, 4, 10, 32, 0, 900), {
                    useAdditionalDayOfYearTokens: true
                });
            },
            expected: function () {
                return new Date(2016, 0, 5);
            }
        },
        {
            name: 'parse',
            label: 'allows YYYY when useAdditionalWeekYearTokens is set',
            source: 'src/parse/test.ts',
            input: "parse('2016 1', 'YYYY w', ref, { useAdditionalWeekYearTokens: true })",
            run: function (fn) {
                return fn('2016 1', 'YYYY w', new Date(1986, 3, 4, 10, 32, 0, 900), {
                    useAdditionalWeekYearTokens: true
                });
            },
            expected: function () {
                return new Date(2015, 11, 27);
            }
        },
        {
            name: 'addDays',
            label: 'a date string is not accepted; parseISO parses it',
            source: 'src/toDate/index.js',
            input: "addDays('2014-09-01', 1)",
            invalid: true,
            run: function (fn) {
                return fn('2014-09-01', 1);
            }
        },
        {
            name: 'addMonths',
            label: 'clamps to the last day when the target month is shorter',
            source: 'src/addMonths/test.ts',
            input: 'addMonths(new Date(2014, 11, 31), 2)',
            run: function (fn) {
                return fn(new Date(2014, 11, 31), 2);
            },
            expected: function () {
                return new Date(2015, 1, 28);
            }
        },
        {
            name: 'differenceInDays',
            label: 'less than 24 hours across midnight is not a full day',
            source: 'src/differenceInDays/test.ts',
            input: 'differenceInDays(2014-09-05 00:00, 2014-09-04 23:59)',
            run: function (fn) {
                return fn(new Date(2014, 8, 5, 0, 0), new Date(2014, 8, 4, 23, 59));
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'differenceInHours',
            label: 'roundingMethod ceil counts a partial hour',
            source: 'src/differenceInHours/test.ts',
            input: 'differenceInHours(..., { roundingMethod: "ceil" })',
            run: function (fn) {
                return fn(
                    new Date(2021, 6, 22, 7, 1, 29, 976),
                    new Date(2021, 6, 22, 6, 1, 28, 173),
                    { roundingMethod: 'ceil' }
                );
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'differenceInHours',
            label: 'the default roundingMethod is trunc',
            source: 'src/differenceInHours/test.ts',
            input: 'differenceInHours(same pair, no roundingMethod)',
            run: function (fn) {
                return fn(
                    new Date(2021, 6, 22, 7, 1, 29, 976),
                    new Date(2021, 6, 22, 6, 1, 28, 173)
                );
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'areIntervalsOverlapping',
            label: 'a shared endpoint overlaps only when inclusive is true',
            source: 'src/areIntervalsOverlapping/test.ts',
            input: 'areIntervalsOverlapping(touching intervals, { inclusive: true })',
            run: function (fn) {
                var left = {
                    start: new Date(2016, 10, 10, 13, 0, 0),
                    end: new Date(2016, 11, 3, 15, 0, 0)
                };
                var right = {
                    start: new Date(2016, 11, 3, 15, 0, 0),
                    end: new Date(2016, 11, 14, 13, 0, 0)
                };
                return {
                    exclusive: fn(left, right),
                    inclusive: fn(left, right, { inclusive: true })
                };
            },
            expected: function () {
                return { exclusive: false, inclusive: true };
            }
        },
        {
            name: 'roundToNearestMinutes',
            label: 'roundingMethod floor keeps the earlier minute',
            source: 'src/roundToNearestMinutes/test.ts',
            input: 'roundToNearestMinutes(2014-07-10 12:10:30.005, { roundingMethod: "floor" })',
            run: function (fn) {
                return fn(new Date(2014, 6, 10, 12, 10, 30, 5), { roundingMethod: 'floor' });
            },
            expected: function () {
                return new Date(2014, 6, 10, 12, 11, 0);
            }
        },
        {
            name: 'intervalToDuration',
            label: 'a reversed interval still returns positive components',
            source: 'src/intervalToDuration/test.ts',
            input: 'intervalToDuration({ start: 1968-04-04, end: 1929-01-15 })',
            run: function (fn) {
                return fn({
                    start: new Date(1968, 3, 4, 19, 5, 0),
                    end: new Date(1929, 0, 15, 12, 0, 0)
                });
            },
            expected: function () {
                return {
                    years: 39,
                    months: 2,
                    days: 20,
                    hours: 7,
                    minutes: 5,
                    seconds: 0
                };
            }
        }
    ];
}

module.exports = cases;
