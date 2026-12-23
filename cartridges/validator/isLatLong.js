'use strict';

var assertString = require('./lib/util/assertString');
var merge = require('./lib/util/merge');
var includes = require('./lib/util/includesString');
var startsWith = require('./lib/util/startsWith');
var endsWith = require('./lib/util/endsWith');
var lat = /^\(?[+-]?(90(\.0+)?|[1-8]?\d(\.\d+)?)$/;
var long = /^\s?[+-]?(180(\.0+)?|1[0-7]\d(\.\d+)?|\d{1,2}(\.\d+)?)\)?$/;
var latDMS = /^(([1-8]?\d)\D+([1-5]?\d|60)\D+([1-5]?\d|60)(\.\d+)?|90\D+0\D+0)\D+[NSns]?$/i;
var longDMS = /^\s*([1-7]?\d{1,2}\D+([1-5]?\d|60)\D+([1-5]?\d|60)(\.\d+)?|180\D+0\D+0)\D+[EWew]?$/i;
var defaultLatLongOptions = {
    checkDMS: false
};
/**
 * isLatLong.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isLatLong
 */
function isLatLong(str, options) {
    var optionsValue = options;
    assertString(str);
    optionsValue = merge(optionsValue, defaultLatLongOptions);
    if (!includes(str, ',')) return false;
    var pair = str.split(',');
    if ((startsWith(pair[0], '(') && !endsWith(pair[1], ')')) || (endsWith(pair[1], ')') && !startsWith(pair[0], '('))) return false;
    if (optionsValue.checkDMS) {
        return latDMS.test(pair[0]) && longDMS.test(pair[1]);
    }
    return lat.test(pair[0]) && long.test(pair[1]);
}
module.exports = isLatLong;
