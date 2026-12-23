'use strict';

var isDuration;
var fieldMilliseconds;
var fieldDays;
var fieldMonths;
var isNumber;
var aspNetRegex;
var toInt;
var DATE;
var HOUR;
var MINUTE;
var SECOND;
var absRound;
var MILLISECOND;
var isoRegex;
var createLocal;
var Duration;
var hasOwnProp;
var fieldLocale;
var fieldIsValid;
var cloneWithOffset;
var positiveMomentsDifference;
var ordering;
var indexOf;

var monthsToDays;

var daysToMonths;

var createDuration;

var isDurationValid;

var parseIso;

var momentsDifference;

var createInvalid;

/**
 * daysToMonths.
 * @param {*} daysInner - value
 * @returns {*} result
 */
daysToMonths = function (daysInner) {
    // 400 years have 146097 days (taking into account leap year rules)
    // 400 years have 12 months === 4800
    return (daysInner * 4800) / 146097;
};

/**
 * monthsToDays.
 * @param {*} monthsInner - value
 * @returns {*} result
 */
monthsToDays = function (monthsInner) {
    // the reverse of daysToMonths
    return (monthsInner * 146097) / 4800;
};

/**
 * createDuration.
 * @param {*} input - value
 * @param {*} key - value
 * @returns {*} result
 */
createDuration = function (input, key) {
    var duration = input;
    // matching against regexp is expensive, do it on demand
    var match = null;
    var signInner;
    var ret;
    var diffRes;

    if (isDuration(input)) {
        duration = {
            ms: input[fieldMilliseconds],
            d: input[fieldDays],
            M: input[fieldMonths]
        };
    } else if (isNumber(input) || !isNaN(+input)) {
        duration = {};
        if (key) {
            duration[key] = +input;
        } else {
            duration.milliseconds = +input;
        }
    } else {
        match = aspNetRegex.exec(input);
        if (match) {
            signInner = match[1] === '-' ? -1 : 1;
            duration = {
                y: 0,
                d: toInt(match[DATE]) * signInner,
                h: toInt(match[HOUR]) * signInner,
                m: toInt(match[MINUTE]) * signInner,
                s: toInt(match[SECOND]) * signInner,
                ms: toInt(absRound(match[MILLISECOND] * 1000)) * signInner // the millisecond decimal point is included in the match
            };
        } else {
            match = isoRegex.exec(input);
            if (match) {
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
                // checks for null or undefined
                duration = {};
            } else if (
                typeof duration === 'object'
                && ('from' in duration || 'to' in duration)
            ) {
                diffRes = momentsDifference(
                    createLocal(duration.from),
                    createLocal(duration.to)
                );

                duration = {};
                duration.ms = diffRes.milliseconds;
                duration.M = diffRes.months;
            }
        }
    }

    ret = new Duration(duration);

    if (isDuration(input) && hasOwnProp(input, '_locale')) {
        ret[fieldLocale] = input[fieldLocale];
    }

    if (isDuration(input) && hasOwnProp(input, '_isValid')) {
        ret[fieldIsValid] = input[fieldIsValid];
    }

    return ret;
};

/**
 * parseIso.
 * @param {*} inp - value
 * @param {*} signInner - value
 * @returns {*} result
 */
parseIso = function (inp, signInner) {
    // We'd normally use ~~inp for this, but unfortunately it also
    // converts floats to ints.
    // inp may be undefined, so careful calling replace on it.
    var res = inp && parseFloat(inp.replace(',', '.'));
    // apply sign while we're at it
    return (isNaN(res) ? 0 : res) * signInner;
};

/**
 * momentsDifference.
 * @param {*} base - value
 * @param {*} other - value
 * @returns {*} result
 */
momentsDifference = function (base, other) {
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
};

/**
 * isDurationValid.
 * @param {*} m - value
 * @returns {*} result
 */
