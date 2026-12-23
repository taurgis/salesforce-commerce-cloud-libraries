'use strict';

var abs = require('./abs.js').abs;

var as = require('./as.js').as;

var asMilliseconds = require('./as.js').asMilliseconds;

var asSeconds = require('./as.js').asSeconds;

var asMinutes = require('./as.js').asMinutes;

var asHours = require('./as.js').asHours;

var asDays = require('./as.js').asDays;

var asWeeks = require('./as.js').asWeeks;

var asMonths = require('./as.js').asMonths;

var asQuarters = require('./as.js').asQuarters;

var asYears = require('./as.js').asYears;

var valueOf = require('./as.js').valueOf;

var bubble = require('./bubble.js').bubble;

var get = require('./get.js').get;

var milliseconds = require('./get.js').milliseconds;

var seconds = require('./get.js').seconds;

var minutes = require('./get.js').minutes;

var hours = require('./get.js').hours;

var days = require('./get.js').days;

var months = require('./get.js').months;

var years = require('./get.js').years;

var weeks = require('./get.js').weeks;

var toISOString = require('./iso-string.js').toISOString;

// Deprecations
var deprecate = require('../utils/deprecate.js').deprecate;

var Duration;

var add;

var subtract;

var clone;

var humanize;

var lang;

var locale;

var localeData;

var isValid;

Duration = require('./constructor.js').Duration;

add = require('./add-subtract.js').add;

subtract = require('./add-subtract.js').subtract;

clone = require('./clone.js').clone;

humanize = require('./humanize.js').humanize;

lang = require('../moment/locale.js').lang;

locale = require('../moment/locale.js').locale;

localeData = require('../moment/locale.js').localeData;

isValid = require('./valid.js').isValid;

var proto = Duration.prototype;

proto.isValid = isValid;

proto.abs = abs;

proto.add = add;

proto.subtract = subtract;

proto.as = as;

proto.asMilliseconds = asMilliseconds;

proto.asSeconds = asSeconds;

proto.asMinutes = asMinutes;

proto.asHours = asHours;

proto.asDays = asDays;

proto.asWeeks = asWeeks;

proto.asMonths = asMonths;

proto.asQuarters = asQuarters;

proto.asYears = asYears;

proto.valueOf = valueOf;

proto.uBubble = bubble;

proto.clone = clone;

proto.get = get;

proto.milliseconds = milliseconds;

proto.seconds = seconds;

proto.minutes = minutes;

proto.hours = hours;

proto.days = days;

proto.weeks = weeks;

proto.months = months;

proto.years = years;

proto.humanize = humanize;

proto.toISOString = toISOString;

proto.toString = toISOString;

proto.toJSON = toISOString;

proto.locale = locale;

proto.localeData = localeData;

proto.toIsoString = deprecate(
    'toIsoString() is deprecated. Please use toISOString() instead (notice the capitals)',
    toISOString
);

proto.lang = lang;
