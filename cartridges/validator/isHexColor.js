'use strict';

var assertString = require('./lib/util/assertString');
var merge = require('./lib/util/merge');
var hexcolor = /^#?([0-9A-F]{3}|[0-9A-F]{4}|[0-9A-F]{6}|[0-9A-F]{8})$/i;
var hexcolorWithPrefix = /^#([0-9A-F]{3}|[0-9A-F]{4}|[0-9A-F]{6}|[0-9A-F]{8})$/i;
var defaultIsHexcolorOptions = {
    require_hashtag: false
};
/**
 * isHexColor.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isHexColor
 */
function isHexColor(str, options) {
    var optionsValue = options;
    assertString(str);
    optionsValue = merge(optionsValue, defaultIsHexcolorOptions);
    var hexcolorRegex = optionsValue.require_hashtag ? hexcolorWithPrefix : hexcolor;
    return hexcolorRegex.test(str);
}
module.exports = isHexColor;
