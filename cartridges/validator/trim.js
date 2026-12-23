'use strict';

var rtrim = require('./rtrim');
var ltrim = require('./ltrim');
/**
 * trim.
 *
 * @param {*} str - str value
 * @param {*} chars - chars value
 * @returns {*} Result of trim
 */
function trim(str, chars) {
    return rtrim(ltrim(str, chars), chars);
}
module.exports = trim;
