'use strict';

var mod0Module = require('./isISO31661Alpha2');
var CountryCodes = mod0Module.CountryCodes;
var assertString = require('./lib/util/assertString');

// https://en.wikipedia.org/wiki/ISO_9362
var isBICReg = /^[A-Za-z]{6}[A-Za-z0-9]{2}([A-Za-z0-9]{3})?$/;
/**
 * isBIC.
 *
 * @param {*} str - str value
 * @returns {*} Result of isBIC
 */
function isBIC(str) {
    assertString(str);

    // toUpperCase() should be removed when a new major version goes out that changes
    // the regex to [A-Z] (per the spec).
    var countryCode = str.slice(4, 6).toUpperCase();
    if (!CountryCodes.has(countryCode) && (countryCode !== 'XK')) {
        return false;
    }
    return isBICReg.test(str);
}
module.exports = isBIC;
