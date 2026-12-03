'use strict';

/**
 * Moment cases on a fixed local date.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'fn.add',
            label: 'add',
            input: 'moment("2014-09-01T12:30:45").m.clone().add(2, "days").format("YYYY-MM-DD")',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.clone().add(2, 'days').format('YYYY-MM-DD');
            },
            expected: function () {
                return '2014-09-03';
            }
        },
        {
            name: 'fn.subtract',
            label: 'subtract',
            input: 'moment("2014-09-01T12:30:45").m.clone().subtract(1, "month").format("YYYY-MM-DD")',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.clone().subtract(1, 'month').format('YYYY-MM-DD');
            },
            expected: function () {
                return '2014-08-01';
            }
        },
        {
            name: 'fn.format',
            label: 'format',
            input: 'moment("2014-09-01T12:30:45").m.format("YYYY-MM-DD HH:mm:ss")',
            legacy: 'format',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.format('YYYY-MM-DD HH:mm:ss');
            },
            expected: function () {
                return '2014-09-01 12:30:45';
            }
        },
        {
            name: 'fn.diff',
            label: 'diff',
            input: 'moment("2014-09-01T12:30:45").m.clone().diff(moment("2014-08-01"), "days")',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.clone().diff(moment('2014-08-01'), 'days');
            },
            expected: function () {
                return 31;
            }
        },
        {
            name: 'fn.startOf',
            label: 'startOf',
            input: 'moment("2014-09-01T12:30:45").m.clone().startOf("day").format("YYYY-MM-DD HH:mm:ss")',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.clone().startOf('day').format('YYYY-MM-DD HH:mm:ss');
            },
            expected: function () {
                return '2014-09-01 00:00:00';
            }
        },
        {
            name: 'fn.endOf',
            label: 'endOf',
            input: 'moment("2014-09-01T12:30:45").m.clone().endOf("month").format("YYYY-MM-DD")',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.clone().endOf('month').format('YYYY-MM-DD');
            },
            expected: function () {
                return '2014-09-30';
            }
        },
        {
            name: 'fn.from',
            label: 'from',
            input: "moment('2014-09-01').from(moment('2014-09-03'))",
            run: function () {
                var moment = require('moment/moment');
                return moment('2014-09-01T12:30:45.000').from(moment('2014-09-03'));
            },
            expected: function () {
                return 'a day ago';
            }
        },
        {
            name: 'fn.to',
            label: 'to',
            input: "moment('2014-09-01').to(moment('2014-09-03'))",
            run: function () {
                var moment = require('moment/moment');
                return moment('2014-09-01T12:30:45.000').to(moment('2014-09-03'));
            },
            expected: function () {
                return 'in a day';
            }
        },
        {
            name: 'fn.calendar',
            label: 'calendar',
            input: 'moment("2014-09-01T12:30:45").m.clone().calendar(moment("2014-09-01T18:00:00"))',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.clone().calendar(moment('2014-09-01T18:00:00'));
            },
            expected: function () {
                return 'Today at 12:30 PM';
            }
        },
        {
            name: 'fn.isAfter',
            label: 'isAfter',
            input: 'moment("2014-09-01T12:30:45").m.clone().isAfter("2014-08-01")',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.clone().isAfter('2014-08-01');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'fn.isBefore',
            label: 'isBefore',
            input: 'moment("2014-09-01T12:30:45").m.clone().isBefore("2014-10-01")',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.clone().isBefore('2014-10-01');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'fn.isSame',
            label: 'isSame',
            input: 'moment("2014-09-01T12:30:45").m.clone().isSame("2014-09-01", "day")',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.clone().isSame('2014-09-01', 'day');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'fn.isBetween',
            label: 'isBetween',
            input: 'moment("2014-09-01T12:30:45").m.clone().isBetween("2014-08-01", "2014-10-01")',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.clone().isBetween('2014-08-01', '2014-10-01');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'fn.isValid',
            label: 'isValid',
            input: 'moment("2014-09-01T12:30:45").m.isValid()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.isValid();
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'fn.valueOf',
            label: 'valueOf',
            input: 'moment("2014-09-01T12:30:45").m.valueOf() === moment("2014-09-01T12:30:45.000").valueOf()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.valueOf() === moment('2014-09-01T12:30:45.000').valueOf();
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'fn.unix',
            label: 'unix',
            input: 'moment("2014-09-01T12:30:45").m.unix() === moment("2014-09-01T12:30:45.000").unix()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.unix() === moment('2014-09-01T12:30:45.000').unix();
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'fn.toISOString',
            label: 'toISOString',
            input: 'moment("2014-09-01T12:30:45").m.toISOString().indexOf("2014-09-01") === 0',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.toISOString().indexOf('2014-09-01') === 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'fn.date',
            label: 'date',
            input: 'moment("2014-09-01T12:30:45").m.date()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.date();
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'fn.month',
            label: 'month',
            input: 'moment("2014-09-01T12:30:45").m.month()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.month();
            },
            expected: function () {
                return 8;
            }
        },
        {
            name: 'fn.year',
            label: 'year',
            input: 'moment("2014-09-01T12:30:45").m.year()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.year();
            },
            expected: function () {
                return 2014;
            }
        },
        {
            name: 'fn.day',
            label: 'day',
            input: 'moment("2014-09-01T12:30:45").m.day()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.day();
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'fn.hours',
            label: 'hours',
            input: 'moment("2014-09-01T12:30:45").m.hours()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.hours();
            },
            expected: function () {
                return 12;
            }
        },
        {
            name: 'fn.minutes',
            label: 'minutes',
            input: 'moment("2014-09-01T12:30:45").m.minutes()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.minutes();
            },
            expected: function () {
                return 30;
            }
        },
        {
            name: 'fn.seconds',
            label: 'seconds',
            input: 'moment("2014-09-01T12:30:45").m.seconds()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                return m.seconds();
            },
            expected: function () {
                return 45;
            }
        },
        {
            name: 'parse',
            label: 'parses a date-only string',
            input: 'moment("2014-09-01").format("YYYY-MM-DD")',
            legacy: 'parse',
            run: function () {
                var moment = require('moment/moment');
                return moment('2014-09-01').format('YYYY-MM-DD');
            },
            expected: function () {
                return '2014-09-01';
            }
        },
        {
            name: 'parseComplex',
            label: 'parses an offset timestamp into utc',
            input: 'moment("2008-09-15T15:53:00+02:00").utc().format("YYYY-MM-DD HH:mm")',
            legacy: 'parseComplex',
            run: function () {
                var moment = require('moment/moment');
                return moment('2008-09-15T15:53:00+02:00').utc().format('YYYY-MM-DD HH:mm');
            },
            expected: function () {
                return '2008-09-15 13:53';
            }
        },
        {
            name: 'compareDates',
            label: 'isAfter is false for the earlier date',
            input: 'moment("2010-10-18").isAfter("2010-10-19")',
            legacy: 'compareDates',
            run: function () {
                var moment = require('moment/moment');
                return moment('2010-10-18').isAfter('2010-10-19');
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'formatString',
            label: 'formats a fixed local date',
            input: 'moment("2014-09-01T15:04:00").format("DD/MM/YY hh:mm")',
            legacy: 'formatString',
            run: function () {
                var moment = require('moment/moment');
                return moment('2014-09-01T15:04:00').format('DD/MM/YY hh:mm');
            },
            expected: function () {
                return '01/09/14 03:04';
            }
        },
        {
            name: 'utc',
            label: 'utc builds the given instant',
            input: 'moment.utc("2014-09-01T12:30:45Z").format("YYYY-MM-DD HH:mm:ss")',
            run: function () {
                var moment = require('moment/moment');
                return moment.utc('2014-09-01T12:30:45Z').format('YYYY-MM-DD HH:mm:ss');
            },
            expected: function () {
                return '2014-09-01 12:30:45';
            }
        },
        {
            name: 'unixStatic',
            label: 'unix builds from seconds',
            input: 'moment.unix(1409560245).utc().format("YYYY-MM-DD")',
            run: function () {
                var moment = require('moment/moment');
                return moment.unix(1409560245).utc().format('YYYY-MM-DD');
            },
            expected: function () {
                return '2014-09-01';
            }
        },
        {
            name: 'duration',
            label: 'a duration of 90 seconds is a minute and a half',
            input: 'moment.duration(90, "seconds").asMinutes()',
            run: function () {
                var moment = require('moment/moment');
                return moment.duration(90, 'seconds').asMinutes();
            },
            expected: function () {
                return 1.5;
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
            name: 'isDate',
            label: 'isDate recognizes a Date',
            input: 'moment.isDate(new Date(2014, 8, 1))',
            run: function () {
                var moment = require('moment/moment');
                return moment.isDate(new Date(2014, 8, 1));
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'months',
            label: 'English month names',
            input: 'moment.months()',
            run: function () {
                var moment = require('moment/moment');
                return moment.months()[8];
            },
            expected: function () {
                return 'September';
            }
        },
        {
            name: 'weekdays',
            label: 'English weekday names',
            input: 'moment.weekdays()',
            run: function () {
                var moment = require('moment/moment');
                return moment.weekdays()[1];
            },
            expected: function () {
                return 'Monday';
            }
        },
        {
            name: 'max',
            label: 'max picks the later moment',
            input: 'moment.max(a, b)',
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
            label: 'min picks the earlier moment',
            input: 'moment.min(a, b)',
            run: function () {
                var moment = require('moment/moment');
                return moment.min(moment('2014-09-01'), moment('2014-09-03')).format('YYYY-MM-DD');
            },
            expected: function () {
                return '2014-09-01';
            }
        },
        {
            name: 'nowFixed',
            label: 'a fixed moment stands in for now',
            input: 'moment("2014-09-01T12:30:45").format("YYYY-MM-DD")',
            legacy: 'now',
            run: function () {
                var moment = require('moment/moment');
                return moment('2014-09-01T12:30:45.000').format('YYYY-MM-DD');
            },
            expected: function () {
                return '2014-09-01';
            }
        },
        {
            name: 'fn.clone',
            label: 'clone()',
            input: 'moment("2014-09-01T12:30:45").clone()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().clone();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return '2014-09-01 12:30:45';
            }
        },
        {
            name: 'fn.fromNow',
            label: 'fromNow()',
            input: 'moment("2014-09-01T12:30:45").fromNow()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().fromNow();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return '12 years ago';
            }
        },
        {
            name: 'fn.toNow',
            label: 'toNow()',
            input: 'moment("2014-09-01T12:30:45").toNow()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().toNow();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 'in 12 years';
            }
        },
        {
            name: 'fn.get',
            label: 'get()',
            input: 'moment("2014-09-01T12:30:45").get()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().get();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return '2014-09-01 12:30:45';
            }
        },
        {
            name: 'fn.invalidAt',
            label: 'invalidAt()',
            input: 'moment("2014-09-01T12:30:45").invalidAt()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().invalidAt();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return -1;
            }
        },
        {
            name: 'fn.isSameOrAfter',
            label: 'isSameOrAfter()',
            input: 'moment("2014-09-01T12:30:45").isSameOrAfter()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().isSameOrAfter();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'fn.isSameOrBefore',
            label: 'isSameOrBefore()',
            input: 'moment("2014-09-01T12:30:45").isSameOrBefore()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().isSameOrBefore();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'fn.lang',
            label: 'lang abbreviation',
            input: "moment('2014-09-01').lang()._abbr",
            run: function () {
                var moment = require('moment/moment');
                var value = moment('2014-09-01T12:30:45.000');
                value.lang('en');
                return value.locale();
            },
            expected: function () {
                return 'en';
            }
        },
        {
            name: 'fn.locale',
            label: 'locale()',
            input: 'moment("2014-09-01T12:30:45").locale()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().locale();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 'en';
            }
        },
        {
            name: 'fn.localeData',
            label: 'localeData September',
            input: "moment('2014-09-01').localeData().months()[8]",
            run: function () {
                var moment = require('moment/moment');
                return moment('2014-09-01T12:30:45.000').localeData().months()[8];
            },
            expected: function () {
                return 'September';
            }
        },
        {
            name: 'fn.parsingFlags',
            label: 'parsingFlags()',
            input: 'moment("2014-09-01T12:30:45").parsingFlags()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().parsingFlags();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return {
                    empty: false, unusedTokens: [], unusedInput: [], overflow: -1, charsLeftOver: 0, nullInput: false, invalidEra: null, invalidMonth: null, invalidOffset: null, invalidFormat: false, userInvalidated: false, iso: true, parsedDateParts: [2014, 8, 1, 12, 30, 45, 0], era: null, rfc2822: false, weekdayMismatch: false
                };
            }
        },
        {
            name: 'fn.set',
            label: 'set()',
            input: 'moment("2014-09-01T12:30:45").set()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().set();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return '2014-09-01 12:30:45';
            }
        },
        {
            name: 'fn.toArray',
            label: 'toArray()',
            input: 'moment("2014-09-01T12:30:45").toArray()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().toArray();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return [2014, 8, 1, 12, 30, 45, 0];
            }
        },
        {
            name: 'fn.toObject',
            label: 'toObject()',
            input: 'moment("2014-09-01T12:30:45").toObject()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().toObject();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return {
                    years: 2014, months: 8, date: 1, hours: 12, minutes: 30, seconds: 45, milliseconds: 0
                };
            }
        },
        {
            name: 'fn.toDate',
            label: 'toDate local parts',
            input: "moment('2014-09-01T12:30:45').toDate()",
            run: function () {
                var moment = require('moment/moment');
                var date = moment('2014-09-01T12:30:45.000').toDate();
                return date.getFullYear() === 2014 && date.getMonth() === 8 && date.getDate() === 1 && date.getHours() === 12 && date.getMinutes() === 30;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'fn.inspect',
            label: 'inspect()',
            input: 'moment("2014-09-01T12:30:45").inspect()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().inspect();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 'moment("2014-09-01T12:30:45.000")';
            }
        },
        {
            name: 'fn.toJSON',
            label: 'toJSON()',
            input: 'moment("2014-09-01T12:30:45").toJSON()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().toJSON();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return '2014-09-01T12:30:45.000Z';
            }
        },
        {
            name: 'fn.eraName',
            label: 'eraName()',
            input: 'moment("2014-09-01T12:30:45").eraName()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().eraName();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 'Anno Domini';
            }
        },
        {
            name: 'fn.eraNarrow',
            label: 'eraNarrow()',
            input: 'moment("2014-09-01T12:30:45").eraNarrow()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().eraNarrow();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 'AD';
            }
        },
        {
            name: 'fn.eraAbbr',
            label: 'eraAbbr()',
            input: 'moment("2014-09-01T12:30:45").eraAbbr()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().eraAbbr();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 'AD';
            }
        },
        {
            name: 'fn.eraYear',
            label: 'eraYear()',
            input: 'moment("2014-09-01T12:30:45").eraYear()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().eraYear();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 2014;
            }
        },
        {
            name: 'fn.isLeapYear',
            label: 'isLeapYear()',
            input: 'moment("2014-09-01T12:30:45").isLeapYear()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().isLeapYear();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'fn.weekYear',
            label: 'weekYear()',
            input: 'moment("2014-09-01T12:30:45").weekYear()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().weekYear();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 2014;
            }
        },
        {
            name: 'fn.isoWeekYear',
            label: 'isoWeekYear()',
            input: 'moment("2014-09-01T12:30:45").isoWeekYear()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().isoWeekYear();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 2014;
            }
        },
        {
            name: 'fn.quarters',
            label: 'quarters()',
            input: 'moment("2014-09-01T12:30:45").quarters()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().quarters();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'fn.quarter',
            label: 'quarter()',
            input: 'moment("2014-09-01T12:30:45").quarter()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().quarter();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 3;
            }
        },
        {
            name: 'fn.daysInMonth',
            label: 'daysInMonth()',
            input: 'moment("2014-09-01T12:30:45").daysInMonth()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().daysInMonth();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 30;
            }
        },
        {
            name: 'fn.weeks',
            label: 'weeks()',
            input: 'moment("2014-09-01T12:30:45").weeks()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().weeks();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 36;
            }
        },
        {
            name: 'fn.week',
            label: 'week()',
            input: 'moment("2014-09-01T12:30:45").week()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().week();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 36;
            }
        },
        {
            name: 'fn.isoWeeks',
            label: 'isoWeeks()',
            input: 'moment("2014-09-01T12:30:45").isoWeeks()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().isoWeeks();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 36;
            }
        },
        {
            name: 'fn.isoWeek',
            label: 'isoWeek()',
            input: 'moment("2014-09-01T12:30:45").isoWeek()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().isoWeek();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 36;
            }
        },
        {
            name: 'fn.weeksInYear',
            label: 'weeksInYear()',
            input: 'moment("2014-09-01T12:30:45").weeksInYear()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().weeksInYear();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 52;
            }
        },
        {
            name: 'fn.weeksInWeekYear',
            label: 'weeksInWeekYear()',
            input: 'moment("2014-09-01T12:30:45").weeksInWeekYear()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().weeksInWeekYear();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 52;
            }
        },
        {
            name: 'fn.isoWeeksInYear',
            label: 'isoWeeksInYear()',
            input: 'moment("2014-09-01T12:30:45").isoWeeksInYear()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().isoWeeksInYear();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 52;
            }
        },
        {
            name: 'fn.isoWeeksInISOWeekYear',
            label: 'isoWeeksInISOWeekYear()',
            input: 'moment("2014-09-01T12:30:45").isoWeeksInISOWeekYear()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().isoWeeksInISOWeekYear();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 52;
            }
        },
        {
            name: 'fn.days',
            label: 'days()',
            input: 'moment("2014-09-01T12:30:45").days()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().days();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'fn.weekday',
            label: 'weekday()',
            input: 'moment("2014-09-01T12:30:45").weekday()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().weekday();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'fn.isoWeekday',
            label: 'isoWeekday()',
            input: 'moment("2014-09-01T12:30:45").isoWeekday()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().isoWeekday();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'fn.dayOfYear',
            label: 'dayOfYear()',
            input: 'moment("2014-09-01T12:30:45").dayOfYear()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().dayOfYear();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 244;
            }
        },
        {
            name: 'fn.hour',
            label: 'hour()',
            input: 'moment("2014-09-01T12:30:45").hour()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().hour();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 12;
            }
        },
        {
            name: 'fn.minute',
            label: 'minute()',
            input: 'moment("2014-09-01T12:30:45").minute()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().minute();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 30;
            }
        },
        {
            name: 'fn.second',
            label: 'second()',
            input: 'moment("2014-09-01T12:30:45").second()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().second();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 45;
            }
        },
        {
            name: 'fn.milliseconds',
            label: 'milliseconds()',
            input: 'moment("2014-09-01T12:30:45").milliseconds()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().milliseconds();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'fn.millisecond',
            label: 'millisecond()',
            input: 'moment("2014-09-01T12:30:45").millisecond()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().millisecond();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'fn.utcOffset',
            label: 'utcOffset()',
            input: 'moment("2014-09-01T12:30:45").utcOffset()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().utcOffset();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'fn.local',
            label: 'local()',
            input: 'moment("2014-09-01T12:30:45").local()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().local();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return '2014-09-01 12:30:45';
            }
        },
        {
            name: 'fn.parseZone',
            label: 'parseZone()',
            input: 'moment("2014-09-01T12:30:45").parseZone()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().parseZone();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return '2014-09-01 12:30:45';
            }
        },
        {
            name: 'fn.hasAlignedHourOffset',
            label: 'hasAlignedHourOffset()',
            input: 'moment("2014-09-01T12:30:45").hasAlignedHourOffset()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().hasAlignedHourOffset();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'fn.isDST',
            label: 'isDST()',
            input: 'moment("2014-09-01T12:30:45").isDST()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().isDST();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'fn.isLocal',
            label: 'isLocal()',
            input: 'moment("2014-09-01T12:30:45").isLocal()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().isLocal();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'fn.isUtcOffset',
            label: 'isUtcOffset()',
            input: 'moment("2014-09-01T12:30:45").isUtcOffset()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().isUtcOffset();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'fn.isUtc',
            label: 'isUtc()',
            input: 'moment("2014-09-01T12:30:45").isUtc()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().isUtc();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'fn.isUTC',
            label: 'isUTC()',
            input: 'moment("2014-09-01T12:30:45").isUTC()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().isUTC();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'fn.zoneAbbr',
            label: 'zoneAbbr()',
            input: 'moment("2014-09-01T12:30:45").zoneAbbr()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().zoneAbbr();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return '';
            }
        },
        {
            name: 'fn.zoneName',
            label: 'zoneName()',
            input: 'moment("2014-09-01T12:30:45").zoneName()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().zoneName();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return '';
            }
        },
        {
            name: 'fn.dates',
            label: 'dates()',
            input: 'moment("2014-09-01T12:30:45").dates()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().dates();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'fn.years',
            label: 'years()',
            input: 'moment("2014-09-01T12:30:45").years()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().years();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 2014;
            }
        },
        {
            name: 'fn.zone',
            label: 'zone()',
            input: 'moment("2014-09-01T12:30:45").zone()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().zone();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return 0;
            }
        },
        {
            name: 'fn.isDSTShifted',
            label: 'isDSTShifted()',
            input: 'moment("2014-09-01T12:30:45").isDSTShifted()',
            run: function () {
                var moment = require('moment/moment');
                var m = moment('2014-09-01T12:30:45.000');
                var value = m.clone().isDSTShifted();
                if (value && value.format) return value.format('YYYY-MM-DD HH:mm:ss');
                return value;
            },
            expected: function () {
                return false;
            }
        }
    ];
}

module.exports = cases;
