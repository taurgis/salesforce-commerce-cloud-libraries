'use strict';

var isNumber = require('../utils/is-number.js');

var getLocale = require('./locales.js').getLocale;

var createUTC = require('../create/utc.js').createUTC;

/**
 * get.
 * @param {*} format - format value
 * @param {*} index - index value
 * @param {*} field - field value
 * @param {*} setter - setter value
 * @returns {*} result
 */
function get(format, index, field, setter) {
    var locale = getLocale();
    var utc = createUTC().set(setter, index);
    return locale[field](utc, format);
}

/**
 * listMonthsImpl.
 * @param {*} format - format value
 * @param {*} index - index value
 * @param {*} field - field value
 * @returns {*} result
 */
function listMonthsImpl(format, index, field) {
    var formatLocal = format;
    var indexLocal = index;
    if (isNumber(formatLocal)) {
        indexLocal = formatLocal;
        formatLocal = undefined;
    }

    formatLocal = formatLocal || '';

    if (indexLocal != null) {
        return get(formatLocal, indexLocal, field, 'month');
    }

    var i;
    var out = [];
    for (i = 0; i < 12; i++) {
        out[i] = get(formatLocal, i, field, 'month');
    }
    return out;
}

// ()
// (5)
// (fmt, 5)
// (fmt)
// (true)
// (true, 5)
// (true, fmt, 5)
// (true, fmt)
/**
 * listWeekdaysImpl.
 * @param {*} localeSorted - localeSorted value
 * @param {*} format - format value
 * @param {*} index - index value
 * @param {*} field - field value
 * @returns {*} result
 */
function listWeekdaysImpl(localeSorted, format, index, field) {
    var localeSortedLocal = localeSorted;
    var formatLocal = format;
    var indexLocal = index;
    if (typeof localeSortedLocal === 'boolean') {
        if (isNumber(formatLocal)) {
            indexLocal = formatLocal;
            formatLocal = undefined;
        }

        formatLocal = formatLocal || '';
    } else {
        formatLocal = localeSortedLocal;
        indexLocal = formatLocal;
        localeSortedLocal = false;

        if (isNumber(formatLocal)) {
            indexLocal = formatLocal;
            formatLocal = undefined;
        }

        formatLocal = formatLocal || '';
    }

    var locale = getLocale();
    var shift = localeSortedLocal ? locale.uWeek.dow : 0;
    var i;
    var out = [];

    if (indexLocal != null) {
        return get(formatLocal, (indexLocal + shift) % 7, field, 'day');
    }

    for (i = 0; i < 7; i++) {
        out[i] = get(formatLocal, (i + shift) % 7, field, 'day');
    }
    return out;
}

/**
 * listMonths.
 * @param {*} format - format value
 * @param {*} index - index value
 * @returns {*} result
 */
function listMonths(format, index) {
    return listMonthsImpl(format, index, 'months');
}

/**
 * listMonthsShort.
 * @param {*} format - format value
 * @param {*} index - index value
 * @returns {*} result
 */
function listMonthsShort(format, index) {
    return listMonthsImpl(format, index, 'monthsShort');
}

/**
 * listWeekdays.
 * @param {*} localeSorted - localeSorted value
 * @param {*} format - format value
 * @param {*} index - index value
 * @returns {*} result
 */
function listWeekdays(localeSorted, format, index) {
    return listWeekdaysImpl(localeSorted, format, index, 'weekdays');
}

/**
 * listWeekdaysShort.
 * @param {*} localeSorted - localeSorted value
 * @param {*} format - format value
 * @param {*} index - index value
 * @returns {*} result
 */
function listWeekdaysShort(localeSorted, format, index) {
    return listWeekdaysImpl(localeSorted, format, index, 'weekdaysShort');
}

/**
 * listWeekdaysMin.
 * @param {*} localeSorted - localeSorted value
 * @param {*} format - format value
 * @param {*} index - index value
 * @returns {*} result
 */
function listWeekdaysMin(localeSorted, format, index) {
    return listWeekdaysImpl(localeSorted, format, index, 'weekdaysMin');
}

exports.listMonths = listMonths;

exports.listMonthsShort = listMonthsShort;

exports.listWeekdays = listWeekdays;

exports.listWeekdaysShort = listWeekdaysShort;

exports.listWeekdaysMin = listWeekdaysMin;
