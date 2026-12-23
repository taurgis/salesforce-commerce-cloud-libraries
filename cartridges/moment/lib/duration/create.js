'use strict';

var aspNetRegex;
var isoRegex;

var isNumber = require('../utils/is-number.js');

var toInt = require('../utils/to-int.js');

var absRound = require('../utils/abs-round.js');

var hasOwnProp = require('../utils/has-own-prop.js');

var DATE = require('../units/constants.js').DATE;

var HOUR = require('../units/constants.js').HOUR;

var MINUTE = require('../units/constants.js').MINUTE;

var SECOND = require('../units/constants.js').SECOND;

var MILLISECOND = require('../units/constants.js').MILLISECOND;

var Duration;

var isDuration;

var cloneWithOffset;

var createLocal;

var invalid;

/**
 * parseIso.
 * @param {*} inp - inp value
 * @param {*} sign - sign value
 * @returns {*} result
 */
function parseIso(inp, sign) {
    // We'd normally use ~~inp for this, but unfortunately it also
    // converts floats to ints.
    // inp may be undefined, so careful calling replace on it.
    var res = inp && parseFloat(inp.replace(',', '.'));
    // apply sign while we're at it
    return (isNaN(res) ? 0 : res) * sign;
}

/**
 * positiveMomentsDifference.
 * @param {*} base - base value
 * @param {*} other - other value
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
 * @param {*} base - base value
 * @param {*} other - other value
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
 * createDuration.
 * @param {*} input - input value
 * @param {*} key - key value
 * @returns {*} result
 */
function createDuration(input, key) {
    var duration = input;
    // matching against regexp is expensive, do it on demand
    var match = null;
    var sign;
    var ret;
    var diffRes;

    if (isDuration(input)) {
        duration = {
            ms: input.uMilliseconds,
            d: input.uDays,
            M: input.uMonths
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
        sign = match[1] === '-' ? -1 : 1;
        duration = {
            y: 0,
            d: toInt(match[DATE]) * sign,
            h: toInt(match[HOUR]) * sign,
            m: toInt(match[MINUTE]) * sign,
            s: toInt(match[SECOND]) * sign,
            ms: toInt(absRound(match[MILLISECOND] * 1000)) * sign // the millisecond decimal point is included in the match
        };
    } else if (isoRegex.exec(input)) {
        match = isoRegex.exec(input);
        sign = match[1] === '-' ? -1 : 1;
        duration = {
            y: parseIso(match[2], sign),
            M: parseIso(match[3], sign),
            w: parseIso(match[4], sign),
            d: parseIso(match[5], sign),
            h: parseIso(match[6], sign),
            m: parseIso(match[7], sign),
            s: parseIso(match[8], sign)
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

    ret = new Duration(duration);

    if (isDuration(input) && hasOwnProp(input, 'uLocale')) {
        ret.uLocale = input.uLocale;
    }

    if (isDuration(input) && hasOwnProp(input, 'uIsValid')) {
        ret.uIsValid = input.uIsValid;
    }

    return ret;
}

exports.createDuration = createDuration;

Duration = require('./constructor.js').Duration;

isDuration = require('./constructor.js').isDuration;

cloneWithOffset = require('../units/offset.js').cloneWithOffset;

createLocal = require('../create/local.js').createLocal;

invalid = require('./valid.js').createInvalid;

// ASP.NET json date format regex
aspNetRegex = /^(-|\+)?(?:(\d*)[. ])?(\d+):(\d+)(?::(\d+)(\.\d*)?)?$/;

// from http://docs.closure-library.googlecode.com/git/closure_goog_date_date.js.source.html
// somewhat more in line with 4.4.3.2 2004 spec, but allows decimal anywhere
// and further modified to allow for strings containing both week and day
isoRegex = /^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/;

createDuration.fn = Duration.prototype;

createDuration.invalid = invalid;

exports.createDuration = createDuration;
