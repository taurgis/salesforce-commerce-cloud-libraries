'use strict';

var baseConfig;

var defaultInvalidDate = require('./invalid.js').defaultInvalidDate;

var defaultOrdinal = require('./ordinal.js').defaultOrdinal;

var defaultDayOfMonthOrdinalParse = require('./ordinal.js').defaultDayOfMonthOrdinalParse;

var defaultLongDateFormat;

var defaultLocaleMonths;

var defaultLocaleMonthsShort;

var defaultLocaleMeridiemParse;

defaultLongDateFormat = require('./formats.js').defaultLongDateFormat;

defaultLocaleMonths = require('../units/month.js').defaultLocaleMonths;

defaultLocaleMonthsShort = require('../units/month.js').defaultLocaleMonthsShort;

defaultLocaleMeridiemParse = require('../units/hour.js').defaultLocaleMeridiemParse;

var defaultCalendar = {
    sameDay: '[Today at] LT',
    nextDay: '[Tomorrow at] LT',
    nextWeek: 'dddd [at] LT',
    lastDay: '[Yesterday at] LT',
    lastWeek: '[Last] dddd [at] LT',
    sameElse: 'L'
};

var defaultRelativeTime = {
    future: 'in %s',
    past: '%s ago',
    s: 'a few seconds',
    ss: '%d seconds',
    m: 'a minute',
    mm: '%d minutes',
    h: 'an hour',
    hh: '%d hours',
    d: 'a day',
    dd: '%d days',
    w: 'a week',
    ww: '%d weeks',
    M: 'a month',
    MM: '%d months',
    y: 'a year',
    yy: '%d years'
};

var defaultLocaleWeek = {
    dow: 0,
    doy: 6
};

// weekdays
var defaultLocaleWeekdays = 'Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday'.split('_');

var defaultLocaleWeekdaysShort = 'Sun_Mon_Tue_Wed_Thu_Fri_Sat'.split('_');

var defaultLocaleWeekdaysMin = 'Su_Mo_Tu_We_Th_Fr_Sa'.split('_');

baseConfig = {
    calendar: defaultCalendar,
    longDateFormat: defaultLongDateFormat,
    invalidDate: defaultInvalidDate,
    ordinal: defaultOrdinal,
    dayOfMonthOrdinalParse: defaultDayOfMonthOrdinalParse,
    relativeTime: defaultRelativeTime,

    months: defaultLocaleMonths,
    monthsShort: defaultLocaleMonthsShort,

    week: defaultLocaleWeek,

    weekdays: defaultLocaleWeekdays,
    weekdaysMin: defaultLocaleWeekdaysMin,
    weekdaysShort: defaultLocaleWeekdaysShort,

    meridiemParse: defaultLocaleMeridiemParse
};

exports.baseConfig = baseConfig;
