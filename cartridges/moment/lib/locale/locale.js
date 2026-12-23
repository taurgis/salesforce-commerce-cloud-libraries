'use strict';

// Side effect imports
require('./prototype.js');

var getSetGlobalLocale = require('./locales.js').getSetGlobalLocale;

var defineLocale = require('./locales.js').defineLocale;

var updateLocale = require('./locales.js').updateLocale;

var getLocale = require('./locales.js').getLocale;

var listLocales = require('./locales.js').listLocales;

var deprecate = require('../utils/deprecate.js').deprecate;

var hooks = require('../utils/hooks.js').hooks;

require('./en.js');

/**
 * listMonths.
 * @returns {*} result
 */
function listMonths() {
    return require('./lists.js').listMonths.apply(null, arguments);
}

/**
 * listMonthsShort.
 * @returns {*} result
 */
function listMonthsShort() {
    return require('./lists.js').listMonthsShort.apply(null, arguments);
}

/**
 * listWeekdays.
 * @returns {*} result
 */
function listWeekdays() {
    return require('./lists.js').listWeekdays.apply(null, arguments);
}

/**
 * listWeekdaysShort.
 * @returns {*} result
 */
function listWeekdaysShort() {
    return require('./lists.js').listWeekdaysShort.apply(null, arguments);
}

/**
 * listWeekdaysMin.
 * @returns {*} result
 */
function listWeekdaysMin() {
    return require('./lists.js').listWeekdaysMin.apply(null, arguments);
}

hooks.lang = deprecate(
    'moment.lang is deprecated. Use moment.locale instead.',
    getSetGlobalLocale
);

hooks.langData = deprecate(
    'moment.langData is deprecated. Use moment.localeData instead.',
    getLocale
);

exports.listMonths = listMonths;
exports.listMonthsShort = listMonthsShort;
exports.listWeekdays = listWeekdays;
exports.listWeekdaysShort = listWeekdaysShort;
exports.listWeekdaysMin = listWeekdaysMin;
exports.getSetGlobalLocale = getSetGlobalLocale;
exports.defineLocale = defineLocale;
exports.updateLocale = updateLocale;
exports.getLocale = getLocale;
exports.listLocales = listLocales;
