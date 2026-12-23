'use strict';

var coreMoment = require('../moment');
var x1 = { exports: {} };
var x13 = { exports: {} };
var x6 = { exports: {} };
var x7 = { exports: {} };
var x2 = { exports: {} };
var x4 = { exports: {} };
var x3 = { exports: {} };
var x5 = { exports: {} };
var x9 = { exports: {} };
var x11 = { exports: {} };
var x14 = { exports: {} };
var x10 = { exports: {} };
var x12 = { exports: {} };
var x8 = { exports: {} };
var x15 = { exports: {} };
var x16 = { exports: {} };
var v1n0 = '_data';
var v1n1 = '_days';
var v1n2 = '_milliseconds';
var v1n3 = '_months';
var mathAbs;
/**
 * v1n4.
 * @returns {*} result
 */
function v1n4() {
    var data = this[v1n0];
    this[v1n2] = mathAbs(this[v1n2]);
    this[v1n1] = mathAbs(this[v1n1]);
    this[v1n3] = mathAbs(this[v1n3]);
    data.milliseconds = mathAbs(data.milliseconds);
    data.seconds = mathAbs(data.seconds);
    data.minutes = mathAbs(data.minutes);
    data.hours = mathAbs(data.hours);
    data.months = mathAbs(data.months);
    data.years = mathAbs(data.years);
    return this;
}
mathAbs = Math.abs;
x1.exports.abs = v1n4;
var v13n1 = '_isValid';
var ordering;
var v13n4 = require('../moment').momentModules['lib/utils/has-own-prop.js'];
var v13n3 = require('../moment').momentModules['lib/utils/to-int.js'];
var indexOf = require('../moment').momentModules['lib/utils/index-of.js'];
var v13n0;
/**
 * v13n2.
 * @param {*} m - value
 * @returns {*} result
 */
function v13n2(m) {
    var mLocal = m;
    var key;
    var unitHasDecimal = false;
    var i;
    var orderLen = ordering.length;
    var keys = Object.keys(mLocal);
    var keyIndex;
    for (keyIndex = 0; keyIndex < keys.length; keyIndex++) {
        key = keys[keyIndex];
        if (
            v13n4(mLocal, key)
            && !(
                indexOf.call(ordering, key) !== -1
                && (mLocal[key] == null || !isNaN(mLocal[key]))
            )
        ) {
            return false;
        }
    }
    for (i = 0; i < orderLen; ++i) {
        if (mLocal[ordering[i]]) {
            if (unitHasDecimal) {
                return false; // only allow non-integers for smallest unit
            }
            if (parseFloat(mLocal[ordering[i]]) !== v13n3(mLocal[ordering[i]])) {
                unitHasDecimal = true;
            }
        }
    }
    return true;
}
/**
 * v13n5.
 * @returns {*} result
 */
function v13n5() {
    return this[v13n1];
}
/**
 * createInvalid.
 * @returns {*} result
 */
function createInvalid() {
    return v13n0(NaN);
}
x13.exports = v13n2;
x13.exports.isValid = v13n5;
x13.exports.createInvalid = createInvalid;
var v6n4 = '_bubble';
var v6n0 = '_data';
var v6n1 = '_days';
var v6n5 = '_isValid';
var v6n6 = '_locale';
var v6n2 = '_milliseconds';
var v6n3 = '_months';
var normalizeObjectUnits = require('../moment').momentModules['lib/units/aliases.js'].normalizeObjectUnits;
var getLocale;
var v6n7;
/**
 * C6n0.
 * @param {*} duration - value
 */
function C6n0(duration) {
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
    this[v6n5] = v6n7(normalizedInput);
    this[v6n2] = +milliseconds
        + seconds * 1e3 // 1000
        + minutes * 6e4 // 1000 * 60
        + hours * 1000 * 60 * 60; // using 1000 * 60 * 60 instead of 36e5 to avoid floating point rounding errors https://github.com/moment/moment/issues/2978
    this[v6n1] = +days + weeks * 7;
    this[v6n3] = +months + quarters * 3 + years * 12;
    this[v6n0] = {};
    this[v6n6] = getLocale();
    this[v6n4]();
}
/**
 * v6n8.
 * @param {*} obj - value
 * @returns {*} result
 */
