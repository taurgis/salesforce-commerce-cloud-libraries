'use strict';

var weekLoaded;
var eraLoaded;
var dayOfWeekLoaded;
var durationLoaded;
var durationModule;

/**
 * Load week and ISO-week units the first time they are needed.
 */
function loadWeek() {
    if (!weekLoaded) {
        weekLoaded = true;
        require('./units/week.js');
        require('./units/week-year.js');
    }
}

/**
 * Load era units the first time they are needed.
 */
function loadEra() {
    if (!eraLoaded) {
        eraLoaded = true;
        require('./units/era.js');
    }
}

/**
 * Load weekday units the first time they are needed.
 */
function loadDayOfWeek() {
    if (!dayOfWeekLoaded) {
        dayOfWeekLoaded = true;
        require('./units/day-of-week.js');
    }
}

/**
 * Whether weekday units have already been loaded.
 * @returns {boolean} loaded flag
 */
function isDayOfWeekLoaded() {
    return dayOfWeekLoaded;
}

/**
 * Load duration support the first time it is needed.
 * @returns {Object} duration module exports
 */
function loadDuration() {
    if (!durationLoaded) {
        durationLoaded = true;
        durationModule = require('./duration/duration.js');
    }
    return durationModule;
}

/**
 * Load optional format or parse units named by a format string.
 * @param {*} format - format value
 */
function ensureFormatUnits(format) {
    var text = String(format || '');
    if (/[wW]|g{2,4}|G{2,4}/.test(text)) {
        loadWeek();
    }
    if (/N{1,5}/.test(text)) {
        loadEra();
    }
    if (/(^|[^A-Za-z])(d{1,4}o?|e|E)([^A-Za-z]|$)/.test(text) || /d{1,4}o?|[eE]/.test(text.replace(/\[[^\]]*\]/g, ''))) {
        loadDayOfWeek();
    }
}

/**
 * Load optional units named by a getter or setter key.
 * @param {*} units - units value
 */
function ensureUnit(units) {
    var key;
    if (typeof units === 'string') {
        key = units.toLowerCase();
        if (
            key === 'week'
            || key === 'weeks'
            || key === 'w'
            || key === 'isoweek'
            || key === 'isoweeks'
            || key === 'weekyear'
            || key === 'weekyears'
            || key === 'gg'
            || key === 'isoweekyear'
            || key === 'isoweekyears'
        ) {
            loadWeek();
        }
        if (
            key === 'erayear'
            || key === 'eraname'
            || key === 'eraabbr'
            || key === 'eranarrow'
        ) {
            loadEra();
        }
        if (
            key === 'day'
            || key === 'days'
            || key === 'd'
            || key === 'weekday'
            || key === 'weekdays'
            || key === 'e'
            || key === 'isoweekday'
            || key === 'isoweekdays'
        ) {
            loadDayOfWeek();
        }
    } else if (units && typeof units === 'object') {
        var keys = Object.keys(units);
        var keyIndex;
        for (keyIndex = 0; keyIndex < keys.length; keyIndex++) {
            key = keys[keyIndex];
            if (Object.prototype.hasOwnProperty.call(units, key)) {
                ensureUnit(key);
            }
        }
    }
}

/**
 * Call a lazily loaded Moment prototype method.
 * @param {string} path - module path
 * @param {string} name - export name
 * @returns {Function} wrapper
 */
function lazyMomentMethod(path, name) {
    return function () {
        return require('./' + path)[name].apply(this, arguments);
    };
}

/**
 * Call a lazily loaded week method after registering week units.
 * @param {string} path - module path
 * @param {string} name - export name
 * @returns {Function} wrapper
 */
function lazyWeekMethod(path, name) {
    return function () {
        loadWeek();
        return require('./' + path)[name].apply(this, arguments);
    };
}

/**
 * Call a lazily loaded era method after registering era units.
 * @param {string} path - module path
 * @param {string} name - export name
 * @returns {Function} wrapper
 */
function lazyEraMethod(path, name) {
    return function () {
        loadEra();
        return require('./' + path)[name].apply(this, arguments);
    };
}

/**
 * Call a lazily loaded weekday method after registering weekday units.
 * @param {string} path - module path
 * @param {string} name - export name
 * @returns {Function} wrapper
 */
function lazyDayOfWeekMethod(path, name) {
    return function () {
        loadDayOfWeek();
        return require('./' + path)[name].apply(this, arguments);
    };
}

weekLoaded = false;

eraLoaded = false;

dayOfWeekLoaded = false;

durationLoaded = false;

durationModule = null;

exports.loadWeek = loadWeek;
exports.loadEra = loadEra;
exports.loadDayOfWeek = loadDayOfWeek;
exports.isDayOfWeekLoaded = isDayOfWeekLoaded;
exports.loadDuration = loadDuration;
exports.ensureFormatUnits = ensureFormatUnits;
exports.ensureUnit = ensureUnit;
exports.lazyMomentMethod = lazyMomentMethod;
exports.lazyWeekMethod = lazyWeekMethod;
exports.lazyEraMethod = lazyEraMethod;
exports.lazyDayOfWeekMethod = lazyDayOfWeekMethod;
