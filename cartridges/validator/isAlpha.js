'use strict';

var mod0Module = require('./lib/alpha');
var alpha = mod0Module.alpha;
var assertString = require('./lib/util/assertString');
/**
 * isAlpha.
 *
 * @param {*} inputStr - inputStr value
 * @returns {*} Result of isAlpha
 */
function isAlpha(inputStr) {
    var locale = (arguments.length > 1) && (arguments[1] !== undefined) ? arguments[1] : 'en-US';
    var options = (arguments.length > 2) && (arguments[2] !== undefined) ? arguments[2] : {};
    assertString(inputStr);
    var str = inputStr;
    var {
        ignore
    } = options;
    if (ignore) {
        if (ignore instanceof RegExp) {
            str = str.replace(ignore, '');
        } else if (typeof ignore === 'string') {
            str = str.replace(new RegExp(`[${ignore.replace(/[-[\]{}()*+?.,\\^$|#\\s]/g, '\\$&')}]`, 'g'), ''); // escape regex for ignore
        } else {
            throw new Error('ignore should be instance of a String or RegExp');
        }
    }
    if (locale in alpha) {
        return alpha[locale].test(str);
    }
    throw new Error(`Invalid locale '${locale}'`);
}
var locales = Object.keys(alpha);
module.exports = isAlpha;
module.exports.locales = locales;