function v6n8(obj) {
    return obj instanceof C6n0;
}
x6.exports.Duration = C6n0;
x6.exports.isDuration = v6n8;
var v7n0 = '_days';
var v7n4 = '_isValid';
var v7n5 = '_locale';
var v7n1 = '_milliseconds';
var v7n2 = '_months';
var aspNetRegex;
var isoRegex;
var isNumber = require('../moment').momentModules['lib/utils/is-number.js'];
var v7n7 = require('../moment').momentModules['lib/utils/to-int.js'];
var absRound = require('../moment').momentModules['lib/utils/abs-round.js'];
var v7n8 = require('../moment').momentModules['lib/utils/has-own-prop.js'];
var DATE = require('../moment').momentModules['lib/units/constants.js'].DATE;
var HOUR = require('../moment').momentModules['lib/units/constants.js'].HOUR;
var MINUTE = require('../moment').momentModules['lib/units/constants.js'].MINUTE;
var SECOND = require('../moment').momentModules['lib/units/constants.js'].SECOND;
var MILLISECOND = require('../moment').momentModules['lib/units/constants.js'].MILLISECOND;
var C7n0;
var v7n6;
var cloneWithOffset;
var v7n9;
var invalid;
/**
 * parseIso.
 * @param {*} inp - value
 * @param {*} signInner - value
 * @returns {*} result
 */
function parseIso(inp, signInner) {
    var res = inp && parseFloat(inp.replace(',', '.'));
    return (isNaN(res) ? 0 : res) * signInner;
}
/**
 * positiveMomentsDifference.
 * @param {*} base - value
 * @param {*} other - value
 * @returns {*} result
 */
function positiveMomentsDifference(base, other) {
    var res = {};
    res.months = other.month() - base.month() + (other.year() - base.year()) * 12;
    if (base.clone().add(res.months, 'M').isAfter(other)) {
        --res.months;
    }
    res.milliseconds = +other - +base.clone().add(res.months, 'M');
    return res;
}
/**
 * momentsDifference.
 * @param {*} base - value
 * @param {*} other - value
 * @returns {*} result
 */
function momentsDifference(base, other) {
    var otherLocal = other;
    var res;
    if (!(base.isValid() && otherLocal.isValid())) {
        return { milliseconds: 0, months: 0 };
    }
    otherLocal = cloneWithOffset(otherLocal, base);
    if (base.isBefore(otherLocal)) {
        res = positiveMomentsDifference(base, otherLocal);
    } else {
        res = positiveMomentsDifference(otherLocal, base);
        res.milliseconds = -res.milliseconds;
        res.months = -res.months;
    }
    return res;
}
/**
 * v7n3.
 * @param {*} input - value
 * @param {*} key - value
 * @returns {*} result
 */
function v7n3(input, key) {
    var duration = input;
    var match = null;
    var signInner;
    var ret;
    var diffRes;
    if (v7n6(input)) {
        duration = {
            ms: input[v7n1],
            d: input[v7n0],
            M: input[v7n2]
        };
    } else if (isNumber(input) || !isNaN(+input)) {
        duration = {};
        if (key) {
            duration[key] = +input;
        } else {
            duration.milliseconds = +input;
        }
    } else if (aspNetRegex.exec(input)) {
        match = aspNetRegex.exec(input);
        signInner = match[1] === '-' ? -1 : 1;
        duration = {
            y: 0,
            d: v7n7(match[DATE]) * signInner,
            h: v7n7(match[HOUR]) * signInner,
            m: v7n7(match[MINUTE]) * signInner,
            s: v7n7(match[SECOND]) * signInner,
            ms: v7n7(absRound(match[MILLISECOND] * 1000)) * signInner // the millisecond decimal point is included in the match
        };
    } else if (isoRegex.exec(input)) {
        match = isoRegex.exec(input);
        signInner = match[1] === '-' ? -1 : 1;
        duration = {
            y: parseIso(match[2], signInner),
            M: parseIso(match[3], signInner),
            w: parseIso(match[4], signInner),
            d: parseIso(match[5], signInner),
            h: parseIso(match[6], signInner),
            m: parseIso(match[7], signInner),
            s: parseIso(match[8], signInner)
        };
    } else if (duration == null) {
        duration = {};
    } else if (
        typeof duration === 'object'
        && ('from' in duration || 'to' in duration)
    ) {
        diffRes = momentsDifference(
            v7n9(duration.from),
            v7n9(duration.to)
        );
        duration = {};
        duration.ms = diffRes.milliseconds;
        duration.M = diffRes.months;
    }
    ret = new C7n0(duration);
    if (v7n6(input) && v7n8(input, '_locale')) {
        ret[v7n5] = input[v7n5];
    }
    if (v7n6(input) && v7n8(input, '_isValid')) {
        ret[v7n4] = input[v7n4];
    }
    return ret;
}
x7.exports.createDuration = v7n3;
C7n0 = x6.exports.Duration;
v7n6 = x6.exports.isDuration;
var v2n3 = '_bubble';
var v2n0 = '_days';
var v2n1 = '_milliseconds';
var v2n2 = '_months';
var v2n4;
/**
 * addSubtract.
 * @param {*} duration - value
 * @param {*} input - value
 * @param {*} value - value
 * @param {*} direction - value
 * @returns {*} result
 */
