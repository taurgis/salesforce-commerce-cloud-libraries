'use strict';

var defaultCalendar;

var isFunction = require('../utils/is-function.js');

/**
 * calendar.
 * @param {*} key - key value
 * @param {*} mom - mom value
 * @param {*} now - now value
 * @returns {*} result
 */
function calendar(key, mom, now) {
    var output = this.uCalendar[key] || this.uCalendar.sameElse;
    return isFunction(output) ? output.call(mom, now) : output;
}

defaultCalendar = {
    sameDay: '[Today at] LT',
    nextDay: '[Tomorrow at] LT',
    nextWeek: 'dddd [at] LT',
    lastDay: '[Yesterday at] LT',
    lastWeek: '[Last] dddd [at] LT',
    sameElse: 'L'
};

exports.calendar = calendar;
exports.defaultCalendar = defaultCalendar;
