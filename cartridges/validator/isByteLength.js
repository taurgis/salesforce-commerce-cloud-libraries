'use strict';

var assertString = require('./lib/util/assertString');

/**
 * isByteLength.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isByteLength
 */
function isByteLength(str, options) {
    assertString(str);
    var min;
    var max;
    if (typeof options === 'object') {
        min = options.min || 0;
        max = options.max;
    } else {
    // backwards compatibility: isByteLength(str, min [, max])
        min = arguments[1];
        max = arguments[2];
    }
    var len = encodeURI(str).split(/%..|./).length - 1;
    return (len >= min) && (((typeof max === 'undefined') || (len <= max)));
}
module.exports = isByteLength;