function addSubtract(duration, input, value, direction) {
    var durationLocal = duration;
    var other = v2n4(input, value);
    durationLocal[v2n1] += direction * other[v2n1];
    durationLocal[v2n0] += direction * other[v2n0];
    durationLocal[v2n2] += direction * other[v2n2];
    return durationLocal[v2n3]();
}
/**
 * v2n5.
 * @param {*} input - value
 * @param {*} value - value
 * @returns {*} result
 */
function v2n5(input, value) {
    return addSubtract(this, input, value, 1);
}
/**
 * v2n6.
 * @param {*} input - value
 * @param {*} value - value
 * @returns {*} result
 */
function v2n6(input, value) {
    return addSubtract(this, input, value, -1);
}
x2.exports.add = v2n5;
x2.exports.subtract = v2n6;
var v4n0 = '_data';
var v4n1 = '_days';
var v4n2 = '_milliseconds';
var v4n3 = '_months';
var v4n6 = require('../moment').momentModules['lib/utils/abs-floor.js'];
var absCeil = require('../moment').momentModules['lib/utils/abs-ceil.js'];
/**
 * v4n4.
 * @param {*} days - value
 * @returns {*} result
 */
function v4n4(days) {
    return (days * 4800) / 146097;
}
/**
 * v4n5.
 * @param {*} months - value
 * @returns {*} result
 */
function v4n5(months) {
    return (months * 146097) / 4800;
}
/**
 * v4n7.
 * @returns {*} result
 */
function v4n7() {
    var milliseconds = this[v4n2];
    var days = this[v4n1];
    var months = this[v4n3];
    var data = this[v4n0];
    var seconds;
    var minutes;
    var hours;
    var years;
    var monthsFromDays;
    if (!(
        (milliseconds >= 0 && days >= 0 && months >= 0)
        || (milliseconds <= 0 && days <= 0 && months <= 0)
    )) {
        milliseconds += absCeil(v4n5(months) + days) * 864e5;
        days = 0;
        months = 0;
    }
    data.milliseconds = milliseconds % 1000;
    seconds = v4n6(milliseconds / 1000);
    data.seconds = seconds % 60;
    minutes = v4n6(seconds / 60);
    data.minutes = minutes % 60;
    hours = v4n6(minutes / 60);
    data.hours = hours % 24;
    days += v4n6(hours / 24);
    monthsFromDays = v4n6(v4n4(days));
    months += monthsFromDays;
    days -= absCeil(v4n5(monthsFromDays));
    years = v4n6(months / 12);
    months %= 12;
    data.days = days;
    data.months = months;
    data.years = years;
    return this;
}
x4.exports.bubble = v4n7;
x4.exports.daysToMonths = v4n4;
x4.exports.monthsToDays = v4n5;
var v3n0 = '_days';
var v3n1 = '_milliseconds';
var v3n2 = '_months';
var v3n3;
var v3n4;
var v3n5;
var v3n6;
var v3n7;
var v3n8;
var v3n9;
var v3n10;
var v3n11;
var v3n12;
var v3n13 = x4.exports.daysToMonths;
var v3n14 = x4.exports.monthsToDays;
var v3n15 = require('../moment').momentModules['lib/units/aliases.js'].normalizeUnits;
/**
 * v3n16.
 * @param {*} units - value
 * @returns {*} result
 */
function v3n16(units) {
    var unitsLocal = units;
    if (!this.isValid()) {
        return NaN;
    }
    var days;
    var months;
    var milliseconds = this[v3n1];
    unitsLocal = v3n15(unitsLocal);
    if (unitsLocal === 'month' || unitsLocal === 'quarter' || unitsLocal === 'year') {
        days = this[v3n0] + milliseconds / 864e5;
        months = this[v3n2] + v3n13(days);
        switch (unitsLocal) {
            case 'month':
                return months;
            case 'quarter':
                return months / 3;
            case 'year':
                return months / 12;
            default:
                break;
        }
    } else {
        days = this[v3n0] + Math.round(v3n14(this[v3n2]));
        switch (unitsLocal) {
            case 'week':
                return days / 7 + milliseconds / 6048e5;
            case 'day':
                return days + milliseconds / 864e5;
            case 'hour':
                return days * 24 + milliseconds / 36e5;
            case 'minute':
                return days * 1440 + milliseconds / 6e4;
            case 'second':
                return days * 86400 + milliseconds / 1000;
            case 'millisecond':
                return Math.floor(days * 864e5) + milliseconds;
            default:
                throw new Error('Unknown unit ' + unitsLocal);
        }
    }
    return undefined;
}
/**
 * makeAs.
 * @param {*} alias - value
 * @returns {*} result
 */