isDurationValid = function (m) {
    var key;
    var unitHasDecimal = false;
    var i;
    var orderLen = ordering.length;
    var ownKeys1 = Object.keys(m);
    var ownIndex1;
    for (ownIndex1 = 0; ownIndex1 < ownKeys1.length; ownIndex1++) {
        key = ownKeys1[ownIndex1];
        if (
            hasOwnProp(m, key)
            && !(
                indexOf.call(ordering, key) !== -1
                && (m[key] == null || !isNaN(m[key]))
            )
        ) {
            return false;
        }
    }

    for (i = 0; i < orderLen; ++i) {
        if (m[ordering[i]]) {
            if (unitHasDecimal) {
                return false; // only allow non-integers for smallest unit
            }
            if (parseFloat(m[ordering[i]]) !== toInt(m[ordering[i]])) {
                unitHasDecimal = true;
            }
        }
    }

    return true;
};

/**
 * createInvalid.
 * @returns {*} result
 */
createInvalid = function () {
    return createDuration(NaN);
};

var fieldBubble = '_bubble';

var fieldData = '_data';

fieldDays = '_days';

fieldIsValid = '_isValid';

fieldLocale = '_locale';

fieldMilliseconds = '_milliseconds';

fieldMonths = '_months';

var moment = require('../moment');

var I = moment.momentInternals;

DATE = I.DATE;

HOUR = I.HOUR;

MILLISECOND = I.MILLISECOND;

MINUTE = I.MINUTE;

SECOND = I.SECOND;

var absCeil = I.absCeil;

var absFloor = I.absFloor;

absRound = I.absRound;

cloneWithOffset = I.cloneWithOffset;

createLocal = I.createLocal;

var deprecate = I.deprecate;

var extend = I.extend;

var getLocale = I.getLocale;

hasOwnProp = I.hasOwnProp;

indexOf = I.indexOf;

var isMoment = I.isMoment;

isNumber = I.isNumber;

var lang = I.lang;

var locale = I.locale;

var localeData = I.localeData;

var normalizeObjectUnits = I.normalizeObjectUnits;

var normalizeUnits = I.normalizeUnits;

var pastFutureWithoutPostformat = I.pastFutureWithoutPostformat;

var relativeTimeWithoutPostformat = I.relativeTimeWithoutPostformat;

toInt = I.toInt;

/* duration/abs.js */
var mathAbs = Math.abs;

/**
 * abs.
 * @returns {*} result
 */
function abs() {
    var data = this[fieldData];

    this[fieldMilliseconds] = mathAbs(this[fieldMilliseconds]);
    this[fieldDays] = mathAbs(this[fieldDays]);
    this[fieldMonths] = mathAbs(this[fieldMonths]);

    data.milliseconds = mathAbs(data.milliseconds);
    data.seconds = mathAbs(data.seconds);
    data.minutes = mathAbs(data.minutes);
    data.hours = mathAbs(data.hours);
    data.months = mathAbs(data.months);
    data.years = mathAbs(data.years);

    return this;
}

/* duration/bubble.js */

/**
 * bubble.
 * @returns {*} result
 */
function bubble() {
    var millisecondsInner = this[fieldMilliseconds];
    var daysInner = this[fieldDays];
    var monthsInner = this[fieldMonths];
    var data = this[fieldData];
    var secondsInner;
    var minutesInner;
    var hoursInner;
    var yearsInner;
    var monthsFromDays;

    // if we have a mix of positive and negative values, bubble down first
    // check: https://github.com/moment/moment/issues/2166
    if (!(
        (millisecondsInner >= 0 && daysInner >= 0 && monthsInner >= 0)
        || (millisecondsInner <= 0 && daysInner <= 0 && monthsInner <= 0)
    )) {
        millisecondsInner += absCeil(monthsToDays(monthsInner) + daysInner) * 864e5;
        daysInner = 0;
        monthsInner = 0;
    }

    // The following code bubbles up values, see the tests for
    // examples of what that means.
    data.milliseconds = millisecondsInner % 1000;

    secondsInner = absFloor(millisecondsInner / 1000);
    data.seconds = secondsInner % 60;

    minutesInner = absFloor(secondsInner / 60);
    data.minutes = minutesInner % 60;

    hoursInner = absFloor(minutesInner / 60);
    data.hours = hoursInner % 24;

    daysInner += absFloor(hoursInner / 24);

    // convert days to months
    monthsFromDays = absFloor(daysToMonths(daysInner));
    monthsInner += monthsFromDays;
    daysInner -= absCeil(monthsToDays(monthsFromDays));

    // 12 months -> 1 year
    yearsInner = absFloor(monthsInner / 12);
    monthsInner %= 12;

    data.days = daysInner;
    data.months = monthsInner;
    data.years = yearsInner;

    return this;
}

