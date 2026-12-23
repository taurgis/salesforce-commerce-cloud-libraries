'use strict';

var normalizeObjectUnits = require('../units/aliases.js').normalizeObjectUnits;

var getLocale;

var isDurationValid;

var aliasDuration = require('../utils/underscore-alias.js').aliasDuration;

/**
 * Duration.
 * @param {*} duration - duration value
 */
function Duration(duration) {
    var normalizedInput = normalizeObjectUnits(duration);
    var years = normalizedInput.year || 0;
    var quarters = normalizedInput.quarter || 0;
    var months = normalizedInput.month || 0;
    var weeks = normalizedInput.week || normalizedInput.isoWeek || 0;
    var days = normalizedInput.day || 0;
    var hours = normalizedInput.hour || 0;
    var minutes = normalizedInput.minute || 0;
    var seconds = normalizedInput.second || 0;
    var milliseconds = normalizedInput.millisecond || 0;

    this.uIsValid = isDurationValid(normalizedInput);

    // representation for dateAddRemove
    this.uMilliseconds = +milliseconds
        + seconds * 1e3 // 1000
        + minutes * 6e4 // 1000 * 60
        + hours * 1000 * 60 * 60; // using 1000 * 60 * 60 instead of 36e5 to avoid floating point rounding errors https://github.com/moment/moment/issues/2978
    // Because of dateAddRemove treats 24 hours as different from a
    // day when working around DST, we need to store them separately
    this.uDays = +days + weeks * 7;
    // It is impossible to translate months into days without knowing
    // which months you are are talking about, so we have to store
    // it separately.
    this.uMonths = +months + quarters * 3 + years * 12;

    this.uData = {};

    this.uLocale = getLocale();

    aliasDuration(this);
    this.uBubble();
}

/**
 * isDuration.
 * @param {*} obj - obj value
 * @returns {*} result
 */
function isDuration(obj) {
    return obj instanceof Duration;
}

exports.Duration = Duration;
exports.isDuration = isDuration;

getLocale = require('../locale/locales.js').getLocale;

isDurationValid = require('./valid.js');

exports.Duration = Duration;
exports.isDuration = isDuration;
