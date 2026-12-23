'use strict';

/**
 * Mirror an internal field under the Moment 2.31 underscore name.
 * @param {Object} obj - object that owns the field
 * @param {string} internal - internal field name
 * @param {string} external - Moment underscore field name
 * @returns {void}
 */
function alias(obj, internal, external) {
    var target = obj;
    if (Object.prototype.hasOwnProperty.call(target, external)) {
        return;
    }
    Object.defineProperty(target, external, {
        configurable: true,
        enumerable: true,
        get: function () {
            return target[internal];
        },
        set: function (value) {
            target[internal] = value;
        }
    });
}

/**
 * Mirror the Moment instance fields that the 2.31 build exposed.
 * @param {Object} mom - moment or config object
 * @returns {void}
 */
function aliasMoment(mom) {
    alias(mom, 'uD', '_d');
    alias(mom, 'uI', '_i');
    alias(mom, 'uF', '_f');
    alias(mom, 'uL', '_l');
    alias(mom, 'uStrict', '_strict');
    alias(mom, 'uTzm', '_tzm');
    alias(mom, 'uIsUTC', '_isUTC');
    alias(mom, 'uUseUTC', '_useUTC');
    alias(mom, 'uOffset', '_offset');
    alias(mom, 'uPf', '_pf');
    alias(mom, 'uLocale', '_locale');
    alias(mom, 'uIsAMomentObject', '_isAMomentObject');
    alias(mom, 'uIsValid', '_isValid');
    alias(mom, 'uA', '_a');
    alias(mom, 'uIsDefaultDatePartsForWeek', '_isDefaultDatePartsForWeek');
}

/**
 * Mirror duration fields that the 2.31 build exposed.
 * @param {Object} duration - duration object
 * @returns {void}
 */
function aliasDuration(duration) {
    alias(duration, 'uMilliseconds', '_milliseconds');
    alias(duration, 'uDays', '_days');
    alias(duration, 'uMonths', '_months');
    alias(duration, 'uData', '_data');
    alias(duration, 'uLocale', '_locale');
    alias(duration, 'uIsValid', '_isValid');
}

/**
 * Mirror a locale data field under its Moment underscore name.
 * @param {Object} locale - locale object
 * @param {string} key - locale config key
 * @returns {void}
 */
function aliasLocaleKey(locale, key) {
    var internal = 'u' + key.charAt(0).toUpperCase() + key.slice(1);
    alias(locale, internal, '_' + key);
}

exports.alias = alias;
exports.aliasMoment = aliasMoment;
exports.aliasDuration = aliasDuration;
exports.aliasLocaleKey = aliasLocaleKey;
