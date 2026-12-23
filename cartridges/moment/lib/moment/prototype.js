'use strict';

var Moment = require('./constructor.js').Moment;

var add = require('./add-subtract.js').add;

var subtract = require('./add-subtract.js').subtract;

var lazyMomentMethod = require('../optional.js').lazyMomentMethod;

var lazyWeekMethod = require('../optional.js').lazyWeekMethod;

var lazyEraMethod = require('../optional.js').lazyEraMethod;

var lazyDayOfWeekMethod = require('../optional.js').lazyDayOfWeekMethod;

var clone = require('./clone.js').clone;

var isBefore = require('./compare.js').isBefore;

var isBetween = require('./compare.js').isBetween;

var isSame = require('./compare.js').isSame;

var isAfter = require('./compare.js').isAfter;

var isSameOrAfter = require('./compare.js').isSameOrAfter;

var isSameOrBefore = require('./compare.js').isSameOrBefore;

var diff = require('./diff.js').diff;

var format = require('./format.js').format;

var toString = require('./format.js').toString;

var toISOString = require('./format.js').toISOString;

var inspect = require('./format.js').inspect;

var stringGet = require('./get-set.js').stringGet;

var stringSet = require('./get-set.js').stringSet;

var locale = require('./locale.js').locale;

var localeData = require('./locale.js').localeData;

var lang = require('./locale.js').lang;

var prototypeMin = require('./min-max.js').prototypeMin;

var prototypeMax = require('./min-max.js').prototypeMax;

var startOf = require('./start-end-of.js').startOf;

var endOf = require('./start-end-of.js').endOf;

var valueOf = require('./to-type.js').valueOf;

var toDate = require('./to-type.js').toDate;

var toArray = require('./to-type.js').toArray;

var toObject = require('./to-type.js').toObject;

var toJSON = require('./to-type.js').toJSON;

var unix = require('./to-type.js').unix;

var isValid = require('./valid.js').isValid;

var parsingFlags = require('./valid.js').parsingFlags;

var invalidAt = require('./valid.js').invalidAt;

var creationData = require('./creation-data.js').creationData;

// Year
var getSetYear = require('../units/year.js').getSetYear;

var getIsLeapYear = require('../units/year.js').getIsLeapYear;

// Quarter
var getSetQuarter = require('../units/quarter.js').getSetQuarter;

// Month
var getSetMonth = require('../units/month.js').getSetMonth;

var getDaysInMonth = require('../units/month.js').getDaysInMonth;

// Day
var getSetDayOfMonth = require('../units/day-of-month.js').getSetDayOfMonth;

var getSetDayOfYear = require('../units/day-of-year.js').getSetDayOfYear;

// Hour
var getSetHour = require('../units/hour.js').getSetHour;

// Minute
var getSetMinute = require('../units/minute.js').getSetMinute;

// Second
var getSetSecond = require('../units/second.js').getSetSecond;

// Millisecond
var getSetMillisecond = require('../units/millisecond.js').getSetMillisecond;

// Offset
var getSetOffset = require('../units/offset.js').getSetOffset;

var setOffsetToUTC = require('../units/offset.js').setOffsetToUTC;

var setOffsetToLocal = require('../units/offset.js').setOffsetToLocal;

var setOffsetToParsedOffset = require('../units/offset.js').setOffsetToParsedOffset;

var hasAlignedHourOffset = require('../units/offset.js').hasAlignedHourOffset;

var isDaylightSavingTime = require('../units/offset.js').isDaylightSavingTime;

var isDaylightSavingTimeShifted = require('../units/offset.js').isDaylightSavingTimeShifted;

var getSetZone = require('../units/offset.js').getSetZone;

var isLocal = require('../units/offset.js').isLocal;

var isUtcOffset = require('../units/offset.js').isUtcOffset;

var isUtc = require('../units/offset.js').isUtc;

// Timezone
var getZoneAbbr = require('../units/timezone.js').getZoneAbbr;

var getZoneName = require('../units/timezone.js').getZoneName;

// Deprecations
var deprecate = require('../utils/deprecate.js').deprecate;

var proto = Moment.prototype;

var calendar = lazyMomentMethod('moment/calendar.js', 'calendar');

var from = lazyMomentMethod('moment/from.js', 'from');

var fromNow = lazyMomentMethod('moment/from.js', 'fromNow');

var to = lazyMomentMethod('moment/to.js', 'to');

var toNow = lazyMomentMethod('moment/to.js', 'toNow');

proto.add = add;

proto.calendar = calendar;

proto.clone = clone;

proto.diff = diff;

proto.endOf = endOf;

proto.format = format;

proto.from = from;

proto.fromNow = fromNow;

proto.to = to;

proto.toNow = toNow;

proto.get = stringGet;

proto.invalidAt = invalidAt;

proto.isAfter = isAfter;

proto.isBefore = isBefore;

proto.isBetween = isBetween;

proto.isSame = isSame;

proto.isSameOrAfter = isSameOrAfter;

proto.isSameOrBefore = isSameOrBefore;

proto.isValid = isValid;

