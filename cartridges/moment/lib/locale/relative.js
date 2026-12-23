'use strict';

var defaultRelativeTime;

var isFunction = require('../utils/is-function.js');

/**
 * relativeTimeWithoutPostformat.
 * @param {*} number - number value
 * @param {*} withoutSuffix - withoutSuffix value
 * @param {*} string - string value
 * @param {*} isFuture - isFuture value
 * @returns {*} result
 */
function relativeTimeWithoutPostformat(
    number,
    withoutSuffix,
    string,
    isFuture
) {
    var output = this.uRelativeTime[string];
    return isFunction(output)
        ? output(number, withoutSuffix, string, isFuture)
        : output.replace(/%d/i, number);
}

/**
 * relativeTime.
 * @param {*} number - number value
 * @param {*} withoutSuffix - withoutSuffix value
 * @param {*} string - string value
 * @param {*} isFuture - isFuture value
 * @returns {*} result
 */
function relativeTime(number, withoutSuffix, string, isFuture) {
    return this.postformat(
        relativeTimeWithoutPostformat.call(
            this,
            number,
            withoutSuffix,
            string,
            isFuture
        )
    );
}

/**
 * pastFutureWithoutPostformat.
 * @param {*} diff - diff value
 * @param {*} output - output value
 * @returns {*} result
 */
function pastFutureWithoutPostformat(diff, output) {
    var format = this.uRelativeTime[diff > 0 ? 'future' : 'past'];
    return isFunction(format) ? format(output) : format.replace(/%s/i, output);
}

/**
 * pastFuture.
 * @param {*} diff - diff value
 * @param {*} output - output value
 * @returns {*} result
 */
function pastFuture(diff, output) {
    return this.postformat(
        pastFutureWithoutPostformat.call(this, diff, output)
    );
}

defaultRelativeTime = {
    future: 'in %s',
    past: '%s ago',
    s: 'a few seconds',
    ss: '%d seconds',
    m: 'a minute',
    mm: '%d minutes',
    h: 'an hour',
    hh: '%d hours',
    d: 'a day',
    dd: '%d days',
    w: 'a week',
    ww: '%d weeks',
    M: 'a month',
    MM: '%d months',
    y: 'a year',
    yy: '%d years'
};

exports.relativeTimeWithoutPostformat = relativeTimeWithoutPostformat;
exports.relativeTime = relativeTime;
exports.pastFutureWithoutPostformat = pastFutureWithoutPostformat;
exports.pastFuture = pastFuture;
exports.defaultRelativeTime = defaultRelativeTime;
