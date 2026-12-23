'use strict';

/**
 * isRegExp.
 *
 * @param {*} obj - obj value
 * @returns {*} Result of isRegExp
 */
function isRegExp(obj) {
    return Object.prototype.toString.call(obj) === '[object RegExp]';
}
/**
 * checkHost.
 *
 * @param {*} host - host value
 * @param {*} matches - matches value
 * @returns {*} Result of checkHost
 */
function checkHost(host, matches) {
    for (var i = 0; i < matches.length; i++) {
        var match = matches[i];
        if ((host === match) || (isRegExp(match) && match.test(host))) {
            return true;
        }
    }
    return false;
}
module.exports = checkHost;
