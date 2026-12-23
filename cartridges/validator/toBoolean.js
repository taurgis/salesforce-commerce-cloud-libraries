'use strict';

var assertString = require('./lib/util/assertString');
/**
 * toBoolean.
 *
 * @param {*} str - str value
 * @param {*} strict - strict value
 * @returns {*} Result of toBoolean
 */
function toBoolean(str, strict) {
    assertString(str);
    if (strict) {
        return (str === '1') || /^true$/i.test(str);
    }
    return (str !== '0') && !/^false$/i.test(str) && (str !== '');
}
module.exports = toBoolean;