function makeAs(alias) {
    return function () {
        return this.as(alias);
    };
}
v3n3 = makeAs('ms');
v3n4 = makeAs('s');
v3n5 = makeAs('m');
v3n6 = makeAs('h');
v3n7 = makeAs('d');
v3n8 = makeAs('w');
v3n9 = makeAs('M');
v3n10 = makeAs('Q');
v3n11 = makeAs('y');
v3n12 = v3n3;
x3.exports.valueOf = v3n12;
x3.exports.as = v3n16;
x3.exports.asMilliseconds = v3n3;
x3.exports.asSeconds = v3n4;
x3.exports.asMinutes = v3n5;
x3.exports.asHours = v3n6;
x3.exports.asDays = v3n7;
x3.exports.asWeeks = v3n8;
x3.exports.asMonths = v3n9;
x3.exports.asQuarters = v3n10;
x3.exports.asYears = v3n11;
var v5n0;
/**
 * v5n1.
 * @returns {*} result
 */
function v5n1() {
    return v5n0(this);
}
x5.exports.clone = v5n1;
var v9n0 = '_data';
var v9n3;
var v9n4;
var v9n5;
var v9n6;
var v9n7;
var v9n8;
var v9n9;
var v9n1 = require('../moment').momentModules['lib/units/aliases.js'].normalizeUnits;
var v9n2 = require('../moment').momentModules['lib/utils/abs-floor.js'];
/**
 * v9n10.
 * @param {*} units - value
 * @returns {*} result
 */
function v9n10(units) {
    var unitsLocal = units;
    unitsLocal = v9n1(unitsLocal);
    return this.isValid() ? this[unitsLocal + 's']() : NaN;
}
/**
 * makeGetter.
 * @param {*} name - value
 * @returns {*} result
 */
function makeGetter(name) {
    return function () {
        return this.isValid() ? this[v9n0][name] : NaN;
    };
}
/**
 * v9n11.
 * @returns {*} result
 */
function v9n11() {
    return v9n2(this.days() / 7);
}
v9n3 = makeGetter('milliseconds');
v9n4 = makeGetter('seconds');
v9n5 = makeGetter('minutes');
v9n6 = makeGetter('hours');
v9n7 = makeGetter('days');
v9n8 = makeGetter('months');
v9n9 = makeGetter('years');
x9.exports.get = v9n10;
x9.exports.weeks = v9n11;
x9.exports.milliseconds = v9n3;
x9.exports.seconds = v9n4;
x9.exports.minutes = v9n5;
x9.exports.hours = v9n6;
x9.exports.days = v9n7;
x9.exports.months = v9n8;
x9.exports.years = v9n9;
var v11n0 = '_days';
var v11n1 = '_milliseconds';
var v11n2 = '_months';
var v11n3;
var v11n4 = require('../moment').momentModules['lib/utils/abs-floor.js'];
/**
 * sign.
 * @param {*} x - value
 * @returns {*} result
 */
function sign(x) {
    return (x > 0) - (x < 0) || +x;
}
/**
 * v11n5.
 * @returns {*} result
 */
function v11n5() {
    if (!this.isValid()) {
        return this.localeData().invalidDate();
    }
    var seconds = v11n3(this[v11n1]) / 1000;
    var days = v11n3(this[v11n0]);
    var months = v11n3(this[v11n2]);
    var minutes;
    var hours;
    var years;
    var s;
    var total = this.asSeconds();
    var totalSign;
    var ymSign;
    var daysSign;
    var hmsSign;
    if (!total) {
        return 'P0D';
    }
    minutes = v11n4(seconds / 60);
    hours = v11n4(minutes / 60);
    seconds %= 60;
    minutes %= 60;
    years = v11n4(months / 12);
    months %= 12;
    s = seconds ? seconds.toFixed(3).replace(/\.?0+$/, '') : '';
    totalSign = total < 0 ? '-' : '';
    ymSign = sign(this[v11n2]) !== sign(total) ? '-' : '';
    daysSign = sign(this[v11n0]) !== sign(total) ? '-' : '';
    hmsSign = sign(this[v11n1]) !== sign(total) ? '-' : '';
    return (
        totalSign
        + 'P'
        + (years ? ymSign + years + 'Y' : '')
        + (months ? ymSign + months + 'M' : '')
        + (days ? daysSign + days + 'D' : '')
        + (hours || minutes || seconds ? 'T' : '')
        + (hours ? hmsSign + hours + 'H' : '')
        + (minutes ? hmsSign + minutes + 'M' : '')
        + (seconds ? hmsSign + s + 'S' : '')
    );
}
v11n3 = Math.abs;
x11.exports.toISOString = v11n5;
var fieldRelativeTime = '_relativeTime';
var defaultRelativeTime;
var isFunction = require('../moment').momentModules['lib/utils/is-function.js'];
/**
 * v14n0.
 * @param {*} number - value
 * @param {*} withoutSuffix - value
 * @param {*} string - value
 * @param {*} isFuture - value
 * @returns {*} result
 */