proto.lang = lang;

proto.locale = locale;

proto.localeData = localeData;

proto.max = prototypeMax;

proto.min = prototypeMin;

proto.parsingFlags = parsingFlags;

proto.set = stringSet;

proto.startOf = startOf;

proto.subtract = subtract;

proto.toArray = toArray;

proto.toObject = toObject;

proto.toDate = toDate;

proto.toISOString = toISOString;

proto.inspect = inspect;

if (typeof Symbol !== 'undefined' && Symbol.for != null) {
    proto[Symbol.for('nodejs.util.inspect.custom')] = function () {
        return 'Moment<' + this.format() + '>';
    };
}

proto.toJSON = toJSON;

proto.toString = toString;

proto.unix = unix;

proto.valueOf = valueOf;

proto.creationData = creationData;

// Era
var getEraName = lazyEraMethod('units/era.js', 'getEraName');

var getEraNarrow = lazyEraMethod('units/era.js', 'getEraNarrow');

var getEraAbbr = lazyEraMethod('units/era.js', 'getEraAbbr');

var getEraYear = lazyEraMethod('units/era.js', 'getEraYear');

proto.eraName = getEraName;

proto.eraNarrow = getEraNarrow;

proto.eraAbbr = getEraAbbr;

proto.eraYear = getEraYear;

proto.year = getSetYear;

proto.isLeapYear = getIsLeapYear;

// Week Year
var getSetWeekYear = lazyWeekMethod('units/week-year.js', 'getSetWeekYear');

var getSetISOWeekYear = lazyWeekMethod('units/week-year.js', 'getSetISOWeekYear');

var getWeeksInYear = lazyWeekMethod('units/week-year.js', 'getWeeksInYear');

var getWeeksInWeekYear = lazyWeekMethod('units/week-year.js', 'getWeeksInWeekYear');

var getISOWeeksInYear = lazyWeekMethod('units/week-year.js', 'getISOWeeksInYear');

var getISOWeeksInISOWeekYear = lazyWeekMethod('units/week-year.js', 'getISOWeeksInISOWeekYear');

proto.weekYear = getSetWeekYear;

proto.isoWeekYear = getSetISOWeekYear;

proto.quarter = proto.quarters = getSetQuarter;

proto.month = getSetMonth;

proto.daysInMonth = getDaysInMonth;

// Week
var getSetWeek = lazyWeekMethod('units/week.js', 'getSetWeek');

var getSetISOWeek = lazyWeekMethod('units/week.js', 'getSetISOWeek');

proto.week = proto.weeks = getSetWeek;

proto.isoWeek = proto.isoWeeks = getSetISOWeek;

proto.weeksInYear = getWeeksInYear;

proto.weeksInWeekYear = getWeeksInWeekYear;

proto.isoWeeksInYear = getISOWeeksInYear;

proto.isoWeeksInISOWeekYear = getISOWeeksInISOWeekYear;

var getSetDayOfWeek = lazyDayOfWeekMethod('units/day-of-week.js', 'getSetDayOfWeek');

var getSetISODayOfWeek = lazyDayOfWeekMethod('units/day-of-week.js', 'getSetISODayOfWeek');

var getSetLocaleDayOfWeek = lazyDayOfWeekMethod('units/day-of-week.js', 'getSetLocaleDayOfWeek');

proto.date = getSetDayOfMonth;

proto.day = proto.days = getSetDayOfWeek;

proto.weekday = getSetLocaleDayOfWeek;

proto.isoWeekday = getSetISODayOfWeek;

proto.dayOfYear = getSetDayOfYear;

proto.hour = proto.hours = getSetHour;

proto.minute = proto.minutes = getSetMinute;

proto.second = proto.seconds = getSetSecond;

proto.millisecond = proto.milliseconds = getSetMillisecond;

proto.utcOffset = getSetOffset;

proto.utc = setOffsetToUTC;

proto.local = setOffsetToLocal;

proto.parseZone = setOffsetToParsedOffset;

proto.hasAlignedHourOffset = hasAlignedHourOffset;

proto.isDST = isDaylightSavingTime;

proto.isLocal = isLocal;

proto.isUtcOffset = isUtcOffset;

proto.isUtc = isUtc;

proto.isUTC = isUtc;

proto.zoneAbbr = getZoneAbbr;

proto.zoneName = getZoneName;

proto.dates = deprecate(
    'dates accessor is deprecated. Use date instead.',
    getSetDayOfMonth
);

proto.months = deprecate(
    'months accessor is deprecated. Use month instead',
    getSetMonth
);

proto.years = deprecate(
    'years accessor is deprecated. Use year instead',
    getSetYear
);

proto.zone = deprecate(
    'moment().zone is deprecated, use moment().utcOffset instead. http://momentjs.com/guides/#/warnings/zone/',
    getSetZone
);

proto.isDSTShifted = deprecate(
    'isDSTShifted is deprecated. See http://momentjs.com/guides/#/warnings/dst-shifted/ for more information',
    isDaylightSavingTimeShifted
);

module.exports = proto;
