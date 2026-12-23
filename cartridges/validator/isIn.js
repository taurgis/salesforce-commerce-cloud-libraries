'use strict';

var assertString = require('./lib/util/assertString');
var toString = require('./lib/util/toString');
/**
 * isIn.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isIn
 */
function isIn(str, options) {
    assertString(str);
    var i;
    if (Object.prototype.toString.call(options) === '[object Array]') {
        var array = [];
        var forInKeys = Object.keys(options);
        for (var forInIndex = 0; forInIndex < forInKeys.length; forInIndex += 1) {
            i = forInKeys[forInIndex];
            // https://github.com/gotwarlost/istanbul/blob/master/ignoring-code-for-coverage.md#ignoring-code-for-coverage-purposes
            // istanbul ignore else
            if ({}.hasOwnProperty.call(options, i)) {
                array[i] = toString(options[i]);
            }
        }
        return array.indexOf(str) >= 0;
    }
    if (typeof options === 'object') {
        return Object.prototype.hasOwnProperty.call(options, str);
    }
    if (options && (typeof options.indexOf === 'function')) {
        return options.indexOf(str) >= 0;
    }
    return false;
}
module.exports = isIn;
