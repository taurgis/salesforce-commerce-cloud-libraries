'use strict';

var assertString = require('./lib/util/assertString');
var merge = require('./lib/util/merge');
var base64WithPadding = /^[A-Za-z0-9+/]+={0,2}$/;
var base64WithoutPadding = /^[A-Za-z0-9+/]+$/;
var base64UrlWithPadding = /^[A-Za-z0-9_-]+={0,2}$/;
var base64UrlWithoutPadding = /^[A-Za-z0-9_-]+$/;
/**
 * isBase64.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isBase64
 */
function isBase64(str, options) {
    var optionsValue = options;
    assertString(str);
    optionsValue = merge(optionsValue, {
        urlSafe: false,
        padding: !((optionsValue != null) && optionsValue.urlSafe)
    });
    if (str === '') return true;
    if (optionsValue.padding && ((str.length % 4) !== 0)) return false;
    var regex;
    if (optionsValue.urlSafe) {
        regex = optionsValue.padding ? base64UrlWithPadding : base64UrlWithoutPadding;
    } else {
        regex = optionsValue.padding ? base64WithPadding : base64WithoutPadding;
    }
    return ((!optionsValue.padding || ((str.length % 4) === 0))) && regex.test(str);
}
module.exports = isBase64;