function v14n0(
    number,
    withoutSuffix,
    string,
    isFuture
) {
    var output = this[fieldRelativeTime][string];
    return isFunction(output)
        ? output(number, withoutSuffix, string, isFuture)
        : output.replace(/%d/i, number);
}
/**
 * v14n2.
 * @param {*} number - value
 * @param {*} withoutSuffix - value
 * @param {*} string - value
 * @param {*} isFuture - value
 * @returns {*} result
 */
function v14n2(number, withoutSuffix, string, isFuture) {
    return this.postformat(
        v14n0.call(
            this,
            number,
            withoutSuffix,
            string,
            isFuture
        )
    );
}
/**
 * v14n1.
 * @param {*} diff - value
 * @param {*} output - value
 * @returns {*} result
 */
function v14n1(diff, output) {
    var format = this[fieldRelativeTime][diff > 0 ? 'future' : 'past'];
    return isFunction(format) ? format(output) : format.replace(/%s/i, output);
}
/**
 * pastFuture.
 * @param {*} diff - value
 * @param {*} output - value
 * @returns {*} result
 */
function pastFuture(diff, output) {
    return this.postformat(
        v14n1.call(this, diff, output)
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
x14.exports.relativeTimeWithoutPostformat = v14n0;
x14.exports.relativeTime = v14n2;
x14.exports.pastFutureWithoutPostformat = v14n1;
x14.exports.pastFuture = pastFuture;
x14.exports.defaultRelativeTime = defaultRelativeTime;
var round;
var thresholds;
var extend = require('../moment').momentModules['lib/utils/extend.js'];
var v10n3 = x14.exports.relativeTimeWithoutPostformat;
var v10n4 = x14.exports.pastFutureWithoutPostformat;
var v10n0;
/**
 * substituteTimeAgo.
 * @param {*} string - value
 * @param {*} number - value
 * @param {*} withoutSuffix - value
 * @param {*} isFuture - value
 * @param {*} localeInner - value
 * @returns {*} result
 */
function substituteTimeAgo(string, number, withoutSuffix, isFuture, localeInner) {
    return v10n3.call(
        localeInner,
        number || 1,
        !!withoutSuffix,
        string,
        isFuture
    );
}
/**
 * v10n5.
 * @param {*} posNegDuration - value
 * @param {*} withoutSuffix - value
 * @param {*} thresholdsLocal - value
 * @param {*} localeInner - value
 * @returns {*} result
 */
function v10n5(posNegDuration, withoutSuffix, thresholdsLocal, localeInner) {
    var duration = v10n0(posNegDuration).abs();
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
    a[4] = localeInner;
    return substituteTimeAgo.apply(null, a);
}
/**
 * v10n1.
 * @param {*} roundingFunction - value
 * @returns {*} result
 */
function v10n1(roundingFunction) {
    if (roundingFunction === undefined) {
        return round;
    }
    if (typeof roundingFunction === 'function') {
        round = roundingFunction;
        return true;
    }
    return false;
}
/**
 * v10n2.
 * @param {*} threshold - value
 * @param {*} limit - value
 * @returns {*} result
 */
function v10n2(threshold, limit) {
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
 * v10n6.
 * @param {*} argWithSuffix - value
 * @param {*} argThresholds - value
 * @returns {*} result
 */
function v10n6(argWithSuffix, argThresholds) {
    var argWithSuffixLocal = argWithSuffix;
    var argThresholdsLocal = argThresholds;
    if (!this.isValid()) {
        return this.localeData().invalidDate();
    }
    var withSuffix = false;
    var th = thresholds;
    var localeInner;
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
    localeInner = this.localeData();
    output = v10n5(this, !withSuffix, th, localeInner);
    if (withSuffix) {
        output = v10n4.call(localeInner, +this, output);
    }
    return localeInner.postformat(output);
}
x10.exports.getSetRelativeTimeRounding = v10n1;
x10.exports.getSetRelativeTimeThreshold = v10n2;
x10.exports.humanize = v10n6;
var C12n0;
var v12n2;
var v12n3;
var v12n16;
var v12n26;
var lang;
var locale;
var localeData;
var v12n28;
var v8n0;
var v8n1;
var v8n2;
var v8n3;
if (!x12.exports) {
    throw new Error('Moment module failed to load.');
}
v8n0 = x7.exports.createDuration;
v8n1 = x6.exports.isDuration;
v8n2 = x10.exports.getSetRelativeTimeRounding;
v8n3 = x10.exports.getSetRelativeTimeThreshold;
x8.exports.createDuration = v8n0;
x8.exports.isDuration = v8n1;
x8.exports.getSetRelativeTimeRounding = v8n2;
x8.exports.getSetRelativeTimeThreshold = v8n3;
var v15n0 = x7.exports.createDuration;
var v15n1 = require('../moment').momentModules['lib/create/local.js'].createLocal;
var v15n2 = require('../moment').momentModules['lib/moment/constructor.js'].isMoment;
/**
 * from.
 * @param {*} time - value
 * @param {*} withoutSuffix - value
 * @returns {*} result
 */
function from(time, withoutSuffix) {
    if (
        this.isValid()
        && ((v15n2(time) && time.isValid()) || v15n1(time).isValid())
    ) {
        return v15n0({ to: this, from: time })
            .locale(this.locale())
            .humanize(!withoutSuffix);
    }
    return this.localeData().invalidDate();
}
/**
 * fromNow.
 * @param {*} withoutSuffix - value
 * @returns {*} result
 */
function fromNow(withoutSuffix) {
    return this.from(v15n1(), withoutSuffix);
}
x15.exports.from = from;
x15.exports.fromNow = fromNow;
var v16n0 = x7.exports.createDuration;
var v16n1 = require('../moment').momentModules['lib/create/local.js'].createLocal;
var v16n2 = require('../moment').momentModules['lib/moment/constructor.js'].isMoment;
/**
 * to.
 * @param {*} time - value
 * @param {*} withoutSuffix - value
 * @returns {*} result
 */
function to(time, withoutSuffix) {
    if (
        this.isValid()
        && ((v16n2(time) && time.isValid()) || v16n1(time).isValid())
    ) {
        return v16n0({ from: this, to: time })
            .locale(this.locale())
            .humanize(!withoutSuffix);
    }
    return this.localeData().invalidDate();
}
/**
 * toNow.
 * @param {*} withoutSuffix - value
 * @returns {*} result
 */
function toNow(withoutSuffix) {
    return this.to(v16n1(), withoutSuffix);
}
x16.exports.to = to;
x16.exports.toNow = toNow;
v13n0 = x7.exports.createDuration;
ordering = [
    'year',
    'quarter',
    'month',
    'week',
    'day',
    'hour',
    'minute',
    'second',
    'millisecond'
];
x13.exports = v13n2;
x13.exports.isValid = v13n5;
x13.exports.createInvalid = createInvalid;
getLocale = require('../moment').momentModules['lib/locale/locales.js'].getLocale;
v6n7 = x13.exports;
x6.exports.Duration = C6n0;
x6.exports.isDuration = v6n8;
cloneWithOffset = require('../moment').momentModules['lib/units/offset.js'].cloneWithOffset;
v7n9 = require('../moment').momentModules['lib/create/local.js'].createLocal;
invalid = x13.exports.createInvalid;
aspNetRegex = /^(-|\+)?(?:(\d*)[. ])?(\d+):(\d+)(?::(\d+)(\.\d*)?)?$/;
isoRegex = /^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/;
v7n3.fn = C7n0.prototype;
v7n3.invalid = invalid;
x7.exports.createDuration = v7n3;
v2n4 = x7.exports.createDuration;
x2.exports.add = v2n5;
x2.exports.subtract = v2n6;
v5n0 = x7.exports.createDuration;
x5.exports.clone = v5n1;
v10n0 = x7.exports.createDuration;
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
x10.exports.getSetRelativeTimeRounding = v10n1;
x10.exports.getSetRelativeTimeThreshold = v10n2;
x10.exports.humanize = v10n6;
v13n4 = require('../moment').momentModules['lib/utils/has-own-prop.js'];
v13n3 = require('../moment').momentModules['lib/utils/to-int.js'];
indexOf = require('../moment').momentModules['lib/utils/index-of.js'];
v13n0 = x7.exports.createDuration;
normalizeObjectUnits = require('../moment').momentModules['lib/units/aliases.js'].normalizeObjectUnits;
getLocale = require('../moment').momentModules['lib/locale/locales.js'].getLocale;
v6n7 = x13.exports;
isNumber = require('../moment').momentModules['lib/utils/is-number.js'];
v7n7 = require('../moment').momentModules['lib/utils/to-int.js'];
absRound = require('../moment').momentModules['lib/utils/abs-round.js'];
v7n8 = require('../moment').momentModules['lib/utils/has-own-prop.js'];
DATE = require('../moment').momentModules['lib/units/constants.js'].DATE;
HOUR = require('../moment').momentModules['lib/units/constants.js'].HOUR;
MINUTE = require('../moment').momentModules['lib/units/constants.js'].MINUTE;
SECOND = require('../moment').momentModules['lib/units/constants.js'].SECOND;
MILLISECOND = require('../moment').momentModules['lib/units/constants.js'].MILLISECOND;
C7n0 = x6.exports.Duration;
v7n6 = x6.exports.isDuration;
cloneWithOffset = require('../moment').momentModules['lib/units/offset.js'].cloneWithOffset;
v7n9 = require('../moment').momentModules['lib/create/local.js'].createLocal;
invalid = x13.exports.createInvalid;
v2n4 = x7.exports.createDuration;
v4n6 = require('../moment').momentModules['lib/utils/abs-floor.js'];
absCeil = require('../moment').momentModules['lib/utils/abs-ceil.js'];
v3n13 = x4.exports.daysToMonths;
v3n14 = x4.exports.monthsToDays;
v3n15 = require('../moment').momentModules['lib/units/aliases.js'].normalizeUnits;
v5n0 = x7.exports.createDuration;
v9n1 = require('../moment').momentModules['lib/units/aliases.js'].normalizeUnits;
v9n2 = require('../moment').momentModules['lib/utils/abs-floor.js'];
v11n4 = require('../moment').momentModules['lib/utils/abs-floor.js'];
isFunction = require('../moment').momentModules['lib/utils/is-function.js'];
extend = require('../moment').momentModules['lib/utils/extend.js'];
v10n3 = x14.exports.relativeTimeWithoutPostformat;
v10n4 = x14.exports.pastFutureWithoutPostformat;
v10n0 = x7.exports.createDuration;
var v12n0 = x1.exports.abs;
var v12n14 = x3.exports.as;
var v12n4 = x3.exports.asMilliseconds;
var v12n5 = x3.exports.asSeconds;
var v12n6 = x3.exports.asMinutes;
var v12n7 = x3.exports.asHours;
var v12n8 = x3.exports.asDays;
var v12n9 = x3.exports.asWeeks;
var v12n10 = x3.exports.asMonths;
var v12n11 = x3.exports.asQuarters;
var v12n12 = x3.exports.asYears;
var v12n13 = x3.exports.valueOf;
var v12n15 = x4.exports.bubble;
var v12n24 = x9.exports.get;
var v12n17 = x9.exports.milliseconds;
var v12n18 = x9.exports.seconds;
var v12n19 = x9.exports.minutes;
var v12n20 = x9.exports.hours;
var v12n21 = x9.exports.days;
var v12n22 = x9.exports.months;
var v12n23 = x9.exports.years;
var v12n25 = x9.exports.weeks;
var v12n27 = x11.exports.toISOString;
var deprecate = require('../moment').momentModules['lib/utils/deprecate.js'].deprecate;
C12n0 = x6.exports.Duration;
v12n2 = x2.exports.add;
v12n3 = x2.exports.subtract;
v12n16 = x5.exports.clone;
v12n26 = x10.exports.humanize;
lang = require('../moment').momentModules['lib/moment/locale.js'].lang;
locale = require('../moment').momentModules['lib/moment/locale.js'].locale;
localeData = require('../moment').momentModules['lib/moment/locale.js'].localeData;
v12n28 = x13.exports.isValid;
if (!x12.exports) {
    throw new Error('Moment module failed to load.');
}
v8n0 = x7.exports.createDuration;
v8n1 = x6.exports.isDuration;
v8n2 = x10.exports.getSetRelativeTimeRounding;
v8n3 = x10.exports.getSetRelativeTimeThreshold;
v15n0 = x7.exports.createDuration;
v15n1 = require('../moment').momentModules['lib/create/local.js'].createLocal;
v15n2 = require('../moment').momentModules['lib/moment/constructor.js'].isMoment;
v16n0 = x7.exports.createDuration;
v16n1 = require('../moment').momentModules['lib/create/local.js'].createLocal;
v16n2 = require('../moment').momentModules['lib/moment/constructor.js'].isMoment;
var v12n1 = '_bubble';
v12n0 = x1.exports.abs;
v12n14 = x3.exports.as;
v12n4 = x3.exports.asMilliseconds;
v12n5 = x3.exports.asSeconds;
v12n6 = x3.exports.asMinutes;
v12n7 = x3.exports.asHours;
v12n8 = x3.exports.asDays;
v12n9 = x3.exports.asWeeks;
v12n10 = x3.exports.asMonths;
v12n11 = x3.exports.asQuarters;
v12n12 = x3.exports.asYears;
v12n13 = x3.exports.valueOf;
v12n15 = x4.exports.bubble;
v12n24 = x9.exports.get;
v12n17 = x9.exports.milliseconds;
v12n18 = x9.exports.seconds;
v12n19 = x9.exports.minutes;
v12n20 = x9.exports.hours;
v12n21 = x9.exports.days;
v12n22 = x9.exports.months;
v12n23 = x9.exports.years;
v12n25 = x9.exports.weeks;
v12n27 = x11.exports.toISOString;
deprecate = require('../moment').momentModules['lib/utils/deprecate.js'].deprecate;
C12n0 = x6.exports.Duration;
v12n2 = x2.exports.add;
v12n3 = x2.exports.subtract;
v12n16 = x5.exports.clone;
v12n26 = x10.exports.humanize;
lang = require('../moment').momentModules['lib/moment/locale.js'].lang;
locale = require('../moment').momentModules['lib/moment/locale.js'].locale;
localeData = require('../moment').momentModules['lib/moment/locale.js'].localeData;
v12n28 = x13.exports.isValid;
var proto = C12n0.prototype;
proto.isValid = v12n28;
proto.abs = v12n0;
proto.add = v12n2;
proto.subtract = v12n3;
proto.as = v12n14;
proto.asMilliseconds = v12n4;
proto.asSeconds = v12n5;
proto.asMinutes = v12n6;
proto.asHours = v12n7;
proto.asDays = v12n8;
proto.asWeeks = v12n9;
proto.asMonths = v12n10;
proto.asQuarters = v12n11;
proto.asYears = v12n12;
proto.valueOf = v12n13;
proto[v12n1] = v12n15;
proto.clone = v12n16;
proto.get = v12n24;
proto.milliseconds = v12n17;
proto.seconds = v12n18;
proto.minutes = v12n19;
proto.hours = v12n20;
proto.days = v12n21;
proto.weeks = v12n25;
proto.months = v12n22;
proto.years = v12n23;
proto.humanize = v12n26;
proto.toISOString = v12n27;
proto.toString = v12n27;
proto.toJSON = v12n27;
proto.locale = locale;
proto.localeData = localeData;
proto.toIsoString = deprecate(
    'toIsoString() is deprecated. Please use toISOString() instead (notice the capitals)',
    v12n27
);
proto.lang = lang;
var merged = {};
var mergeIndex;
var mergeKeys;
var mergeKey;
mergeKeys = Object.keys(x1.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x1.exports[mergeKey];
}
mergeKeys = Object.keys(x13.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x13.exports[mergeKey];
}
mergeKeys = Object.keys(x6.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x6.exports[mergeKey];
}
mergeKeys = Object.keys(x7.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x7.exports[mergeKey];
}
mergeKeys = Object.keys(x2.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x2.exports[mergeKey];
}
mergeKeys = Object.keys(x4.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x4.exports[mergeKey];
}
mergeKeys = Object.keys(x3.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x3.exports[mergeKey];
}
mergeKeys = Object.keys(x5.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x5.exports[mergeKey];
}
mergeKeys = Object.keys(x9.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x9.exports[mergeKey];
}
mergeKeys = Object.keys(x11.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x11.exports[mergeKey];
}
mergeKeys = Object.keys(x14.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x14.exports[mergeKey];
}
mergeKeys = Object.keys(x10.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x10.exports[mergeKey];
}
mergeKeys = Object.keys(x12.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x12.exports[mergeKey];
}
mergeKeys = Object.keys(x8.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x8.exports[mergeKey];
}
mergeKeys = Object.keys(x15.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x15.exports[mergeKey];
}
mergeKeys = Object.keys(x16.exports);
for (mergeIndex = 0; mergeIndex < mergeKeys.length; mergeIndex++) {
    mergeKey = mergeKeys[mergeIndex];
    merged[mergeKey] = x16.exports[mergeKey];
}
module.exports = merged;
if (!coreMoment) {
    throw new Error('moment core missing');
}
