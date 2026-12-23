'use strict';

var assertString = require('./lib/util/assertString');
/**
 * isULID.
 *
 * @param {*} str - str value
 * @returns {*} Result of isULID
 */
function isULID(str) {
    assertString(str);
    return /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/i.test(str);
}
module.exports = isULID;
