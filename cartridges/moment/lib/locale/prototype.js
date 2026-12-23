'use strict';

var Locale = require('./constructor.js').Locale;

var lazyMomentMethod = require('../optional.js').lazyMomentMethod;

var lazyWeekMethod = require('../optional.js').lazyWeekMethod;

var lazyEraMethod = require('../optional.js').lazyEraMethod;

var lazyDayOfWeekMethod = require('../optional.js').lazyDayOfWeekMethod;

var longDateFormat = require('./formats.js').longDateFormat;

var invalidDate = require('./invalid.js').invalidDate;

var ordinal = require('./ordinal.js').ordinal;

var preParsePostFormat = require('./pre-post-format.js').preParsePostFormat;

var set = require('./set.js').set;

// Month
var localeMonthsParse = require('../units/month.js').localeMonthsParse;

var localeMonths = require('../units/month.js').localeMonths;

var localeMonthsShort = require('../units/month.js').localeMonthsShort;

var monthsRegex = require('../units/month.js').monthsRegex;

var monthsShortRegex = require('../units/month.js').monthsShortRegex;

// Hours
var localeIsPM = require('../units/hour.js').localeIsPM;

var localeMeridiem = require('../units/hour.js').localeMeridiem;

var proto = Locale.prototype;

var calendar = lazyMomentMethod('locale/calendar.js', 'calendar');

var relativeTime = lazyMomentMethod('locale/relative.js', 'relativeTime');

var pastFuture = lazyMomentMethod('locale/relative.js', 'pastFuture');

proto.calendar = calendar;

proto.longDateFormat = longDateFormat;

proto.invalidDate = invalidDate;

proto.ordinal = ordinal;

proto.preparse = preParsePostFormat;

proto.postformat = preParsePostFormat;

proto.relativeTime = relativeTime;

proto.pastFuture = pastFuture;

proto.set = set;

// Eras
var localeEras = lazyEraMethod('units/era.js', 'localeEras');

var localeErasParse = lazyEraMethod('units/era.js', 'localeErasParse');

var localeErasConvertYear = lazyEraMethod('units/era.js', 'localeErasConvertYear');

var erasAbbrRegex = lazyEraMethod('units/era.js', 'erasAbbrRegex');

var erasNameRegex = lazyEraMethod('units/era.js', 'erasNameRegex');

var erasNarrowRegex = lazyEraMethod('units/era.js', 'erasNarrowRegex');

proto.eras = localeEras;

proto.erasParse = localeErasParse;

proto.erasConvertYear = localeErasConvertYear;

proto.erasAbbrRegex = erasAbbrRegex;

proto.erasNameRegex = erasNameRegex;

proto.erasNarrowRegex = erasNarrowRegex;

proto.months = localeMonths;

proto.monthsShort = localeMonthsShort;

proto.monthsParse = localeMonthsParse;

proto.monthsRegex = monthsRegex;

proto.monthsShortRegex = monthsShortRegex;

// Week
var localeWeek = lazyWeekMethod('units/week.js', 'localeWeek');

var localeFirstDayOfYear = lazyWeekMethod('units/week.js', 'localeFirstDayOfYear');

var localeFirstDayOfWeek = lazyWeekMethod('units/week.js', 'localeFirstDayOfWeek');

proto.week = localeWeek;

proto.firstDayOfYear = localeFirstDayOfYear;

proto.firstDayOfWeek = localeFirstDayOfWeek;

// Day of Week
var localeWeekdaysParse = lazyDayOfWeekMethod('units/day-of-week.js', 'localeWeekdaysParse');

var localeWeekdays = lazyDayOfWeekMethod('units/day-of-week.js', 'localeWeekdays');

var localeWeekdaysMin = lazyDayOfWeekMethod('units/day-of-week.js', 'localeWeekdaysMin');

var localeWeekdaysShort = lazyDayOfWeekMethod('units/day-of-week.js', 'localeWeekdaysShort');

var weekdaysRegex = lazyDayOfWeekMethod('units/day-of-week.js', 'weekdaysRegex');

var weekdaysShortRegex = lazyDayOfWeekMethod('units/day-of-week.js', 'weekdaysShortRegex');

var weekdaysMinRegex = lazyDayOfWeekMethod('units/day-of-week.js', 'weekdaysMinRegex');

proto.weekdays = localeWeekdays;

proto.weekdaysMin = localeWeekdaysMin;

proto.weekdaysShort = localeWeekdaysShort;

proto.weekdaysParse = localeWeekdaysParse;

proto.weekdaysRegex = weekdaysRegex;

proto.weekdaysShortRegex = weekdaysShortRegex;

proto.weekdaysMinRegex = weekdaysMinRegex;

proto.isPM = localeIsPM;

proto.meridiem = localeMeridiem;
