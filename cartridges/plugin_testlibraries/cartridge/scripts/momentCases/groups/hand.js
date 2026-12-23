'use strict';

/**
 * Moment calls that need an explicit shape: creation data and the old timezone key.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'fn.creationData',
            label: 'creationData records the input',
            input: 'moment("2014-09-01T12:30:45.000").creationData()',
            run: function () {
                var moment = require('moment/moment');
                var data = moment('2014-09-01T12:30:45.000').creationData();
                return {
                    input: data.input,
                    format: data.format,
                    isUTC: data.isUTC
                };
            },
            expected: function () {
                return {
                    input: '2014-09-01T12:30:45.000',
                    format: 'YYYY-MM-DDTHH:mm:ss.SSSS',
                    isUTC: false
                };
            }
        },
        {
            name: 'getUTCFromTimezone',
            label: 'an offset timestamp converted to UTC',
            input: 'moment("2016-04-30T16:59:46+01:00").utc().format("YYYY-MM-DD HH:mm:ss")',
            legacy: 'getUTCFromTimezone',
            run: function () {
                var moment = require('moment/moment');
                return moment('2016-04-30T16:59:46+01:00').utc().format('YYYY-MM-DD HH:mm:ss');
            },
            expected: function () {
                return '2016-04-30 15:59:46';
            }
        },
        {
            name: 'fn.max',
            label: 'the deprecated instance max returns the earlier date',
            input: 'moment("2014-09-01").max("2014-08-01")',
            run: function () {
                var moment = require('moment/moment');
                return moment('2014-09-01').max('2014-08-01').format('YYYY-MM-DD');
            },
            expected: function () {
                return '2014-08-01';
            }
        },
        {
            name: 'fn.min',
            label: 'the deprecated instance min returns the later date',
            input: 'moment("2014-09-01").min("2014-08-01")',
            run: function () {
                var moment = require('moment/moment');
                return moment('2014-09-01').min('2014-08-01').format('YYYY-MM-DD');
            },
            expected: function () {
                return '2014-09-01';
            }
        },
        {
            name: 'fn.months',
            label: 'months() is the zero-based month',
            input: 'moment("2014-09-01").months()',
            run: function () {
                var moment = require('moment/moment');
                return moment('2014-09-01').months();
            },
            expected: function () {
                return 8;
            }
        },
        {
            name: 'fn.utc',
            label: 'utc() keeps a UTC timestamp',
            input: 'moment.utc("2014-09-01T12:30:45.000").utc()',
            run: function () {
                var moment = require('moment/moment');
                return moment.utc('2014-09-01T12:30:45.000').utc().format('YYYY-MM-DD HH:mm:ss');
            },
            expected: function () {
                return '2014-09-01 12:30:45';
            }
        },
        {
            name: 'fn.toString',
            label: 'toString of a UTC moment',
            input: 'moment.utc("2014-09-01T12:30:45.000").toString()',
            run: function () {
                var moment = require('moment/moment');
                return moment.utc('2014-09-01T12:30:45.000').toString();
            },
            expected: function () {
                return 'Mon Sep 01 2014 12:30:45 GMT+0000';
            }
        },
        {
            name: 'max',
            label: 'moment.max picks the later moment',
            input: 'moment.max(moment("2014-09-01"), moment("2014-09-03"))',
            run: function () {
                var moment = require('moment/moment');
                return moment.max(moment('2014-09-01'), moment('2014-09-03')).format('YYYY-MM-DD');
            },
            expected: function () {
                return '2014-09-03';
            }
        },
        {
            name: 'min',
            label: 'moment.min picks the earlier moment',
            input: 'moment.min(moment("2014-09-01"), moment("2014-09-03"))',
            run: function () {
                var moment = require('moment/moment');
                return moment.min(moment('2014-09-01'), moment('2014-09-03')).format('YYYY-MM-DD');
            },
            expected: function () {
                return '2014-09-01';
            }
        },
        {
            name: 'unix',
            label: 'unix seconds for 2014-09-01 UTC',
            input: 'moment.unix(1409529600).utc()',
            run: function () {
                var moment = require('moment/moment');
                return moment.unix(1409529600).utc().format('YYYY-MM-DD');
            },
            expected: function () {
                return '2014-09-01';
            }
        },
        {
            name: 'isMoment',
            label: 'isMoment recognizes a moment',
            input: 'moment.isMoment(moment("2014-09-01"))',
            run: function () {
                var moment = require('moment/moment');
                return moment.isMoment(moment('2014-09-01'));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'duration',
            label: 'a 90 second duration',
            input: "moment.duration(90, 'seconds').asSeconds()",
            run: function () {
                var moment = require('moment/moment');
                return moment.duration(90, 'seconds').asSeconds();
            },
            expected: function () {
                return 90;
            }
        },
        {
            name: 'locale.nl',
            label: 'Dutch locale loads on demand',
            input: "moment.locale('nl'); moment('2019-12-05').format('MMMM')",
            run: function () {
                var moment = require('moment/moment');
                var previous = moment.locale();
                moment.locale('nl');
                var value = moment('2019-12-05').format('MMMM');
                moment.locale(previous);
                return value;
            },
            expected: function () {
                return 'december';
            }
        },
        {
            name: 'normalizeUnits',
            label: 'normalizeUnits maps days to day',
            input: "moment.normalizeUnits('days')",
            run: function () {
                var moment = require('moment/moment');
                return moment.normalizeUnits('days');
            },
            expected: function () {
                return 'day';
            }
        }
    ];
}

module.exports = cases;
