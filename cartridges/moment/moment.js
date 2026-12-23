'use strict';

//! moment.js
//! version : 2.31.0
//! authors : Tim Wood, Iskren Chernev, Moment.js contributors
//! license : MIT
//! momentjs.com

var moment = require('./lib/utils/hooks.js').hooks;

var setHookCallback = require('./lib/utils/hooks.js').setHookCallback;

var min = require('./lib/moment/moment.js').min;

var max = require('./lib/moment/moment.js').max;

var now = require('./lib/moment/moment.js').now;

var isMoment = require('./lib/moment/moment.js').isMoment;

var fn = require('./lib/moment/moment.js').momentPrototype;

var utc = require('./lib/moment/moment.js').createUTC;

var unix = require('./lib/moment/moment.js').createUnix;

var local = require('./lib/moment/moment.js').createLocal;

var invalid = require('./lib/moment/moment.js').createInvalid;

var parseZone = require('./lib/moment/moment.js').createInZone;

var defineLocale = require('./lib/locale/locale.js').defineLocale;

var updateLocale = require('./lib/locale/locale.js').updateLocale;

var locale = require('./lib/locale/locale.js').getSetGlobalLocale;

var localeData = require('./lib/locale/locale.js').getLocale;

var locales = require('./lib/locale/locale.js').listLocales;

var months = require('./lib/locale/locale.js').listMonths;

var monthsShort = require('./lib/locale/locale.js').listMonthsShort;

var weekdays = require('./lib/locale/locale.js').listWeekdays;

var weekdaysMin = require('./lib/locale/locale.js').listWeekdaysMin;

var weekdaysShort = require('./lib/locale/locale.js').listWeekdaysShort;

var loadDuration = require('./lib/optional.js').loadDuration;

var alias = require('./lib/utils/underscore-alias.js').alias;

var normalizeUnits = require('./lib/units/units.js').normalizeUnits;

var isDate = require('./lib/utils/is-date.js');

/**
 * getCalendarFormat.
 * @returns {*} result
 */
function getCalendarFormat() {
    return require('./lib/moment/calendar.js').getCalendarFormat.apply(null, arguments);
}

/**
 * isDuration.
 * @returns {*} result
 */
function isDuration() {
    return loadDuration().isDuration.apply(null, arguments);
}

/**
 * duration.
 * @returns {*} result
 */
function duration() {
    var createDuration = loadDuration().createDuration;
    moment.duration = createDuration;
    moment.isDuration = loadDuration().isDuration;
    moment.relativeTimeRounding = loadDuration().getSetRelativeTimeRounding;
    moment.relativeTimeThreshold = loadDuration().getSetRelativeTimeThreshold;
    return createDuration.apply(null, arguments);
}

/**
 * relativeTimeRounding.
 * @returns {*} result
 */
function relativeTimeRounding() {
    return loadDuration().getSetRelativeTimeRounding.apply(null, arguments);
}

/**
 * relativeTimeThreshold.
 * @returns {*} result
 */
function relativeTimeThreshold() {
    return loadDuration().getSetRelativeTimeThreshold.apply(null, arguments);
}

moment.version = '2.31.0';

alias(moment, 'uGetDefaultDateParts', '_getDefaultDateParts');

setHookCallback(local);

moment.fn = fn;

moment.min = min;

moment.max = max;

moment.now = now;

moment.utc = utc;

moment.unix = unix;

moment.months = months;

moment.isDate = isDate;

moment.locale = locale;

moment.invalid = invalid;

moment.duration = duration;

moment.isMoment = isMoment;

moment.weekdays = weekdays;

moment.parseZone = parseZone;

moment.localeData = localeData;

moment.isDuration = isDuration;

moment.monthsShort = monthsShort;

moment.weekdaysMin = weekdaysMin;

moment.defineLocale = defineLocale;

moment.updateLocale = updateLocale;

moment.locales = locales;

moment.weekdaysShort = weekdaysShort;

moment.normalizeUnits = normalizeUnits;

moment.relativeTimeRounding = relativeTimeRounding;

moment.relativeTimeThreshold = relativeTimeThreshold;

moment.calendarFormat = getCalendarFormat;

moment.prototype = fn;

// currently HTML5 input type only supports 24-hour formats
moment.HTML5_FMT = {
    DATETIME_LOCAL: 'YYYY-MM-DDTHH:mm', // <input type="datetime-local" />
    DATETIME_LOCAL_SECONDS: 'YYYY-MM-DDTHH:mm:ss', // <input type="datetime-local" step="1" />
    DATETIME_LOCAL_MS: 'YYYY-MM-DDTHH:mm:ss.SSS', // <input type="datetime-local" step="0.001" />
    DATE: 'YYYY-MM-DD', // <input type="date" />
    TIME: 'HH:mm', // <input type="time" />
    TIME_SECONDS: 'HH:mm:ss', // <input type="time" step="1" />
    TIME_MS: 'HH:mm:ss.SSS', // <input type="time" step="0.001" />
    WEEK: 'GGGG-[W]WW', // <input type="week" />
    MONTH: 'YYYY-MM' // <input type="month" />
};

module.exports = moment;
