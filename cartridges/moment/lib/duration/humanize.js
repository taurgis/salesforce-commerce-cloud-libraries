'use strict';

var round;
var thresholds;

var extend = require('../utils/extend.js');

var relativeTimeWithoutPostformat = require('../locale/relative.js').relativeTimeWithoutPostformat;

var pastFutureWithoutPostformat = require('../locale/relative.js').pastFutureWithoutPostformat;

var createDuration;

// helper function for moment.fn.from, moment.fn.fromNow, and moment.duration.fn.humanize
/**
 * substituteTimeAgo.
 * @param {*} string - string value
 * @param {*} number - number value
 * @param {*} withoutSuffix - withoutSuffix value
 * @param {*} isFuture - isFuture value
 * @param {*} locale - locale value
 * @returns {*} result
 */
function substituteTimeAgo(string, number, withoutSuffix, isFuture, locale) {
    return relativeTimeWithoutPostformat.call(
        locale,
        number || 1,
        !!withoutSuffix,
        string,
        isFuture
    );
}

/**
 * relativeTime.
 * @param {*} posNegDuration - posNegDuration value
 * @param {*} withoutSuffix - withoutSuffix value
 * @param {*} thresholdsLocal - thresholds value
 * @param {*} locale - locale value
 * @returns {*} result
 */
function relativeTime(posNegDuration, withoutSuffix, thresholdsLocal, locale) {
    var duration = createDuration(posNegDuration).abs();
    var seconds = round(duration.as('s'));
    var minutes = round(duration.as('m'));
    var hours = round(duration.as('h'));
    var days = round(duration.as('d'));
    var months = round(duration.as('M'));
    var weeks = round(duration.as('w'));
    var years = round(duration.as('y'));
    var a = (seconds <= thresholdsLocal.ss && ['s', seconds])
            || (seconds < thresholdsLocal.s && ['ss', seconds])
            || (minutes <= 1 && ['m'])
            || (minutes < thresholdsLocal.m && ['mm', minutes])
            || (hours <= 1 && ['h'])
            || (hours < thresholdsLocal.h && ['hh', hours])
            || (days <= 1 && ['d'])
            || (days < thresholdsLocal.d && ['dd', days]);

    if (thresholdsLocal.w != null) {
        a = a
            || (weeks <= 1 && ['w'])
            || (weeks < thresholdsLocal.w && ['ww', weeks]);
    }
    a = a
        || (months <= 1 && ['M'])
        || (months < thresholdsLocal.M && ['MM', months])
        || (years <= 1 && ['y']) || ['yy', years];

    a[2] = withoutSuffix;
    a[3] = +posNegDuration > 0;
    a[4] = locale;
    return substituteTimeAgo.apply(null, a);
}

// This function allows you to set the rounding function for relative time strings
/**
 * getSetRelativeTimeRounding.
 * @param {*} roundingFunction - roundingFunction value
 * @returns {*} result
 */
function getSetRelativeTimeRounding(roundingFunction) {
    if (roundingFunction === undefined) {
        return round;
    }
    if (typeof roundingFunction === 'function') {
        round = roundingFunction;
        return true;
    }
    return false;
}

// This function allows you to set a threshold for relative time strings
/**
 * getSetRelativeTimeThreshold.
 * @param {*} threshold - threshold value
 * @param {*} limit - limit value
 * @returns {*} result
 */
function getSetRelativeTimeThreshold(threshold, limit) {
    if (thresholds[threshold] === undefined) {
        return false;
    }
    if (limit === undefined) {
        return thresholds[threshold];
    }
    thresholds[threshold] = limit;
    if (threshold === 's') {
        thresholds.ss = limit - 1;
    }
    return true;
}

/**
 * humanize.
 * @param {*} argWithSuffix - argWithSuffix value
 * @param {*} argThresholds - argThresholds value
 * @returns {*} result
 */
function humanize(argWithSuffix, argThresholds) {
    var argWithSuffixLocal = argWithSuffix;
    var argThresholdsLocal = argThresholds;
    if (!this.isValid()) {
        return this.localeData().invalidDate();
    }

    var withSuffix = false;
    var th = thresholds;
    var locale;
    var output;

    if (typeof argWithSuffixLocal === 'object') {
        argThresholdsLocal = argWithSuffixLocal;
        argWithSuffixLocal = false;
    }
    if (typeof argWithSuffixLocal === 'boolean') {
        withSuffix = argWithSuffixLocal;
    }
    if (typeof argThresholdsLocal === 'object') {
        th = extend(extend({}, thresholds), argThresholdsLocal || {});
        if (argThresholdsLocal.s != null && argThresholdsLocal.ss == null) {
            th.ss = argThresholdsLocal.s - 1;
        }
    }

    locale = this.localeData();
    output = relativeTime(this, !withSuffix, th, locale);

    if (withSuffix) {
        output = pastFutureWithoutPostformat.call(locale, +this, output);
    }

    return locale.postformat(output);
}

exports.getSetRelativeTimeRounding = getSetRelativeTimeRounding;
exports.getSetRelativeTimeThreshold = getSetRelativeTimeThreshold;
exports.humanize = humanize;

createDuration = require('./create.js').createDuration;

round = Math.round;

thresholds = {
    ss: 44, // a few seconds to seconds
    s: 45, // seconds to minute
    m: 45, // minutes to hour
    h: 22, // hours to day
    d: 26, // days to month/week
    w: null, // weeks to month
    M: 11 // months to year
};

exports.getSetRelativeTimeRounding = getSetRelativeTimeRounding;
exports.getSetRelativeTimeThreshold = getSetRelativeTimeThreshold;
exports.humanize = humanize;
