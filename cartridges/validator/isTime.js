'use strict';

var merge = require('./lib/util/merge');
var defaultTimeOptions = {
    hourFormat: 'hour24',
    mode: 'default'
};
var formats = {
    hour24: {
        default: /^([01]?[0-9]|2[0-3]):([0-5][0-9])$/,
        withSeconds: /^([01]?[0-9]|2[0-3]):([0-5][0-9]):([0-5][0-9])$/,
        withOptionalSeconds: /^([01]?[0-9]|2[0-3]):([0-5][0-9])(?::([0-5][0-9]))?$/
    },
    hour12: {
        default: /^(0?[1-9]|1[0-2]):([0-5][0-9]) (A|P)M$/,
        withSeconds: /^(0?[1-9]|1[0-2]):([0-5][0-9]):([0-5][0-9]) (A|P)M$/,
        withOptionalSeconds: /^(0?[1-9]|1[0-2]):([0-5][0-9])(?::([0-5][0-9]))? (A|P)M$/
    }
};
/**
 * isTime.
 *
 * @param {*} input - input value
 * @param {*} options - options value
 * @returns {*} Result of isTime
 */
function isTime(input, options) {
    var optionsValue = options;
    optionsValue = merge(optionsValue, defaultTimeOptions);
    if (typeof input !== 'string') return false;
    return formats[optionsValue.hourFormat][optionsValue.mode].test(input);
}
module.exports = isTime;
