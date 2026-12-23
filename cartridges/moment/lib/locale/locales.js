'use strict';

var locales;
var localeFamilies;
var globalLocale;

var isArray = require('../utils/is-array.js');

var isUndefined = require('../utils/is-undefined.js');

var hasOwnProp = require('../utils/has-own-prop.js');

var deprecateSimple = require('../utils/deprecate.js').deprecateSimple;

var Locale = require('./constructor.js').Locale;

var keys = require('../utils/keys.js');

var mergeConfigs;

var baseConfig;

/**
 * commonPrefix.
 * @param {*} arr1 - arr1 value
 * @param {*} arr2 - arr2 value
 * @returns {*} result
 */
function commonPrefix(arr1, arr2) {
    var i;
    var minl = Math.min(arr1.length, arr2.length);
    for (i = 0; i < minl; i += 1) {
        if (arr1[i] !== arr2[i]) {
            return i;
        }
    }
    return minl;
}

/**
 * normalizeLocale.
 * @param {*} key - key value
 * @returns {*} result
 */
function normalizeLocale(key) {
    return key ? key.toLowerCase().replace('_', '-') : key;
}

// pick the locale from the array
// try ['en-au', 'en-gb'] as 'en-au', 'en-gb', 'en', as in move through the list trying each
// substring from most specific to least, but move to the next array item if it's a more specific variant than the current root
/**
 * isLocaleNameSane.
 * @param {*} name - name value
 * @returns {*} result
 */
function isLocaleNameSane(name) {
    // Only canonical locale module names are safe to append to the require path.
    return typeof name === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name);
}

var getSetGlobalLocale;

/**
 * loadLocale.
 * @param {*} name - name value
 * @returns {*} result
 */
function loadLocale(name) {
    var oldLocale = null;
    var aliasedRequire;
    var normalizedName;

    // Preserve exact custom locale names before trying the canonical built-in name.
    // Use hasOwnProp rather than a plain lookup so that names like "__proto__",
    // "constructor", or "prototype" can't resolve to an inherited Object.prototype
    // property instead of a real (or missing) locale entry.
    if (hasOwnProp(locales, name)) {
        return locales[name];
    }

    normalizedName = normalizeLocale(name);
    if (hasOwnProp(locales, normalizedName)) {
        return locales[normalizedName];
    }

    // TODO: Find a better way to register and load all the locales in Node
    if (
        typeof module !== 'undefined'
        && module
        && module.exports
        && isLocaleNameSane(normalizedName)
    ) {
        try {
            oldLocale = globalLocale.uAbbr;
            aliasedRequire = require;
            aliasedRequire('../../locale/' + normalizedName + '.js');
            getSetGlobalLocale(oldLocale);
        } catch (e) {
            // mark as not found to avoid repeating expensive file require call causing high CPU
            // when trying to find en-US, en_US, en-us for every format call
            locales[normalizedName] = null; // null means not found
        }
    }
    if (hasOwnProp(locales, normalizedName)) {
        return locales[normalizedName];
    }
    return undefined;
}

/**
 * chooseLocale.
 * @param {*} names - names value
 * @returns {*} result
 */
function chooseLocale(names) {
    var i = 0;
    var j;
    var next;
    var locale;
    var split;

    while (i < names.length) {
        split = normalizeLocale(names[i]).split('-');
        j = split.length;
        next = normalizeLocale(names[i + 1]);
        next = next ? next.split('-') : null;
        while (j > 0) {
            locale = loadLocale(split.slice(0, j).join('-'));
            if (locale) {
                return locale;
            }
            if (
                next
                && next.length >= j
                && commonPrefix(split, next) >= j - 1
            ) {
                // the next array item is better than a shallower substring of this one
                break;
            }
            j--;
        }
        i++;
    }
    return globalLocale;
}

/**
 * getLocale.
 * @param {*} key - key value
 * @returns {*} result
 */
function getLocale(key) {
    var keyLocal = key;
    var locale;

    if (keyLocal && keyLocal.uLocale && keyLocal.uLocale.uAbbr) {
        keyLocal = keyLocal.uLocale.uAbbr;
    }

    if (!keyLocal) {
        return globalLocale;
    }

    if (!isArray(keyLocal)) {
        // short-circuit everything else
        locale = loadLocale(keyLocal);
        if (locale) {
            return locale;
        }
        keyLocal = [keyLocal];
    }

    return chooseLocale(keyLocal);
}

/**
 * defineLocale.
 * @param {*} name - name value
 * @param {*} config - config value
 * @returns {*} result
 */
