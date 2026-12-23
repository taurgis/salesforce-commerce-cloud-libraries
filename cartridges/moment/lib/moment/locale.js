'use strict';

var lang;

var deprecate = require('../utils/deprecate.js').deprecate;

var getLocale;

// If passed a locale key, it will set the locale for this
// instance.  Otherwise, it will return the locale configuration
// variables for this instance.
/**
 * locale.
 * @param {*} key - key value
 * @returns {*} result
 */
function locale(key) {
    var newLocaleData;

    if (key === undefined) {
        return this.uLocale.uAbbr;
    }
    newLocaleData = getLocale(key);
    if (newLocaleData != null) {
        this.uLocale = newLocaleData;
    }
    return this;
}

/**
 * localeData.
 * @returns {*} result
 */
function localeData() {
    return this.uLocale;
}

exports.locale = locale;
exports.localeData = localeData;
exports.lang = lang;

getLocale = require('../locale/locales.js').getLocale;

lang = deprecate(
    'moment().lang() is deprecated. Instead, use moment().localeData() to get the language configuration. Use moment().locale() to change languages.',
    /**
     * helper.
     * @param {*} key - key value
     * @returns {*} result
     */
    function (key) {
        if (key === undefined) {
            return this.localeData();
        }
        return this.locale(key);
    }
);

exports.locale = locale;
exports.localeData = localeData;
exports.lang = lang;
