'use strict';

var chunkOffset;

var zeroFill = require('../utils/zero-fill.js');

var isMoment = require('../moment/constructor.js').isMoment;

var copyConfig = require('../moment/constructor.js').copyConfig;

var addRegexToken = require('../parse/regex.js').addRegexToken;

var matchOffset = require('../parse/regex.js').matchOffset;

var matchShortOffset = require('../parse/regex.js').matchShortOffset;

var addParseToken = require('../parse/token.js').addParseToken;

var isDate = require('../utils/is-date.js');

var aliasMoment = require('../utils/underscore-alias.js').aliasMoment;

var toInt = require('../utils/to-int.js');

var isUndefined = require('../utils/is-undefined.js');

var compareArrays = require('../utils/compare-arrays.js');

var hooks = require('../utils/hooks.js').hooks;

var getParsingFlags = require('../create/parsing-flags.js');

var loadDuration;

var addSubtract;

var addFormatToken;

var createLocal;

var prepareConfig;

var createUTC;

// FORMATTING

/**
 * offset.
 * @param {*} token - token value
 * @param {*} separator - separator value
 */
function offset(token, separator) {
    addFormatToken(token, 0, 0, function () {
        var offsetValue = this.utcOffset();
        var sign = '+';
        if (offsetValue < 0) {
            offsetValue = -offsetValue;
            sign = '-';
        }
        return (
            sign
            + zeroFill(~~(offsetValue / 60), 2)
            + separator
            + zeroFill(~~offsetValue % 60, 2)
        );
    });
}

/**
 * offsetFromString.
 * @param {*} matcher - matcher value
 * @param {*} string - string value
 * @returns {*} result
 */
function offsetFromString(matcher, string) {
    var matches = (string || '').match(matcher);
    var chunk;
    var parts;
    var minutes;

    if (matches === null) {
        return null;
    }

    chunk = matches[matches.length - 1] || [];
    parts = (chunk + '').match(chunkOffset) || ['-', 0, 0];
    minutes = +(parts[1] * 60) + toInt(parts[2]);

    if (
        toInt(parts[2]) > 59
        || (parts[0] === '+' ? minutes > 14 * 60 : minutes > 12 * 60)
    ) {
        return null;
    }

    return (function () {
        if (minutes === 0) {
            return (0);
        }
        if (parts[0] === '+') {
            return (minutes);
        }
        return (-minutes);
    }.call(this));
}

// Return a moment from input, that is local/utc/zone equivalent to model.
/**
 * cloneWithOffset.
 * @param {*} input - input value
 * @param {*} model - model value
 * @returns {*} result
 */
function cloneWithOffset(input, model) {
    var res; var
        diff;
    if (model.uIsUTC) {
        res = model.clone();
        diff = (isMoment(input) || isDate(input)
            ? input.valueOf()
            : createLocal(input).valueOf()) - res.valueOf();
        // Use low-level api, because this fn is low-level api.
        res.uD.setTime(res.uD.valueOf() + diff);
        hooks.updateOffset(res, false);
        return res;
    }
    return createLocal(input).local();
}

/**
 * getDateOffset.
 * @param {*} m - m value
 * @returns {*} result
 */
function getDateOffset(m) {
    // On Firefox.24 Date#getTimezoneOffset returns a floating point.
    // https://github.com/moment/moment/pull/1871
    return -Math.round(m.uD.getTimezoneOffset());
}

// MOMENTS

// keepLocalTime = true means only change the timezone, without
// affecting the local hour. So 5:31:26 +0300 --[utcOffset(2, true)]-->
// 5:31:26 +0200 It is possible that 5:31:26 doesn't exist with offset
// +0200, so we adjust the time as needed, to be valid.
//
// Keeping the time actually adds/subtracts (one hour)
// from the actual represented time. That is why we call updateOffset
// a second time. In case it wants us to change the offset again
// _changeInProgress == true case, then we have to adjust, because
// there is no such time in the given timezone.
/**
 * getSetOffset.
 * @param {*} input - input value
 * @param {*} keepLocalTime - keepLocalTime value
 * @param {*} keepMinutes - keepMinutes value
 * @returns {*} result
 */
function getSetOffset(input, keepLocalTime, keepMinutes) {
    var inputLocal = input;
    var offsetValue = this.uOffset || 0;
    var localAdjust;
    if (!this.isValid()) {
        return inputLocal != null ? this : NaN;
    }
    if (inputLocal != null) {
        if (typeof inputLocal === 'string') {
            inputLocal = offsetFromString(matchShortOffset, inputLocal);
            if (inputLocal === null) {
                return this;
            }
        } else if (Math.abs(inputLocal) < 16 && !keepMinutes) {
            inputLocal *= 60;
        }
        if (!this.uIsUTC && keepLocalTime) {
            localAdjust = getDateOffset(this);
        }
        this.uOffset = inputLocal;
        this.uIsUTC = true;
        if (localAdjust != null) {
            this.add(localAdjust, 'm');
        }
        if (offsetValue !== inputLocal) {
            if (!keepLocalTime || this.uChangeInProgress) {
                addSubtract(
                    this,
                    loadDuration().createDuration(inputLocal - offsetValue, 'm'),
                    1,
                    false
                );
            } else if (!this.uChangeInProgress) {
                this.uChangeInProgress = true;
                hooks.updateOffset(this, true);
                this.uChangeInProgress = null;
            }
        }
        return this;
    }
    return this.uIsUTC ? offsetValue : getDateOffset(this);
}

/**
 * getSetZone.
 * @param {*} input - input value
 * @param {*} keepLocalTime - keepLocalTime value
 * @returns {*} result
 */
