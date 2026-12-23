'use strict';

var milliseconds;
var seconds;
var minutes;
var hours;
var days;
var months;
var years;

var normalizeUnits = require('../units/aliases.js').normalizeUnits;

var absFloor = require('../utils/abs-floor.js');

/**
 * get.
 * @param {*} units - units value
 * @returns {*} result
 */
function get(units) {
    var unitsLocal = units;
    unitsLocal = normalizeUnits(unitsLocal);
    return this.isValid() ? this[unitsLocal + 's']() : NaN;
}

/**
 * makeGetter.
 * @param {*} name - name value
 * @returns {*} result
 */
function makeGetter(name) {
    return function () {
        return this.isValid() ? this.uData[name] : NaN;
    };
}

/**
 * weeks.
 * @returns {*} result
 */
function weeks() {
    return absFloor(this.days() / 7);
}

milliseconds = makeGetter('milliseconds');

seconds = makeGetter('seconds');

minutes = makeGetter('minutes');

hours = makeGetter('hours');

days = makeGetter('days');

months = makeGetter('months');

years = makeGetter('years');

exports.get = get;
exports.weeks = weeks;
exports.milliseconds = milliseconds;
exports.seconds = seconds;
exports.minutes = minutes;
exports.hours = hours;
exports.days = days;
exports.months = months;
exports.years = years;
