'use strict';

/**
 * Format and parse cases from date-fns 2.30.0.
 * Each expected value is the assertion from that function's upstream test.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'format',
            label: 'accepts a timestamp',
            source: 'src/format/test.ts',
            input: "fn((new Date(2014, 3, 4).getTime()), 'yyyy-MM-dd')",
            legacy: 'format',
            run: function (fn) {
                return fn((new Date(2014, 3, 4).getTime()), 'yyyy-MM-dd');
            },
            expected: function () {
                return '2014-04-04';
            }
        },
        {
            name: 'format',
            label: 'works ',
            source: 'src/format/test.ts',
            input: "(fn(\n          new Date(2018, 0  , 1, 0, 0, 0, 0),\n          'a aa aaa aaaa aaaaa'\n        ))",
            run: function (fn) {
                return (fn(
                    new Date(2018, 0, 1, 0, 0, 0, 0),
                    'a aa aaa aaaa aaaaa'
                ));
            },
            expected: function () {
                return 'AM AM am a.m. a';
            }
        },
        {
            name: 'format',
            label: 'allows YYYY token if useAdditionalWeekYearTokens is set to true',
            source: 'src/format/test.ts',
            input: "(fn((new Date(1986, 3  , 4, 10, 32, 55, 123)), 'YYYY-MM-dd', {\n        useAdditionalWeekYearTokens: true\n      }))",
            run: function (fn) {
                return (fn((new Date(1986, 3, 4, 10, 32, 55, 123)), 'YYYY-MM-dd', {
                    useAdditionalWeekYearTokens: true
                }));
            },
            expected: function () {
                return '1986-04-04';
            }
        },
        {
            name: 'format',
            label: 'returns a correct day number for the last day of a leap year',
            source: 'src/format/test.ts',
            input: "(fn(\n          new Date(1992, 11  , 31, 23, 59, 59, 999),\n          'D',\n          { useAdditionalDayOfYearTokens: true }\n        ))",
            run: function (fn) {
                return (fn(
                    new Date(1992, 11, 31, 23, 59, 59, 999),
                    'D',
                    { useAdditionalDayOfYearTokens: true }
                ));
            },
            expected: function () {
                return '366';
            }
        },
        {
            name: 'format',
            label: 'throws RangeError if the time value is invalid',
            source: 'src/format/test.ts',
            input: "fn(new Date(NaN), 'MMMM d, yyyy')",
            throws: 'RangeError',
            run: function (fn) {
                return fn(new Date(NaN), 'MMMM d, yyyy');
            }
        },
        {
            name: 'formatDistance',
            label: 'less than 5 seconds',
            source: 'src/formatDistance/test.ts',
            input: '(fn(\n          new Date(1986, 3, 4, 10, 32, 0),\n          new Date(1986, 3, 4, 10, 32, 3),\n          { includeSeconds: true }\n        ))',
            legacy: 'formatDistance',
            run: function (fn) {
                return (fn(
                    new Date(1986, 3, 4, 10, 32, 0),
                    new Date(1986, 3, 4, 10, 32, 3),
                    { includeSeconds: true }
                ));
            },
            expected: function () {
                return 'less than 5 seconds';
            }
        },
        {
            name: 'formatDistance',
            label: 'n days',
            source: 'src/formatDistance/test.ts',
            input: '(fn(\n        new Date(1986, 3, 4, 10, 32, 0),\n        new Date(1986, 3, 7, 10, 32, 0)\n      ))',
            run: function (fn) {
                return (fn(
                    new Date(1986, 3, 4, 10, 32, 0),
                    new Date(1986, 3, 7, 10, 32, 0)
                ));
            },
            expected: function () {
                return '3 days';
            }
        },
        {
            name: 'formatDistance',
            label: '`options.addSuffix`',
            source: 'src/formatDistance/test.ts',
            input: '(fn(\n        new Date(1986, 3, 4, 11, 32, 0),\n        new Date(1986, 3, 4, 10, 32, 0),\n        {\n          \n          addSuffix: 1\n        }\n      ))',
            run: function (fn) {
                return (fn(
                    new Date(1986, 3, 4, 11, 32, 0),
                    new Date(1986, 3, 4, 10, 32, 0),
                    {

                        addSuffix: 1
                    }
                ));
            },
            expected: function () {
                return 'in about 1 hour';
            }
        },
        {
            name: 'formatDistance',
            label: 'throws RangeError if the first date is `Invalid Date`',
            source: 'src/formatDistance/test.ts',
            input: 'fn(new Date(NaN), new Date(1986, 3, 7, 10, 32, 0))',
            throws: 'RangeError',
            run: function (fn) {
                return fn(new Date(NaN), new Date(1986, 3, 7, 10, 32, 0));
            }
        },
        {
            name: 'formatDistanceStrict',
            label: '0 seconds',
            source: 'src/formatDistanceStrict/test.ts',
            input: '(fn(\n          new Date(1986, 3, 4, 10, 32, 5),\n          new Date(1986, 3, 4, 10, 32, 5)\n        ))',
            legacy: 'formatDistanceStrict',
            run: function (fn) {
                return (fn(
                    new Date(1986, 3, 4, 10, 32, 5),
                    new Date(1986, 3, 4, 10, 32, 5)
                ));
            },
            expected: function () {
                return '0 seconds';
            }
        },
        {
            name: 'formatDistanceStrict',
            label: '5 hours',
            source: 'src/formatDistanceStrict/test.ts',
            input: "(fn(\n          new Date(1986, 3, 4, 10, 32, 0),\n          new Date(1986, 3, 4, 15, 32, 0),\n          { unit: 'hour' }\n        ))",
            run: function (fn) {
                return (fn(
                    new Date(1986, 3, 4, 10, 32, 0),
                    new Date(1986, 3, 4, 15, 32, 0),
                    { unit: 'hour' }
                ));
            },
            expected: function () {
                return '5 hours';
            }
        },
        {
            name: 'formatDistanceStrict',
            label: 'detects unit correctly for short months',
            source: 'src/formatDistanceStrict/test.ts',
            input: '(fn(\n        new Date(2018, 1  , 1),\n        new Date(2018, 2  , 1)\n      ))',
            run: function (fn) {
                return (fn(
                    new Date(2018, 1, 1),
                    new Date(2018, 2, 1)
                ));
            },
            expected: function () {
                return '28 days';
            }
        },
        {
            name: 'formatDistanceStrict',
            label: 'throws `RangeError` if the first date is `Invalid Date`',
            source: 'src/formatDistanceStrict/test.ts',
            input: 'fn(new Date(NaN),\n        new Date(1986, 3, 7, 10, 32, 0))',
            throws: 'RangeError',
            run: function (fn) {
                return fn(
                    new Date(NaN),
                    new Date(1986, 3, 7, 10, 32, 0)
                );
            }
        },
        {
            name: 'formatDistanceToNow',
            label: 'less than 5 seconds',
            source: 'src/formatDistanceToNow/test.ts',
            input: '(fn(new Date(1986, 3, 4, 10, 31, 58), {\n          includeSeconds: true\n        }))',
            clock: [1986, 3, 4, 10, 32, 0],
            run: function (fn) {
                return (fn(new Date(1986, 3, 4, 10, 31, 58), {
                    includeSeconds: true
                }));
            },
            expected: function () {
                return 'less than 5 seconds';
            }
        },
        {
            name: 'formatDistanceToNow',
            label: 'n days',
            source: 'src/formatDistanceToNow/test.ts',
            input: '(fn(new Date(1986, 3, 1, 10, 32, 0)))',
            clock: [1986, 3, 4, 10, 32, 0],
            run: function (fn) {
                return (fn(new Date(1986, 3, 1, 10, 32, 0)));
            },
            expected: function () {
                return '3 days';
            }
        },
        {
            name: 'formatDistanceToNow',
            label: '`options.addSuffix`',
            source: 'src/formatDistanceToNow/test.ts',
            input: '(fn(new Date(1986, 3, 4, 11, 32, 0), {\n        \n        addSuffix: 1\n      }))',
            clock: [1986, 3, 4, 10, 32, 0],
            run: function (fn) {
                return (fn(new Date(1986, 3, 4, 11, 32, 0), {

                    addSuffix: 1
                }));
            },
            expected: function () {
                return 'in about 1 hour';
            }
        },
        {
            name: 'formatDistanceToNow',
            label: 'throws RangeError if the passed date is `Invalid Date`',
            source: 'src/formatDistanceToNow/test.ts',
            input: 'fn(new Date(NaN))',
            clock: [1986, 3, 4, 10, 32, 0],
            throws: 'RangeError',
            run: function (fn) {
                return fn(new Date(NaN));
            }
        },
        {
            name: 'formatDistanceToNowStrict',
            label: '0 seconds',
            source: 'src/formatDistanceToNowStrict/test.ts',
            input: '(fn(\n          new Date(1986, 3, 4, 10, 32, 0)\n        ))',
            clock: [1986, 3, 4, 10, 32, 0],
            run: function (fn) {
                return (fn(
                    new Date(1986, 3, 4, 10, 32, 0)
                ));
            },
            expected: function () {
                return '0 seconds';
            }
        },
        {
            name: 'formatDistanceToNowStrict',
            label: '48 hours',
            source: 'src/formatDistanceToNowStrict/test.ts',
            input: "(fn(\n          new Date(1986, 3, 6, 10, 32, 0),\n          { unit: 'hour' }\n        ))",
            clock: [1986, 3, 4, 10, 32, 0],
            run: function (fn) {
                return (fn(
                    new Date(1986, 3, 6, 10, 32, 0),
                    { unit: 'hour' }
                ));
            },
            expected: function () {
                return '48 hours';
            }
        },
        {
            name: 'formatDistanceToNowStrict',
            label: 'detects unit correctly for short months',
            source: 'src/formatDistanceToNowStrict/test.ts',
            input: '(fn(new Date(1986, 2  , 7)))',
            clock: [1986, 3, 4, 10, 32, 0],
            run: function (fn) {
                return (fn(new Date(1986, 2, 7)));
            },
            expected: function () {
                return '28 days';
            }
        },
        {
            name: 'formatDistanceToNowStrict',
            label: 'throws `RangeError` if the date is `Invalid Date`',
            source: 'src/formatDistanceToNowStrict/test.ts',
            input: 'fn(new Date(NaN))',
            clock: [1986, 3, 4, 10, 32, 0],
            throws: 'RangeError',
            run: function (fn) {
                return fn(new Date(NaN));
            }
        },
        {
            name: 'formatDuration',
            label: 'formats full duration',
            source: 'src/formatDuration/test.ts',
            input: 'fn({\n        years: 2,\n        months: 9,\n        weeks: 1,\n        days: 7,\n        hours: 5,\n        minutes: 9,\n        seconds: 30\n      })',
            run: function (fn) {
                return fn({
                    years: 2,
                    months: 9,
                    weeks: 1,
                    days: 7,
                    hours: 5,
                    minutes: 9,
                    seconds: 30
                });
            },
            expected: function () {
                return '2 years 9 months 1 week 7 days 5 hours 9 minutes 30 seconds';
            }
        },
        {
            name: 'formatDuration',
            label: 'allows to customize the format',
            source: 'src/formatDuration/test.ts',
            input: "fn(\n        {\n          years: 2,\n          months: 9,\n          weeks: 1,\n          days: 7,\n          hours: 5,\n          minutes: 9,\n          seconds: 30\n        },\n        { format: ['months', 'weeks'] }\n      )",
            run: function (fn) {
                return fn(
                    {
                        years: 2,
                        months: 9,
                        weeks: 1,
                        days: 7,
                        hours: 5,
                        minutes: 9,
                        seconds: 30
                    },
                    { format: ['months', 'weeks'] }
                );
            },
            expected: function () {
                return '9 months 1 week';
            }
        },
        {
            name: 'formatDuration',
            label: 'allows to include zeros',
            source: 'src/formatDuration/test.ts',
            input: 'fn(\n        {\n          years: 0,\n          months: 0,\n          weeks: 1,\n          days: 0,\n          hours: 0,\n          minutes: 0,\n          seconds: 0\n        },\n        { zero: true }\n      )',
            run: function (fn) {
                return fn(
                    {
                        years: 0,
                        months: 0,
                        weeks: 1,
                        days: 0,
                        hours: 0,
                        minutes: 0,
                        seconds: 0
                    },
                    { zero: true }
                );
            },
            expected: function () {
                return '0 years 0 months 1 week 0 days 0 hours 0 minutes 0 seconds';
            }
        },
        {
            name: 'formatDuration',
            label: 'does not include zeros by default',
            source: 'src/formatDuration/test.ts',
            input: 'fn({\n        years: 0,\n        months: 0,\n        weeks: 1,\n        days: 0,\n        hours: 0,\n        minutes: 0,\n        seconds: 0\n      })',
            run: function (fn) {
                return fn({
                    years: 0,
                    months: 0,
                    weeks: 1,
                    days: 0,
                    hours: 0,
                    minutes: 0,
                    seconds: 0
                });
            },
            expected: function () {
                return '1 week';
            }
        },
        {
            name: 'formatISO',
            label: 'throws RangeError if the time value is invalid',
            source: 'src/formatISO/test.ts',
            input: 'fn(new Date(NaN))',
            throws: 'RangeError',
            run: function (fn) {
                return fn(new Date(NaN));
            }
        },
        {
            name: 'formatISO9075',
            label: 'formats ISO-9075 extended date format',
            source: 'src/formatISO9075/test.ts',
            input: 'fn((new Date(2019, 2  , 3, 19, 0, 52, 123)))',
            run: function (fn) {
                return fn((new Date(2019, 2, 3, 19, 0, 52, 123)));
            },
            expected: function () {
                return '2019-03-03 19:00:52';
            }
        },
        {
            name: 'formatISO9075',
            label: 'accepts a timestamp',
            source: 'src/formatISO9075/test.ts',
            input: 'fn((new Date(2019, 2  , 3, 19, 0, 52, 123).getTime()))',
            run: function (fn) {
                return fn((new Date(2019, 2, 3, 19, 0, 52, 123).getTime()));
            },
            expected: function () {
                return '2019-03-03 19:00:52';
            }
        },
        {
            name: 'formatISO9075',
            label: 'formats ISO-8601 basic date format',
            source: 'src/formatISO9075/test.ts',
            input: "fn((new Date(2019, 9  , 4, 12, 30, 13, 456)), { format: 'basic' })",
            run: function (fn) {
                return fn((new Date(2019, 9, 4, 12, 30, 13, 456)), { format: 'basic' });
            },
            expected: function () {
                return '20191004 123013';
            }
        },
        {
            name: 'formatISO9075',
            label: 'throws RangeError if the time value is invalid',
            source: 'src/formatISO9075/test.ts',
            input: 'fn(new Date(NaN))',
            throws: 'RangeError',
            run: function (fn) {
                return fn(new Date(NaN));
            }
        },
        {
            name: 'formatISODuration',
            label: 'returns P0Y0M0DT0H0M0S when given an empty object',
            source: 'src/formatISODuration/test.ts',
            input: '(fn({}))',
            run: function (fn) {
                return (fn({}));
            },
            expected: function () {
                return 'P0Y0M0DT0H0M0S';
            }
        },
        {
            name: 'formatRFC3339',
            label: 'formats RFC-3339 date string',
            source: 'src/formatRFC3339/test.ts',
            input: 'fn((new Date(2019, 2  , 3, 19, 0, 52, 123)))',
            run: function (fn) {
                return fn((new Date(2019, 2, 3, 19, 0, 52, 123)));
            },
            expected: function () {
                return '2019-03-03T19:00:52Z';
            }
        },
        {
            name: 'formatRFC3339',
            label: 'throws RangeError if the time value is invalid',
            source: 'src/formatRFC3339/test.ts',
            input: 'fn(new Date(NaN))',
            throws: 'RangeError',
            run: function (fn) {
                return fn(new Date(NaN));
            }
        },
        {
            name: 'formatRFC7231',
            label: 'formats RFC-7231 date string',
            source: 'src/formatRFC7231/test.ts',
            input: 'fn((new Date(Date.UTC(2019, 2, 3, 19, 0, 52))))',
            run: function (fn) {
                return fn((new Date(Date.UTC(2019, 2, 3, 19, 0, 52))));
            },
            expected: function () {
                return 'Sun, 03 Mar 2019 19:00:52 GMT';
            }
        },
        {
            name: 'formatRFC7231',
            label: 'accepts a timestamp',
            source: 'src/formatRFC7231/test.ts',
            input: 'fn((Date.UTC(2019, 9, 4, 12, 30, 13)))',
            run: function (fn) {
                return fn((Date.UTC(2019, 9, 4, 12, 30, 13)));
            },
            expected: function () {
                return 'Fri, 04 Oct 2019 12:30:13 GMT';
            }
        },
        {
            name: 'formatRFC7231',
            label: 'throws RangeError if the time value is invalid',
            source: 'src/formatRFC7231/test.ts',
            input: 'fn(new Date(NaN))',
            throws: 'RangeError',
            run: function (fn) {
                return fn(new Date(NaN));
            }
        },
        {
            name: 'formatRelative',
            label: 'accepts a timestamp',
            source: 'src/formatRelative/test.ts',
            input: 'fn((new Date(2014, 3  , 4)).getTime(), (new Date(1986, 3  , 4, 10, 32, 0, 900)).getTime())',
            legacy: 'formatRelative',
            run: function (fn) {
                return fn((new Date(2014, 3, 4)).getTime(), (new Date(1986, 3, 4, 10, 32, 0, 900)).getTime());
            },
            expected: function () {
                return '04/04/2014';
            }
        },
        {
            name: 'formatRelative',
            label: 'today',
            source: 'src/formatRelative/test.ts',
            input: '(fn(\n      new Date(1986, 3  , 4, 16, 50),\n      (new Date(1986, 3  , 4, 10, 32, 0, 900))\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(1986, 3, 4, 16, 50),
                    (new Date(1986, 3, 4, 10, 32, 0, 900))
                ));
            },
            expected: function () {
                return 'today at 4:50 PM';
            }
        },
        {
            name: 'formatRelative',
            label: 'after the next week',
            source: 'src/formatRelative/test.ts',
            input: '(fn(\n      new Date(1986, 3  , 11, 16, 50),\n      (new Date(1986, 3  , 4, 10, 32, 0, 900))\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(1986, 3, 11, 16, 50),
                    (new Date(1986, 3, 4, 10, 32, 0, 900))
                ));
            },
            expected: function () {
                return '04/11/1986';
            }
        },
        {
            name: 'formatRelative',
            label: 'before the last week',
            source: 'src/formatRelative/test.ts',
            input: '(fn(\n      new Date(1986, 2  , 28, 16, 50),\n      (new Date(1986, 3  , 4, 10, 32, 0, 900))\n    ))',
            run: function (fn) {
                return (fn(
                    new Date(1986, 2, 28, 16, 50),
                    (new Date(1986, 3, 4, 10, 32, 0, 900))
                ));
            },
            expected: function () {
                return '03/28/1986';
            }
        },
        {
            name: 'formatRelative',
            label: "throws RangeError if the date isn't valid",
            source: 'src/formatRelative/test.ts',
            input: 'fn(new Date(NaN), (new Date(1986, 3  , 4, 10, 32, 0, 900)))',
            throws: 'RangeError',
            run: function (fn) {
                return fn(new Date(NaN), (new Date(1986, 3, 4, 10, 32, 0, 900)));
            }
        },
        {
            name: 'lightFormat',
            label: 'accepts a timestamp',
            source: 'src/lightFormat/test.ts',
            input: "fn((new Date(2014, 3, 4).getTime()), 'yyyy-MM-dd')",
            legacy: 'lightFormat',
            run: function (fn) {
                return fn((new Date(2014, 3, 4).getTime()), 'yyyy-MM-dd');
            },
            expected: function () {
                return '2014-04-04';
            }
        },
        {
            name: 'lightFormat',
            label: 'works ',
            source: 'src/lightFormat/test.ts',
            input: "(fn(\n          new Date(2018, 0  , 1, 0, 0, 0, 0),\n          'a aa aaa aaaa aaaaa'\n        ))",
            run: function (fn) {
                return (fn(
                    new Date(2018, 0, 1, 0, 0, 0, 0),
                    'a aa aaa aaaa aaaaa'
                ));
            },
            expected: function () {
                return 'AM AM am a.m. a';
            }
        },
        {
            name: 'lightFormat',
            label: 'implicitly converts `formatString`',
            source: 'src/lightFormat/test.ts',
            input: "fn(\n        (new Date(2014, 3, 4)),\n        \n        (new String('yyyy-MM-dd'))\n      )",
            run: function (fn) {
                return fn(
                    new Date(2014, 3, 4),
                    Object('yyyy-MM-dd')
                );
            },
            expected: function () {
                return '2014-04-04';
            }
        },
        {
            name: 'lightFormat',
            label: 'returns empty string when the format is an empty string',
            source: 'src/lightFormat/test.ts',
            input: "fn(Date.now(), '')",
            run: function (fn) {
                return fn(new Date(2014, 0, 1), '');
            },
            expected: function () {
                return '';
            }
        },
        {
            name: 'lightFormat',
            label: "throws RangeError if the date isn't valid",
            source: 'src/lightFormat/test.ts',
            input: "fn(new Date(NaN), 'MMMM d, yyyy')",
            throws: 'RangeError',
            run: function (fn) {
                return fn(new Date(NaN), 'MMMM d, yyyy');
            }
        },
        {
            name: 'parse',
            label: 'escapes characters between the single quote characters',
            source: 'src/parse/test.ts',
            input: "(fn(\n      '2018 hello world July 2nd',\n      \"yyyy 'hello world' MMMM do\",\n      (new Date(1986, 3  , 4, 10, 32, 0, 900))\n    ))",
            legacy: 'parse',
            run: function (fn) {
                return (fn(
                    '2018 hello world July 2nd',
                    "yyyy 'hello world' MMMM do",
                    (new Date(1986, 3, 4, 10, 32, 0, 900))
                ));
            },
            expected: function () {
                return new Date(2018, 6, 2);
            }
        },
        {
            name: 'parse',
            label: 'wide',
            source: 'src/parse/test.ts',
            input: "(fn('5 p.m.', 'h aaaa', (new Date(1986, 3  , 4, 10, 32, 0, 900))))",
            run: function (fn) {
                return (fn('5 p.m.', 'h aaaa', (new Date(1986, 3, 4, 10, 32, 0, 900))));
            },
            expected: function () {
                return new Date(1986, 3, 4, 17);
            }
        },
        {
            name: 'parse',
            label: 'full date + short time',
            source: 'src/parse/test.ts',
            input: "(fn(('Friday, May 26th, 1995 at 10:32:55 AM'), ('PPPPpp'), (new Date(1986, 3  , 4, 10, 32, 0, 900))))",
            run: function (fn) {
                return (fn(('Friday, May 26th, 1995 at 10:32:55 AM'), ('PPPPpp'), (new Date(1986, 3, 4, 10, 32, 0, 900))));
            },
            expected: function () {
                return (new Date(1995, 4, 26, 10, 32, 55));
            }
        },
        {
            name: 'parse',
            label: 'three-digit zero-padding',
            source: 'src/parse/test.ts',
            input: "(fn('123', 'yyy', (new Date(1986, 3  , 4, 10, 32, 0, 900))))",
            run: function (fn) {
                return (fn('123', 'yyy', (new Date(1986, 3, 4, 10, 32, 0, 900))));
            },
            expected: function () {
                return new Date(123, 0, 1);
            }
        },
        {
            name: 'parse',
            label: 'returns `Invalid Date` for year zero',
            source: 'src/parse/test.ts',
            input: "(fn('0', 'y', (new Date(1986, 3  , 4, 10, 32, 0, 900))))",
            invalid: true,
            run: function (fn) {
                return (fn('0', 'y', (new Date(1986, 3, 4, 10, 32, 0, 900))));
            }
        },
        {
            name: 'parse',
            label: 'throws TypeError exception if passed less than 3 arguments',
            source: 'src/parse/test.ts',
            input: 'fn(1)',
            throws: 'TypeError',
            run: function (fn) {
                return fn(1);
            }
        },
        {
            name: 'parseISO',
            label: 'parses YY',
            source: 'src/parseISO/test.ts',
            input: "(fn('20'))",
            legacy: 'parseISO',
            run: function (fn) {
                return (fn('20'));
            },
            expected: function () {
                return new Date(2000, 0, 1);
            }
        },
        {
            name: 'parseISO',
            label: 'returns `Invalid Date` for 54th week',
            source: 'src/parseISO/test.ts',
            input: "(fn('2014-W54')).getTime()",
            run: function (fn) {
                return (fn('2014-W54')).getTime();
            },
            expected: function () {
                return NaN;
            }
        },
        {
            name: 'parseISO',
            label: 'implicitly converts options',
            source: 'src/parseISO/test.ts',
            input: "(fn('+12340702', {\n        \n        additionalDigits: '0'\n      }))",
            run: function (fn) {
                return (fn('+12340702', {

                    additionalDigits: '0'
                }));
            },
            expected: function () {
                return new Date(1234, 6, 2);
            }
        },
        {
            name: 'parseISO',
            label: 'parses centuries after 9999 AD',
            source: 'src/parseISO/test.ts',
            input: "(fn('+0123'))",
            run: function (fn) {
                return (fn('+0123'));
            },
            expected: function () {
                return new Date(12300, 0, 1);
            }
        },
        {
            name: 'parseJSON',
            label: 'parses a formatted date with an hour of offset back to UTC - issue 2149',
            source: 'src/parseJSON/test.ts',
            input: "(fn(('2021-01-09T13:18:10.873+01:00'))).toISOString()",
            run: function (fn) {
                return (fn(('2021-01-09T13:18:10.873+01:00'))).toISOString();
            },
            expected: function () {
                return (new Date('2021-01-09T12:18:10.873Z')).toISOString();
            }
        },
        {
            name: 'parseJSON',
            label: 'parses a fully formed ISO date without Z',
            source: 'src/parseJSON/test.ts',
            input: "(fn(('2000-03-15T05:20:10.123'))).toISOString()",
            run: function (fn) {
                return (fn(('2000-03-15T05:20:10.123'))).toISOString();
            },
            expected: function () {
                return ('2000-03-15T05:20:10.123Z');
            }
        },
        {
            name: 'parseJSON',
            label: 'returns an invalid date for anything else',
            source: 'src/parseJSON/test.ts',
            input: "fn('2020-10-10').toString()",
            run: function (fn) {
                return fn('2020-10-10').toString();
            },
            expected: function () {
                return 'Invalid Date';
            }
        },
        {
            name: 'parseJSON',
            label: 'parses a fully formed ISO date with zero offset',
            source: 'src/parseJSON/test.ts',
            input: "(fn(('2000-03-15T05:20:10+00:00'))).toISOString()",
            run: function (fn) {
                return (fn(('2000-03-15T05:20:10+00:00'))).toISOString();
            },
            expected: function () {
                return ('2000-03-15T05:20:10.000Z');
            }
        }
    ];
}

module.exports = cases;
