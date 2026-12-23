'use strict';

var extend = require('../utils/extend.js');

var getParsingFlags = require('../create/parsing-flags.js');

var some = require('../utils/some.js');

var createUTC;

/**
 * isValid.
 * @param {*} m - m value
 * @returns {*} result
 */
function isValid(m) {
    var mLocal = m;
    var flags = null;
    var parsedParts = false;
    var isNowValid = mLocal.uD && !isNaN(mLocal.uD.getTime());
    if (isNowValid) {
        flags = getParsingFlags(mLocal);
        parsedParts = some.call(flags.parsedDateParts, function (i) {
            return i != null;
        });
        isNowValid = flags.overflow < 0
            && !flags.empty
            && !flags.invalidEra
            && !flags.invalidMonth
            && !flags.invalidOffset
            && !flags.invalidWeekday
            && !flags.weekdayMismatch
            && !flags.nullInput
            && !flags.invalidFormat
            && !flags.userInvalidated
            && (!flags.meridiem || (flags.meridiem && parsedParts));
        if (mLocal.uStrict) {
            isNowValid = isNowValid
                && flags.charsLeftOver === 0
                && flags.unusedTokens.length === 0
                && flags.bigHour === undefined;
        }
    }
    if (Object.isFrozen == null || !Object.isFrozen(mLocal)) {
        mLocal.uIsValid = isNowValid;
    } else {
        return isNowValid;
    }
    return mLocal.uIsValid;
}

/**
 * createInvalid.
 * @param {*} flags - flags value
 * @returns {*} result
 */
function createInvalid(flags) {
    var m = createUTC(NaN);
    if (flags != null) {
        extend(getParsingFlags(m), flags);
    } else {
        getParsingFlags(m).userInvalidated = true;
    }

    return m;
}

exports.isValid = isValid;
exports.createInvalid = createInvalid;

createUTC = require('./utc.js').createUTC;

exports.isValid = isValid;
exports.createInvalid = createInvalid;