function getSetZone(input, keepLocalTime) {
    var inputLocal = input;
    if (inputLocal != null) {
        if (typeof inputLocal !== 'string') {
            inputLocal = -inputLocal;
        }

        this.utcOffset(inputLocal, keepLocalTime);

        return this;
    }
    return -this.utcOffset();
}

/**
 * setOffsetToUTC.
 * @param {*} keepLocalTime - keepLocalTime value
 * @returns {*} result
 */
function setOffsetToUTC(keepLocalTime) {
    return this.utcOffset(0, keepLocalTime);
}

/**
 * setOffsetToLocal.
 * @param {*} keepLocalTime - keepLocalTime value
 * @returns {*} result
 */
function setOffsetToLocal(keepLocalTime) {
    if (this.uIsUTC) {
        this.utcOffset(0, keepLocalTime);
        this.uIsUTC = false;

        if (keepLocalTime) {
            this.subtract(getDateOffset(this), 'm');
        }
    }
    return this;
}

/**
 * setOffsetToParsedOffset.
 * @returns {*} result
 */
function setOffsetToParsedOffset() {
    if (this.uTzm != null) {
        this.utcOffset(this.uTzm, false, true);
    } else if (typeof this.uI === 'string') {
        var tZone = offsetFromString(matchOffset, this.uI);
        if (tZone != null) {
            this.utcOffset(tZone);
        } else {
            this.utcOffset(0, true);
        }
    }
    return this;
}

/**
 * hasAlignedHourOffset.
 * @param {*} input - input value
 * @returns {*} result
 */
function hasAlignedHourOffset(input) {
    var inputLocal = input;
    if (!this.isValid()) {
        return false;
    }
    inputLocal = inputLocal ? createLocal(inputLocal).utcOffset() : 0;

    return (this.utcOffset() - inputLocal) % 60 === 0;
}

/**
 * isDaylightSavingTime.
 * @returns {*} result
 */
function isDaylightSavingTime() {
    return (
        this.utcOffset() > this.clone().month(0).utcOffset()
        || this.utcOffset() > this.clone().month(5).utcOffset()
    );
}

/**
 * isDaylightSavingTimeShifted.
 * @returns {*} result
 */
function isDaylightSavingTimeShifted() {
    if (!isUndefined(this.uIsDSTShifted)) {
        return this.uIsDSTShifted;
    }

    var c = {};
    var other;

    copyConfig(c, this);
    aliasMoment(c);
    c = prepareConfig(c);

    if (c.uA) {
        other = c.uIsUTC ? createUTC(c.uA) : createLocal(c.uA);
        this.uIsDSTShifted = this.isValid() && compareArrays(c.uA, other.toArray()) > 0;
    } else {
        this.uIsDSTShifted = false;
    }

    return this.uIsDSTShifted;
}

/**
 * isLocal.
 * @returns {*} result
 */
function isLocal() {
    return this.isValid() ? !this.uIsUTC : false;
}

/**
 * isUtcOffset.
 * @returns {*} result
 */
function isUtcOffset() {
    return this.isValid() ? this.uIsUTC : false;
}

/**
 * isUtc.
 * @returns {*} result
 */
function isUtc() {
    return this.isValid() ? this.uIsUTC && this.uOffset === 0 : false;
}

exports.cloneWithOffset = cloneWithOffset;
exports.getSetOffset = getSetOffset;
exports.getSetZone = getSetZone;
exports.setOffsetToUTC = setOffsetToUTC;
exports.setOffsetToLocal = setOffsetToLocal;
exports.setOffsetToParsedOffset = setOffsetToParsedOffset;
exports.hasAlignedHourOffset = hasAlignedHourOffset;
exports.isDaylightSavingTime = isDaylightSavingTime;
exports.isDaylightSavingTimeShifted = isDaylightSavingTimeShifted;
exports.isLocal = isLocal;
exports.isUtcOffset = isUtcOffset;
exports.isUtc = isUtc;

loadDuration = require('../optional.js').loadDuration;

addSubtract = require('../moment/add-subtract.js').addSubtract;

addFormatToken = require('../format/format.js').addFormatToken;

createLocal = require('../create/local.js').createLocal;

prepareConfig = require('../create/from-anything.js').prepareConfig;

createUTC = require('../create/utc.js').createUTC;

offset('Z', ':');

offset('ZZ', '');

// PARSING

addRegexToken('Z', matchShortOffset);

addRegexToken('ZZ', matchShortOffset);

addParseToken(['Z', 'ZZ'], function (input, array, config) {
    var configLocal = config;
    var parsedOffset = offsetFromString(matchShortOffset, input);
    configLocal.uUseUTC = true;
    configLocal.uTzm = parsedOffset;
    if (parsedOffset === null) {
        getParsingFlags(configLocal).invalidOffset = input;
    }
});

// HELPERS

// timezone chunker
// '+10:00' > ['10',  '00']
// '-1530'  > ['-15', '30']
chunkOffset = /([+-]|\d\d)/gi;

// HOOKS

// This function will be called whenever a moment is mutated.
// It is intended to keep the offset in sync with the timezone.
hooks.updateOffset = function () {};

exports.cloneWithOffset = cloneWithOffset;
exports.getSetOffset = getSetOffset;
exports.getSetZone = getSetZone;
exports.setOffsetToUTC = setOffsetToUTC;
exports.setOffsetToLocal = setOffsetToLocal;
exports.setOffsetToParsedOffset = setOffsetToParsedOffset;
exports.hasAlignedHourOffset = hasAlignedHourOffset;
exports.isDaylightSavingTime = isDaylightSavingTime;
exports.isDaylightSavingTimeShifted = isDaylightSavingTimeShifted;
exports.isLocal = isLocal;
exports.isUtcOffset = isUtcOffset;
exports.isUtc = isUtc;
