'use strict';

/**
 * Cases the upstream extractor could not lift, plus fp, the Dutch locale,
 * protected tokens, and the site-offset helper.
 * Expected values are taken from the date-fns 2.30.0 tests named in `source`.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'isDate',
            label: 'returns true if the given value is a date object',
            source: 'src/isDate/test.ts',
            input: 'isDate(new Date(2014, 0, 1))',
            run: function (fn) {
                return fn(new Date(2014, 0, 1));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isDate',
            label: 'returns true if the given value is an Invalid Date',
            source: 'src/isDate/test.ts',
            input: 'isDate(new Date(NaN))',
            run: function (fn) {
                return fn(new Date(NaN));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isDate',
            label: 'returns false if the given value is not a date object',
            source: 'src/isDate/test.ts',
            input: 'isDate(0), isDate(null), isDate({})',
            run: function (fn) {
                return fn(0) === false && fn(null) === false && fn({}) === false;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isDate',
            label: 'throws TypeError exception if passed less than 1 argument',
            source: 'src/isDate/test.ts',
            input: 'isDate()',
            throws: 'TypeError',
            run: function (fn) {
                return fn();
            }
        },
        {
            name: 'isMatch',
            label: 'accepts a dd-MM-yyyy format against 22-02-1998',
            source: 'src/isMatch/test.ts',
            input: "isMatch('22-02-1998', 'dd-MM-yyyy')",
            run: function (fn) {
                return fn('22-02-1998', 'dd-MM-yyyy');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'isMatch',
            label: 'reject a yyyy-dd-MM format against 22-02-1998',
            source: 'src/isMatch/test.ts',
            input: "isMatch('22-02-1998', 'yyyy-dd-MM')",
            run: function (fn) {
                return fn('22-02-1998', 'yyyy-dd-MM');
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'isMatch',
            label: 'throws TypeError when the format string is missing',
            source: 'src/isMatch/index.ts',
            input: "isMatch('22-02-1998')",
            throws: 'TypeError',
            run: function (fn) {
                return fn('22-02-1998');
            }
        },
        {
            name: 'getDefaultOptions',
            label: 'returns an empty object',
            source: 'src/getDefaultOptions/test.ts',
            input: 'getDefaultOptions()',
            run: function (fn) {
                var setDefaultOptions = require('date-fns/setDefaultOptions');
                setDefaultOptions({
                    weekStartsOn: undefined,
                    firstWeekContainsDate: undefined,
                    locale: undefined
                });
                return Object.keys(fn()).length;
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'getDefaultOptions',
            label: 'returns a clone, so mutating it does not change the stored option',
            source: 'src/getDefaultOptions/test.ts',
            input: 'setDefaultOptions({ weekStartsOn: 1 }); getDefaultOptions()',
            run: function (fn) {
                var setDefaultOptions = require('date-fns/setDefaultOptions');
                setDefaultOptions({ weekStartsOn: 1 });
                var clone = fn();
                clone.weekStartsOn = 0;
                return fn().weekStartsOn;
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'setDefaultOptions',
            label: 'weekStartsOn changes startOfWeek until the option is removed',
            source: 'src/setDefaultOptions/test.ts',
            input: 'setDefaultOptions({ weekStartsOn: 1 }) then startOfWeek(2014-09-02)',
            run: function (fn) {
                var startOfWeek = require('date-fns/startOfWeek');
                var date = new Date(2014, 8, 2, 11, 55, 0);
                fn({ weekStartsOn: 1 });
                var monday = startOfWeek(date);
                fn({ weekStartsOn: undefined });
                var sunday = startOfWeek(date);
                return {
                    monday: monday.getFullYear() + '-' + monday.getMonth() + '-' + monday.getDate(),
                    sunday: sunday.getFullYear() + '-' + sunday.getMonth() + '-' + sunday.getDate()
                };
            },
            expected: function () {
                return { monday: '2014-8-1', sunday: '2014-7-31' };
            }
        },
        {
            name: 'intlFormat',
            label: 'matches Intl.DateTimeFormat, or throws when Intl is missing',
            source: 'src/intlFormat/test.ts',
            input: 'intlFormat(new Date(2019, 9, 4, 12, 30, 13, 456))',
            run: function (fn) {
                var date = new Date(2019, 9, 4, 12, 30, 13, 456);
                if (typeof Intl === 'undefined' || typeof Intl.DateTimeFormat !== 'function') {
                    try {
                        fn(date);
                        return 'NO_THROW';
                    } catch (error) {
                        return 'THREW';
                    }
                }
                return fn(date) === new Intl.DateTimeFormat().format(date);
            },
            expected: function () {
                if (typeof Intl === 'undefined' || typeof Intl.DateTimeFormat !== 'function') return 'THREW';
                return true;
            }
        },
        {
            name: 'intlFormat',
            label: 'matches an en-US numeric format when Intl exists',
            source: 'src/intlFormat/test.ts',
            input: "intlFormat(date, { year, month, day }, { locale: 'en-US' })",
            run: function (fn) {
                var date = new Date(2019, 9, 4, 12, 30, 13, 456);
                var options = { year: 'numeric', month: 'numeric', day: 'numeric' };
                if (typeof Intl === 'undefined' || typeof Intl.DateTimeFormat !== 'function') {
                    try {
                        fn(date, options, { locale: 'en-US' });
                        return 'NO_THROW';
                    } catch (error) {
                        return 'THREW';
                    }
                }
                return fn(date, options, { locale: 'en-US' }) === new Intl.DateTimeFormat('en-US', options).format(date);
            },
            expected: function () {
                if (typeof Intl === 'undefined' || typeof Intl.DateTimeFormat !== 'function') return 'THREW';
                return true;
            }
        },
        {
            name: 'intlFormat',
            label: 'throws TypeError exception if passed less than 1 argument',
            source: 'src/intlFormat/index.ts',
            input: 'intlFormat()',
            throws: 'TypeError',
            run: function (fn) {
                return fn();
            }
        },
        {
            name: 'intlFormatDistance',
            label: 'outputs now for equal dates, or throws when Intl is missing',
            source: 'src/intlFormatDistance/test.ts',
            input: 'intlFormatDistance(1986-04-05 10:30, the same date)',
            run: function (fn) {
                var date = new Date(1986, 3, 5, 10, 30, 0);
                if (typeof Intl === 'undefined' || typeof Intl.RelativeTimeFormat !== 'function') {
                    try {
                        fn(date, date);
                        return 'NO_THROW';
                    } catch (error) {
                        return 'THREW';
                    }
                }
                return fn(date, date);
            },
            expected: function () {
                if (typeof Intl === 'undefined' || typeof Intl.RelativeTimeFormat !== 'function') return 'THREW';
                return 'now';
            }
        },
        {
            name: 'intlFormatDistance',
            label: 'works with future single second',
            source: 'src/intlFormatDistance/test.ts',
            input: 'intlFormatDistance(10:30:01, 10:30:00)',
            run: function (fn) {
                if (typeof Intl === 'undefined' || typeof Intl.RelativeTimeFormat !== 'function') {
                    try {
                        fn(new Date(1986, 3, 5, 10, 30, 1), new Date(1986, 3, 5, 10, 30, 0));
                        return 'NO_THROW';
                    } catch (error) {
                        return 'THREW';
                    }
                }
                return fn(new Date(1986, 3, 5, 10, 30, 1), new Date(1986, 3, 5, 10, 30, 0));
            },
            expected: function () {
                if (typeof Intl === 'undefined' || typeof Intl.RelativeTimeFormat !== 'function') return 'THREW';
                return 'in 1 second';
            }
        },
        {
            name: 'fp/addDays',
            label: 'curries the amount and takes the date last',
            source: 'src/fp/addDays/index.ts',
            input: 'fp.addDays(10)(new Date(2014, 8, 1))',
            run: function (fn) {
                return fn(10)(new Date(2014, 8, 1));
            },
            expected: function () {
                return new Date(2014, 8, 11);
            }
        },
        {
            name: 'fp/subMonths',
            label: 'curries the amount and takes the date last',
            source: 'src/fp/subMonths/index.ts',
            input: 'fp.subMonths(1)(new Date(2015, 1, 1))',
            run: function (fn) {
                return fn(1)(new Date(2015, 1, 1));
            },
            expected: function () {
                return new Date(2015, 0, 1);
            }
        },
        {
            name: 'fp/format',
            label: 'curries the format string and takes the date last',
            source: 'src/fp/format/index.ts',
            input: "fp.format('yyyy-MM-dd')(new Date(2014, 6, 2))",
            run: function (fn) {
                return fn('yyyy-MM-dd')(new Date(2014, 6, 2));
            },
            expected: function () {
                return '2014-07-02';
            }
        },
        {
            name: 'fp/formatWithOptions',
            label: 'curries locale options, then the format, then the date',
            source: 'src/fp/formatWithOptions/index.ts',
            input: "fp.formatWithOptions({ locale: nl })('dd MMMM yyyy')(new Date(2014, 6, 2))",
            run: function (fn) {
                var nl = require('date-fns/locale/nl/index');
                return fn({ locale: nl })('dd MMMM yyyy')(new Date(2014, 6, 2));
            },
            expected: function () {
                return '02 juli 2014';
            }
        },
        {
            name: 'fp/parseISO',
            label: 'parses an ISO date with the value last',
            source: 'src/fp/parseISO/index.ts',
            input: "fp.parseISO('2014-02-11T11:30:30')",
            run: function (fn) {
                return fn('2014-02-11T11:30:30');
            },
            expected: function () {
                return new Date(2014, 1, 11, 11, 30, 30);
            }
        },
        {
            name: 'fp/isSameDay',
            label: 'compares the later date against the earlier one',
            source: 'src/fp/isSameDay/index.ts',
            input: 'fp.isSameDay(new Date(2014, 8, 5))(new Date(2014, 8, 5, 23))',
            run: function (fn) {
                return fn(new Date(2014, 8, 5))(new Date(2014, 8, 5, 23));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'fp/differenceInCalendarDays',
            label: 'subtracts with the earlier date curried first',
            source: 'src/fp/differenceInCalendarDays/index.ts',
            input: 'fp.differenceInCalendarDays(new Date(2014, 8, 1))(new Date(2014, 8, 5))',
            run: function (fn) {
                return fn(new Date(2014, 8, 1))(new Date(2014, 8, 5));
            },
            expected: function () {
                return 4;
            }
        },
        {
            name: 'fp/isWithinInterval',
            label: 'takes the interval first and the date last',
            source: 'src/fp/isWithinInterval/index.ts',
            input: 'fp.isWithinInterval(interval)(new Date(2014, 0, 3))',
            run: function (fn) {
                return fn({
                    start: new Date(2014, 0, 1),
                    end: new Date(2014, 0, 7)
                })(new Date(2014, 0, 3));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'fp/min',
            label: 'returns the earliest date in the array',
            source: 'src/min/test.ts',
            input: 'fp.min([1989-07-10, 1987-02-11])',
            run: function (fn) {
                return fn([new Date(1989, 6, 10), new Date(1987, 1, 11)]);
            },
            expected: function () {
                return new Date(1987, 1, 11);
            }
        },
        {
            name: 'fp/endOfMonth',
            label: 'returns the end of the month of the date',
            source: 'src/endOfMonth/test.ts',
            input: 'fp.endOfMonth(new Date(2014, 8, 2, 11, 55))',
            run: function (fn) {
                return fn(new Date(2014, 8, 2, 11, 55));
            },
            expected: function () {
                return new Date(2014, 8, 30, 23, 59, 59, 999);
            }
        },
        {
            name: 'fp/getISOWeek',
            label: 'returns the ISO week of the date',
            source: 'src/getISOWeek/test.ts',
            input: 'fp.getISOWeek(new Date(2005, 0, 1))',
            run: function (fn) {
                return fn(new Date(2005, 0, 1));
            },
            expected: function () {
                return 53;
            }
        },
        {
            name: 'fp/nextWednesday',
            label: 'returns the next Wednesday when the day is given last',
            source: 'src/nextWednesday/test.ts',
            input: 'fp.nextWednesday(new Date(2014, 8, 2))',
            run: function (fn) {
                return fn(new Date(2014, 8, 2));
            },
            expected: function () {
                return new Date(2014, 8, 3);
            }
        },
        {
            name: 'format',
            label: 'Dutch month name from the nl locale snapshot',
            source: 'src/locale/nl/snapshot.md',
            legacy: 'formatBE',
            input: "format(new Date(2014, 6, 2), 'dd MMMM yyyy', { locale: nl })",
            run: function () {
                var format = require('date-fns/format');
                var nl = require('date-fns/locale/nl/index');
                return format(new Date(2014, 6, 2), 'dd MMMM yyyy', { locale: nl });
            },
            expected: function () {
                return '02 juli 2014';
            }
        },
        {
            name: 'format',
            label: 'Dutch MMMM for July is juli',
            source: 'src/locale/nl/snapshot.md',
            input: "format(new Date(2019, 6, 10), 'MMMM', { locale: nl })",
            run: function () {
                var format = require('date-fns/format');
                var nl = require('date-fns/locale/nl/index');
                return format(new Date(2019, 6, 10), 'MMMM', { locale: nl });
            },
            expected: function () {
                return 'juli';
            }
        },
        {
            name: 'formatDistance',
            label: 'Dutch about-one-hour distance',
            source: 'src/locale/nl/_lib/formatDistance/index.ts',
            input: 'formatDistance(11:32, 10:32, { locale: nl })',
            run: function () {
                var formatDistance = require('date-fns/formatDistance');
                var nl = require('date-fns/locale/nl/index');
                return formatDistance(
                    new Date(1986, 3, 4, 11, 32, 0),
                    new Date(1986, 3, 4, 10, 32, 0),
                    { locale: nl }
                );
            },
            expected: function () {
                return 'ongeveer 1 uur';
            }
        },
        {
            name: 'parse',
            label: 'parses a Dutch month name',
            source: 'src/locale/nl/snapshot.md',
            input: "parse('11 juli 1987', 'dd MMMM yyyy', ref, { locale: nl })",
            run: function () {
                var parse = require('date-fns/parse');
                var nl = require('date-fns/locale/nl/index');
                return parse('11 juli 1987', 'dd MMMM yyyy', new Date(2000, 0, 1), { locale: nl });
            },
            expected: function () {
                return new Date(1987, 6, 11);
            }
        },
        {
            name: 'serverOffSet',
            label: 'adds the site timezone offset in hours',
            source: 'cartridges/date-fns/serverOffSet.js',
            input: 'serverOffSet(new Date(2014, 6, 10, 23, 0))',
            run: function () {
                var serverOffSet = require('date-fns/serverOffSet');
                return serverOffSet(new Date(2014, 6, 10, 23, 0));
            },
            expected: function () {
                var Site = require('dw/system/Site');
                var hours = Site.getCurrent().getTimezoneOffset() / 3600000;
                return new Date(2014, 6, 10, 23 + hours, 0);
            }
        },
        {
            name: 'clamp',
            label: 'returns the start date when the date is less than start',
            source: 'src/clamp/test.ts',
            input: 'clamp(2000-02-01, { start: 2001-02-01, end: 2020-02-01 })',
            run: function (fn) {
                return fn(new Date(2000, 1, 1), { start: new Date(2001, 1, 1), end: new Date(2020, 1, 1) });
            },
            expected: function () {
                return new Date(2001, 1, 1);
            }
        },
        {
            name: 'clamp',
            label: 'returns the date when it is inside the interval',
            source: 'src/clamp/test.ts',
            input: 'clamp(2001-02-01, { start: 2000-02-01, end: 2003-02-01 })',
            run: function (fn) {
                return fn(new Date(2001, 1, 1), { start: new Date(2000, 1, 1), end: new Date(2003, 1, 1) });
            },
            expected: function () {
                return new Date(2001, 1, 1);
            }
        },
        {
            name: 'formatISO',
            label: 'formats only the date in extended form',
            source: 'src/formatISO/test.ts',
            input: "formatISO(2019-12-11, { representation: 'date', format: 'extended' })",
            run: function (fn) {
                return fn(new Date(2019, 11, 11, 1, 0, 0, 789), { representation: 'date', format: 'extended' });
            },
            expected: function () {
                return '2019-12-11';
            }
        },
        {
            name: 'formatISO',
            label: 'formats only the date in basic form',
            source: 'src/formatISO/test.ts',
            input: "formatISO(2019-12-11, { representation: 'date', format: 'basic' })",
            run: function (fn) {
                return fn(new Date(2019, 11, 11, 1, 0, 0, 789), { representation: 'date', format: 'basic' });
            },
            expected: function () {
                return '20191211';
            }
        },
        {
            name: 'formatISODuration',
            label: 'formats one of each unit',
            source: 'src/formatISODuration/test.ts',
            input: 'formatISODuration({ years: 1, months: 1, days: 1, hours: 1, minutes: 1, seconds: 1 })',
            run: function (fn) {
                return fn({
                    years: 1, months: 1, days: 1, hours: 1, minutes: 1, seconds: 1
                });
            },
            expected: function () {
                return 'P1Y1M1DT1H1M1S';
            }
        },
        {
            name: 'formatISODuration',
            label: 'formats an arbitrary duration',
            source: 'src/formatISODuration/test.ts',
            input: 'formatISODuration({ years: 39, months: 2, days: 20, hours: 7, minutes: 5, seconds: 0 })',
            run: function (fn) {
                return fn({
                    years: 39, months: 2, days: 20, hours: 7, minutes: 5, seconds: 0
                });
            },
            expected: function () {
                return 'P39Y2M20DT7H5M0S';
            }
        },
        {
            name: 'setDefaultOptions',
            label: 'throws TypeError when called with no arguments',
            source: 'src/setDefaultOptions/index.ts',
            input: 'setDefaultOptions()',
            throws: 'TypeError',
            run: function (fn) {
                return fn();
            }
        },
        {
            name: 'endOfTomorrow',
            label: 'settles tomorrow to 23:59:59.999',
            source: 'src/endOfTomorrow/test.ts',
            input: 'endOfTomorrow()',
            clock: [2014, 8, 25, 14, 30, 45, 500],
            run: function (fn) {
                var result = fn();
                return result.getDate() + ' ' + result.getHours() + ':' + result.getMinutes() + ':' + result.getSeconds();
            },
            expected: function () {
                return '26 23:59:59';
            }
        },
        {
            name: 'endOfYesterday',
            label: 'settles yesterday to 23:59:59.999',
            source: 'src/endOfYesterday/test.ts',
            input: 'endOfYesterday()',
            clock: [2014, 8, 25, 14, 30, 45, 500],
            run: function (fn) {
                var result = fn();
                return result.getDate() + ' ' + result.getHours();
            },
            expected: function () {
                return '24 23';
            }
        },
        {
            name: 'startOfTomorrow',
            label: 'returns midnight at the start of tomorrow',
            source: 'src/startOfTomorrow/test.ts',
            input: 'startOfTomorrow()',
            clock: [2014, 8, 25, 14, 30, 45, 500],
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return new Date(2014, 8, 26);
            }
        },
        {
            name: 'startOfYesterday',
            label: 'returns midnight at the start of yesterday',
            source: 'src/startOfYesterday/test.ts',
            input: 'startOfYesterday()',
            clock: [2014, 8, 25, 14, 30, 45, 500],
            run: function (fn) {
                return fn();
            },
            expected: function () {
                return new Date(2014, 8, 24);
            }
        }
    ];
}

module.exports = cases;
