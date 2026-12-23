'use strict';

var assertString = require('./lib/util/assertString');
var includes = require('./lib/util/includesArray');
var defaultOptions = {
    loose: false
};
var strictBooleans = ['true', 'false', '1', '0'];
var looseBooleans = [].concat(strictBooleans, ['yes', 'no']);
/**
 * isBoolean.
 *
 * @param {*} str - str value
 * @returns {*} Result of isBoolean
 */
function isBoolean(str) {
    var options = (arguments.length > 1) && (arguments[1] !== undefined) ? arguments[1] : defaultOptions;
    assertString(str);
    if (options.loose) {
        return includes(looseBooleans, str.toLowerCase());
    }
    return includes(strictBooleans, str);
}
module.exports = isBoolean;