/* duration/get.js */

/**
 * get.
 * @param {*} units - value
 * @returns {*} result
 */
function get(units) {
    var unitsLocal = units;
    unitsLocal = normalizeUnits(unitsLocal);
    return this.isValid() ? this[unitsLocal + 's']() : NaN;
}

/**
 * makeGetter.
 * @param {*} name - value
 * @returns {*} result
 */
function makeGetter(name) {
    return function () {
        return this.isValid() ? this[fieldData][name] : NaN;
    };
}

var milliseconds = makeGetter('milliseconds');

var seconds = makeGetter('seconds');

var minutes = makeGetter('minutes');

var hours = makeGetter('hours');

var days = makeGetter('days');

var months = makeGetter('months');

var years = makeGetter('years');

/**
 * weeks.
 * @returns {*} result
 */
function weeks() {
    return absFloor(this.days() / 7);
}

/* duration/iso-string.js */

var absValue = Math.abs;

/**
 * sign.
 * @param {*} x - value
 * @returns {*} result
 */
function sign(x) {
    return (x > 0) - (x < 0) || +x;
}

/**
 * toISOString.
 * @returns {*} result
 */
function toISOString() {
    // for ISO strings we do not use the normal bubbling rules:
    //  * milliseconds bubble up until they become hours
    //  * days do not bubble at all
    //  * months bubble up until they become years
    // This is because there is no context-free conversion between hours and days
    // (think of clock changes)
    // and also not between days and months (28-31 days per month)
    if (!this.isValid()) {
        return this.localeData().invalidDate();
    }

    var secondsInner = absValue(this[fieldMilliseconds]) / 1000;
    var daysInner = absValue(this[fieldDays]);
    var monthsInner = absValue(this[fieldMonths]);
    var minutesInner;
    var hoursInner;
    var yearsInner;
    var s;
    var total = this.asSeconds();
    var totalSign;
    var ymSign;
    var daysSign;
    var hmsSign;

    if (!total) {
        // this is the same as C#'s (Noda) and python (isodate)...
        // but not other JS (goog.date)
        return 'P0D';
    }

    // 3600 seconds -> 60 minutes -> 1 hour
    minutesInner = absFloor(secondsInner / 60);
    hoursInner = absFloor(minutesInner / 60);
    secondsInner %= 60;
    minutesInner %= 60;

    // 12 months -> 1 year
    yearsInner = absFloor(monthsInner / 12);
    monthsInner %= 12;

    // inspired by https://github.com/dordille/moment-isoduration/blob/master/moment.isoduration.js
    s = secondsInner ? secondsInner.toFixed(3).replace(/\.?0+$/, '') : '';

    totalSign = total < 0 ? '-' : '';
    ymSign = sign(this[fieldMonths]) !== sign(total) ? '-' : '';
    daysSign = sign(this[fieldDays]) !== sign(total) ? '-' : '';
    hmsSign = sign(this[fieldMilliseconds]) !== sign(total) ? '-' : '';

    return (
        totalSign
        + 'P'
        + (yearsInner ? ymSign + yearsInner + 'Y' : '')
        + (monthsInner ? ymSign + monthsInner + 'M' : '')
        + (daysInner ? daysSign + daysInner + 'D' : '')
        + (hoursInner || minutesInner || secondsInner ? 'T' : '')
        + (hoursInner ? hmsSign + hoursInner + 'H' : '')
        + (minutesInner ? hmsSign + minutesInner + 'M' : '')
        + (secondsInner ? hmsSign + s + 'S' : '')
    );
}

