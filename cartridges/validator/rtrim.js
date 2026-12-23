'use strict';

var assertString = require('./lib/util/assertString');
/**
 * rtrim.
 *
 * @param {*} str - str value
 * @param {*} chars - chars value
 * @returns {*} Result of rtrim
 */
function rtrim(str, chars) {
    assertString(str);
    if (chars) {
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions#Escaping
        var pattern = new RegExp(('[' + (chars.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) + (']+$')), 'g');
        return str.replace(pattern, '');
    }
    // Use a faster and more safe than regex trim method https://blog.stevenlevithan.com/archives/faster-trim-javascript
    var strIndex = str.length - 1;
    while (/\s/.test(str.charAt(strIndex))) {
        strIndex -= 1;
    }
    return str.slice(0, strIndex + 1);
}
module.exports = rtrim;
