'use strict';

var assertString = require('./lib/util/assertString');
var isBase64 = require('./isBase64');
/**
 * isJWT.
 *
 * @param {*} str - str value
 * @returns {*} Result of isJWT
 */
function isJWT(str) {
    assertString(str);
    var dotSplit = str.split('.');
    var len = dotSplit.length;
    if (len !== 3) {
        return false;
    }
    return dotSplit.reduce(function (acc, currElem) {
        return acc && isBase64(currElem, {
            urlSafe: true
        });
    }, true);
}
module.exports = isJWT;
