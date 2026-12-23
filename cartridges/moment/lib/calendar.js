'use strict';

var coreMoment = require('../moment');
var x1 = { exports: {} };
var x2 = { exports: {} };
var fieldCalendar = '_calendar';
var defaultCalendar;
var v1n0 = require('../moment').momentModules['lib/utils/is-function.js'];
/**
 * v1n1.
 * @param {*} key - value
 * @param {*} mom - value
 * @param {*} now - value
 * @returns {*} result
 */
function v1n1(key, mom, now) {
    var output = this[fieldCalendar][key] || this[fieldCalendar].sameElse;
    return v1n0(output) ? output.call(mom, now) : output;
}
defaultCalendar = {
    sameDay: '[Today at] LT',
    nextDay: '[Tomorrow at] LT',
    nextWeek: 'dddd [at] LT',
    lastDay: '[Yesterday at] LT',
    lastWeek: '[Last] dddd [at] LT',
    sameElse: 'L'
};
x1.exports.calendar = v1n1;
x1.exports.defaultCalendar = defaultCalendar;
var createLocal = require('../moment').momentModules['lib/create/local.js'].createLocal;
var cloneWithOffset = require('../moment').momentModules['lib/units/offset.js'].cloneWithOffset;
var v2n0 = require('../moment').momentModules['lib/utils/is-function.js'];
var hooks = require('../moment').momentModules['lib/utils/hooks.js'].hooks;
var isMomentInput = require('../moment').momentModules['lib/utils/is-moment-input.js'].isMomentInput;
var isCalendarSpec = require('../moment').momentModules['lib/utils/is-calendar-spec.js'];
/**
 * getCalendarFormat.
 * @param {*} myMoment - value
 * @param {*} now - value
 * @returns {*} result
 */
function getCalendarFormat(myMoment, now) {
    var diff = myMoment.diff(now, 'days', true);
    return (function () {
        if (diff < -6) {
            return ('sameElse');
        }
        if (diff < -1) {
            return ('lastWeek');
        }
        if (diff < 0) {
            return ('lastDay');
        }
        if (diff < 1) {
            return ('sameDay');
        }
        if (diff < 2) {
            return ('nextDay');
        }
        if (diff < 7) {
            return ('nextWeek');
        }
        return ('sameElse');
    }.call(this));
}
/**
 * v2n1.
 * @param {*} time - value
 * @param {*} formats - value
 * @returns {*} result
 */
function v2n1(time, formats) {
    var timeLocal = time;
    var formatsLocal = formats;
    if (arguments.length === 1) {
        if (!arguments[0]) {
            timeLocal = undefined;
            formatsLocal = undefined;
        } else if (isMomentInput(arguments[0])) {
            timeLocal = arguments[0];
            formatsLocal = undefined;
        } else if (isCalendarSpec(arguments[0])) {
            formatsLocal = arguments[0];
            timeLocal = undefined;
        }
    }
    var now = timeLocal || createLocal();
    var sod = cloneWithOffset(now, this).startOf('day');
    var format = hooks.calendarFormat(this, sod) || 'sameElse';
    var output = formatsLocal
            && (v2n0(formatsLocal[format])
                ? formatsLocal[format].call(this, now)
                : formatsLocal[format]);
    return this.format(
        output || this.localeData().calendar(format, this, createLocal(now))
    );
}
x2.exports.getCalendarFormat = getCalendarFormat;
x2.exports.calendar = v2n1;
v1n0 = require('../moment').momentModules['lib/utils/is-function.js'];
createLocal = require('../moment').momentModules['lib/create/local.js'].createLocal;
cloneWithOffset = require('../moment').momentModules['lib/units/offset.js'].cloneWithOffset;
v2n0 = require('../moment').momentModules['lib/utils/is-function.js'];
hooks = require('../moment').momentModules['lib/utils/hooks.js'].hooks;
isMomentInput = require('../moment').momentModules['lib/utils/is-moment-input.js'].isMomentInput;
isCalendarSpec = require('../moment').momentModules['lib/utils/is-calendar-spec.js'];
var merged = {};
var mergeIndex;
var mergeKeys;
var mergeKey;
mergeKeys = Object.keys(x1.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x1.exports[mergeKey];
}
mergeKeys = Object.keys(x2.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x2.exports[mergeKey];
}
module.exports = merged;
module.exports.localeCalendar = x1.exports.calendar;
module.exports.calendar = x2.exports.calendar;
module.exports.getCalendarFormat = x2.exports.getCalendarFormat;
if (!coreMoment) {
    throw new Error('moment core missing');
}