function defineLocale(name, config) {
    var configLocal = config;
    if (configLocal !== null) {
        var locale;
        var parentConfig = baseConfig;
        configLocal.abbr = name;
        if (locales[name] != null) {
            deprecateSimple(
                'defineLocaleOverride',
                'use moment.updateLocale(localeName, config) to change '
                    + 'an existing locale. moment.defineLocale(localeName, '
                    + 'config) should only be used for creating a new locale '
                    + 'See http://momentjs.com/guides/#/warnings/define-locale/ for more info.'
            );
            parentConfig = locales[name].uConfig;
        } else if (configLocal.parentLocale != null) {
            if (locales[configLocal.parentLocale] != null) {
                parentConfig = locales[configLocal.parentLocale].uConfig;
            } else {
                locale = loadLocale(configLocal.parentLocale);
                if (locale != null) {
                    parentConfig = locale.uConfig;
                } else {
                    if (!localeFamilies[configLocal.parentLocale]) {
                        localeFamilies[configLocal.parentLocale] = [];
                    }
                    localeFamilies[configLocal.parentLocale].push({
                        name: name,
                        config: configLocal
                    });
                    return null;
                }
            }
        }
        locales[name] = new Locale(mergeConfigs(parentConfig, configLocal));

        if (localeFamilies[name]) {
            localeFamilies[name].forEach(function (x) {
                defineLocale(x.name, x.config);
            });
        }

        // backwards compat for now: also set the locale
        // make sure we set the locale AFTER all child locales have been
        // created, so we won't end up with the child locale set.
        getSetGlobalLocale(name);

        return locales[name];
    }
    // useful for testing
    delete locales[name];
    return null;
}

/**
 * getSetGlobalLocale.
 * @param {*} key - key value
 * @param {*} values - values value
 * @returns {*} result
 */
getSetGlobalLocale = function (key, values) {
    var data;
    if (key) {
        if (isUndefined(values)) {
            data = getLocale(key);
        } else {
            data = defineLocale(key, values);
        }

        if (data) {
            // moment.duration._locale = moment._locale = data;
            globalLocale = data;
        } else if (typeof console !== 'undefined' && console.warn) {
            // warn user if arguments are passed but the locale could not be set
            console.warn(
                'Locale ' + key + ' not found. Did you forget to load it?'
            );
        }
    }

    return globalLocale.uAbbr;
};

// This function will load locale and then set the global locale.  If
// no arguments are passed in, it will simply return the current global
// locale key.

/**
 * updateLocale.
 * @param {*} name - name value
 * @param {*} config - config value
 * @returns {*} result
 */
function updateLocale(name, config) {
    var nameLocal = name;
    var configLocal = config;
    var locale;
    var tmpLocale = loadLocale(nameLocal);
    var parentConfig = baseConfig;

    if (tmpLocale != null) {
        nameLocal = tmpLocale.uAbbr;
    }

    if (configLocal != null) {
        if (locales[nameLocal] != null && locales[nameLocal].parentLocale != null) {
            // Update existing child locale in-place to avoid memory-leaks
            locales[nameLocal].set(mergeConfigs(locales[nameLocal].uConfig, configLocal));
        } else {
            // MERGE
            if (tmpLocale != null) {
                parentConfig = tmpLocale.uConfig;
            }
            configLocal = mergeConfigs(parentConfig, configLocal);
            if (tmpLocale == null) {
                // updateLocale is called for creating a new locale
                // Set abbr so it will have a name (getters return
                // undefined otherwise).
                configLocal.abbr = nameLocal;
            }
            locale = new Locale(configLocal);
            locale.parentLocale = locales[nameLocal];
            locales[nameLocal] = locale;
        }

        // backwards compat for now: also set the locale
        getSetGlobalLocale(nameLocal);
    } else if (locales[nameLocal] != null) {
        // pass null for config to unupdate, useful for tests
        if (locales[nameLocal].parentLocale != null) {
            locales[nameLocal] = locales[nameLocal].parentLocale;
            if (nameLocal === getSetGlobalLocale()) {
                getSetGlobalLocale(nameLocal);
            }
        } else {
            delete locales[nameLocal];
        }
    }
    return locales[nameLocal];
}

// returns locale data

/**
 * listLocales.
 * @returns {*} result
 */
function listLocales() {
    return keys(locales);
}

exports.getSetGlobalLocale = getSetGlobalLocale;
exports.defineLocale = defineLocale;
exports.updateLocale = updateLocale;
exports.getLocale = getLocale;
exports.listLocales = listLocales;

mergeConfigs = require('./set.js').mergeConfigs;

baseConfig = require('./base-config.js').baseConfig;

// internal storage for locale config files
locales = {};

localeFamilies = {};

exports.getSetGlobalLocale = getSetGlobalLocale;
exports.defineLocale = defineLocale;
exports.updateLocale = updateLocale;
exports.getLocale = getLocale;
exports.listLocales = listLocales;
