'use strict';

var isFunction = require('../utils/is-function.js');

var extend = require('../utils/extend.js');

var isObject = require('../utils/is-object.js');

var hasOwnProp = require('../utils/has-own-prop.js');

var aliasLocaleKey = require('../utils/underscore-alias.js').aliasLocaleKey;

var alias = require('../utils/underscore-alias.js').alias;

var clearMonthsParseCache;

var isDayOfWeekLoaded;

/**
 * set.
 * @param {*} config - config value
 */
function set(config) {
    var prop; var
        i;
    clearMonthsParseCache(this, config);
    if (isDayOfWeekLoaded()) {
        require('../units/day-of-week.js').clearWeekdaysParseCache(this, config);
    }
    var configKeys = Object.keys(config);
    var configIndex;
    for (configIndex = 0; configIndex < configKeys.length; configIndex++) {
        i = configKeys[configIndex];
        if (hasOwnProp(config, i)) {
            prop = config[i];
            if (isFunction(prop)) {
                this[i] = prop;
            } else {
                this['u' + i.charAt(0).toUpperCase() + i.slice(1)] = prop;
                aliasLocaleKey(this, i);
            }
        }
    }
    this.uConfig = config;
    alias(this, 'uConfig', '_config');
    // Lenient ordinal parsing accepts just a number in addition to
    // number + (possibly) stuff coming from _dayOfMonthOrdinalParse.
    // TODO: Remove "ordinalParse" fallback in next major release.
    this.uDayOfMonthOrdinalParseLenient = new RegExp(
        (this.uDayOfMonthOrdinalParse.source || this.uOrdinalParse.source)
            + '|'
            + /\d{1,2}/.source
    );
}

/**
 * mergeConfigs.
 * @param {*} parentConfig - parentConfig value
 * @param {*} childConfig - childConfig value
 * @returns {*} result
 */
function mergeConfigs(parentConfig, childConfig) {
    var res = extend({}, parentConfig);
    var prop;
    var childKeys = Object.keys(childConfig);
    var parentKeys = Object.keys(parentConfig);
    var keyIndex;
    for (keyIndex = 0; keyIndex < childKeys.length; keyIndex++) {
        prop = childKeys[keyIndex];
        if (hasOwnProp(childConfig, prop)) {
            if (isObject(parentConfig[prop]) && isObject(childConfig[prop])) {
                res[prop] = {};
                extend(res[prop], parentConfig[prop]);
                extend(res[prop], childConfig[prop]);
            } else if (childConfig[prop] != null) {
                res[prop] = childConfig[prop];
            } else {
                delete res[prop];
            }
        }
    }
    for (keyIndex = 0; keyIndex < parentKeys.length; keyIndex++) {
        prop = parentKeys[keyIndex];
        if (
            hasOwnProp(parentConfig, prop)
            && !hasOwnProp(childConfig, prop)
            && isObject(parentConfig[prop])
        ) {
            // make sure changes to properties don't modify parent config
            res[prop] = extend({}, res[prop]);
        }
    }
    return res;
}

clearMonthsParseCache = require('../units/month.js').clearMonthsParseCache;

isDayOfWeekLoaded = require('../optional.js').isDayOfWeekLoaded;

exports.set = set;
exports.mergeConfigs = mergeConfigs;
