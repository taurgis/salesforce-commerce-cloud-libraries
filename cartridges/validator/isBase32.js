'use strict';

var assertString = require('./lib/util/assertString');
var merge = require('./lib/util/merge');
var base32 = /^[A-Z2-7]+=*$/;
var crockfordBase32 = /^[A-HJKMNP-TV-Z0-9]+$/;
var defaultBase32Options = {
    crockford: false
};
/**
 * isBase32.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isBase32
 */
function isBase32(str, options) {
    var optionsValue = options;
    assertString(str);
    optionsValue = merge(optionsValue, defaultBase32Options);
    if (optionsValue.crockford) {
        return crockfordBase32.test(str);
    }
    return ((str.length % 8) === 0) && base32.test(str);
}
module.exports = isBase32;
