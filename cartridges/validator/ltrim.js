'use strict';

var assertString = require('./lib/util/assertString');
/**
 * ltrim.
 *
 * @param {*} str - str value
 * @param {*} chars - chars value
 * @returns {*} Result of ltrim
 */
function ltrim(str, chars) {
    assertString(str);
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions#Escaping
    var pattern = chars ? new RegExp(('^[' + (chars.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) + (']+')), 'g') : /^\s+/g;
    return str.replace(pattern, '');
}
module.exports = ltrim;