/* duration/as.js */

/**
 * as.
 * @param {*} units - value
 * @returns {*} result
 */
function as(units) {
    var unitsLocal = units;
    if (!this.isValid()) {
        return NaN;
    }
    var daysInner;
    var monthsInner;
    var millisecondsInner = this[fieldMilliseconds];

    unitsLocal = normalizeUnits(unitsLocal);

    if (unitsLocal === 'month' || unitsLocal === 'quarter' || unitsLocal === 'year') {
        daysInner = this[fieldDays] + millisecondsInner / 864e5;
        monthsInner = this[fieldMonths] + daysToMonths(daysInner);
        switch (unitsLocal) {
            case 'month':
                return monthsInner;
            case 'quarter':
                return monthsInner / 3;
            case 'year':
                return monthsInner / 12;
            default:
                break;
        }
    } else {
        // handle milliseconds separately because of floating point math errors (issue #1867)
        daysInner = this[fieldDays] + Math.round(monthsToDays(this[fieldMonths]));
        switch (unitsLocal) {
            case 'week':
                return daysInner / 7 + millisecondsInner / 6048e5;
            case 'day':
                return daysInner + millisecondsInner / 864e5;
            case 'hour':
                return daysInner * 24 + millisecondsInner / 36e5;
            case 'minute':
                return daysInner * 1440 + millisecondsInner / 6e4;
            case 'second':
                return daysInner * 86400 + millisecondsInner / 1000;
            // Math.floor prevents floating point math errors here
            case 'millisecond':
                return Math.floor(daysInner * 864e5) + millisecondsInner;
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

var asMilliseconds = makeAs('ms');

var asSeconds = makeAs('s');

var asMinutes = makeAs('m');

var asHours = makeAs('h');

var asDays = makeAs('d');

var asWeeks = makeAs('w');

var asMonths = makeAs('M');

var asQuarters = makeAs('Q');

var asYears = makeAs('y');

var valueOf = asMilliseconds;

/* duration/add-subtract.js */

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
    var other = createDuration(input, value);

    durationLocal[fieldMilliseconds] += direction * other[fieldMilliseconds];
    durationLocal[fieldDays] += direction * other[fieldDays];
    durationLocal[fieldMonths] += direction * other[fieldMonths];

    return durationLocal[fieldBubble]();
}

// supports only 2.0-style add(1, 's') or add(duration)
/**
 * add.
 * @param {*} input - value
 * @param {*} value - value
 * @returns {*} result
 */
function add(input, value) {
    return addSubtract(this, input, value, 1);
}

// supports only 2.0-style subtract(1, 's') or subtract(duration)
/**
 * subtract.
 * @param {*} input - value
 * @param {*} value - value
 * @returns {*} result
 */
function subtract(input, value) {
    return addSubtract(this, input, value, -1);
}

/* duration/clone.js */

/**
 * clone.
 * @returns {*} result
 */
function clone() {
    return createDuration(this);
}

/* duration/constructor.js */

/**
 * Duration.
 * @param {*} duration - value
 */
Duration = function (duration) {
    var normalizedInput = normalizeObjectUnits(duration);
    var yearsInner = normalizedInput.year || 0;
    var quarters = normalizedInput.quarter || 0;
    var monthsInner = normalizedInput.month || 0;
    var weeksInner = normalizedInput.week || normalizedInput.isoWeek || 0;
    var daysInner = normalizedInput.day || 0;
    var hoursInner = normalizedInput.hour || 0;
    var minutesInner = normalizedInput.minute || 0;
    var secondsInner = normalizedInput.second || 0;
    var millisecondsInner = normalizedInput.millisecond || 0;

    this[fieldIsValid] = isDurationValid(normalizedInput);

    // representation for dateAddRemove
    this[fieldMilliseconds] = +millisecondsInner
        + secondsInner * 1e3 // 1000
        + minutesInner * 6e4 // 1000 * 60
        + hoursInner * 1000 * 60 * 60; // using 1000 * 60 * 60 instead of 36e5 to avoid floating point rounding errors https://github.com/moment/moment/issues/2978
    // Because of dateAddRemove treats 24 hours as different from a
    // day when working around DST, we need to store them separately
    this[fieldDays] = +daysInner + weeksInner * 7;
    // It is impossible to translate months into days without knowing
    // which months you are are talking about, so we have to store
    // it separately.
    this[fieldMonths] = +monthsInner + quarters * 3 + yearsInner * 12;

    this[fieldData] = {};

    this[fieldLocale] = getLocale();

    this[fieldBubble]();
};

/**
 * isDuration.
 * @param {*} obj - value
 * @returns {*} result
 */
isDuration = function (obj) {
    return obj instanceof Duration;
};

/* duration/create.js */

// ASP.NET json date format regex
aspNetRegex = /^(-|\+)?(?:(\d*)[. ])?(\d+):(\d+)(?::(\d+)(\.\d*)?)?$/;

// from http://docs.closure-library.googlecode.com/git/closure_goog_date_date.js.source.html
// somewhat more in line with 4.4.3.2 2004 spec, but allows decimal anywhere
// and further modified to allow for strings containing both week and day
isoRegex = /^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/;

/**
 * positiveMomentsDifference.
 * @param {*} base - value
 * @param {*} other - value
 * @returns {*} result
 */
positiveMomentsDifference = function (base, other) {
    var res = {};

    res.months = other.month() - base.month() + (other.year() - base.year()) * 12;
    if (base.clone().add(res.months, 'M').isAfter(other)) {
        --res.months;
    }

    res.milliseconds = +other - +base.clone().add(res.months, 'M');

    return res;
};

/* duration/humanize.js */

var round = Math.round;

var thresholds = {
    ss: 44, // a few seconds to seconds
    s: 45, // seconds to minute
    m: 45, // minutes to hour
    h: 22, // hours to day
    d: 26, // days to month/week
    w: null, // weeks to month
    M: 11 // months to year
};

// helper function for moment.fn.from, moment.fn.fromNow, and moment.duration.fn.humanize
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
    return relativeTimeWithoutPostformat.call(
        localeInner,
        number || 1,
        !!withoutSuffix,
        string,
        isFuture
    );
}

/**
 * relativeTime.
 * @param {*} posNegDuration - value
 * @param {*} withoutSuffix - value
 * @param {*} thresholdsInner - value
 * @param {*} localeInner - value
 * @returns {*} result
 */
function relativeTime(posNegDuration, withoutSuffix, thresholdsInner, localeInner) {
    var duration = createDuration(posNegDuration).abs();
    var secondsInner = round(duration.as('s'));
    var minutesInner = round(duration.as('m'));
    var hoursInner = round(duration.as('h'));
    var daysInner = round(duration.as('d'));
    var monthsInner = round(duration.as('M'));
    var weeksInner = round(duration.as('w'));
    var yearsInner = round(duration.as('y'));
    var a = (secondsInner <= thresholdsInner.ss && ['s', secondsInner])
            || (secondsInner < thresholdsInner.s && ['ss', secondsInner])
            || (minutesInner <= 1 && ['m'])
            || (minutesInner < thresholdsInner.m && ['mm', minutesInner])
            || (hoursInner <= 1 && ['h'])
            || (hoursInner < thresholdsInner.h && ['hh', hoursInner])
            || (daysInner <= 1 && ['d'])
            || (daysInner < thresholdsInner.d && ['dd', daysInner]);

    if (thresholdsInner.w != null) {
        a = a
            || (weeksInner <= 1 && ['w'])
            || (weeksInner < thresholdsInner.w && ['ww', weeksInner]);
    }
    a = a
        || (monthsInner <= 1 && ['M'])
        || (monthsInner < thresholdsInner.M && ['MM', monthsInner])
        || (yearsInner <= 1 && ['y']) || ['yy', yearsInner];

    a[2] = withoutSuffix;
    a[3] = +posNegDuration > 0;
    a[4] = localeInner;
    return substituteTimeAgo.apply(null, a);
}

// This function allows you to set the rounding function for relative time strings
/**
 * getSetRelativeTimeRounding.
 * @param {*} roundingFunction - value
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
 * @param {*} threshold - value
 * @param {*} limit - value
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
 * @param {*} argWithSuffix - value
 * @param {*} argThresholds - value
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
    output = relativeTime(this, !withSuffix, th, localeInner);

    if (withSuffix) {
        output = pastFutureWithoutPostformat.call(localeInner, +this, output);
    }

    return localeInner.postformat(output);
}

/* duration/valid.js */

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

/**
 * isValid.
 * @returns {*} result
 */
function isValid() {
    return this[fieldIsValid];
}

/* moment/from.js */

/**
 * from.
 * @param {*} time - value
 * @param {*} withoutSuffix - value
 * @returns {*} result
 */
function from(time, withoutSuffix) {
    if (
        this.isValid()
        && ((isMoment(time) && time.isValid()) || createLocal(time).isValid())
    ) {
        return createDuration({ to: this, from: time })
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
    return this.from(createLocal(), withoutSuffix);
}

/* moment/to.js */

/**
 * to.
 * @param {*} time - value
 * @param {*} withoutSuffix - value
 * @returns {*} result
 */
function to(time, withoutSuffix) {
    if (
        this.isValid()
        && ((isMoment(time) && time.isValid()) || createLocal(time).isValid())
    ) {
        return createDuration({ from: this, to: time })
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
    return this.to(createLocal(), withoutSuffix);
}

/* duration/duration.js */
// Side effect imports

/* duration/prototype.js */

var proto = Duration.prototype;

createDuration.fn = Duration.prototype;

createDuration.createInvalid = createInvalid;

proto.isValid = isValid;

proto.abs = abs;

proto.add = add;

proto.subtract = subtract;

proto.as = as;

proto.asMilliseconds = asMilliseconds;

proto.asSeconds = asSeconds;

proto.asMinutes = asMinutes;

proto.asHours = asHours;

proto.asDays = asDays;

proto.asWeeks = asWeeks;

proto.asMonths = asMonths;

proto.asQuarters = asQuarters;

proto.asYears = asYears;

proto.valueOf = valueOf;

proto[fieldBubble] = bubble;

proto.clone = clone;

proto.get = get;

proto.milliseconds = milliseconds;

proto.seconds = seconds;

proto.minutes = minutes;

proto.hours = hours;

proto.days = days;

proto.weeks = weeks;

proto.months = months;

proto.years = years;

proto.humanize = humanize;

proto.toISOString = toISOString;

proto.toString = toISOString;

proto.toJSON = toISOString;

proto.locale = locale;

proto.localeData = localeData;

// Deprecations

proto.toIsoString = deprecate(
    'toIsoString() is deprecated. Please use toISOString() instead (notice the capitals)',
    toISOString
);

proto.lang = lang;

createDuration.fn = Duration.prototype;

createDuration.invalid = createInvalid;

moment.duration = createDuration;

moment.isDuration = isDuration;

module.exports = {
    createDuration: createDuration,
    isDuration: isDuration,
    getSetRelativeTimeRounding: getSetRelativeTimeRounding,
    getSetRelativeTimeThreshold: getSetRelativeTimeThreshold,
    from: from,
    fromNow: fromNow,
    to: to,
    toNow: toNow
};
