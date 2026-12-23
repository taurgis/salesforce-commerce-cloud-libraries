'use strict';

var mod0Module = require('./lib/alpha');
var alphanumeric = mod0Module.alphanumeric;
var assertString = require('./lib/util/assertString');
/**
 * isAlphanumeric.
 *
 * @param {*} inputStr - inputStr value
 * @returns {*} Result of isAlphanumeric
 */
function isAlphanumeric(inputStr) {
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
    if (locale in alphanumeric) {
        return alphanumeric[locale].test(str);
    }
    throw new Error(`Invalid locale '${locale}'`);
}
var locales = Object.keys(alphanumeric);
module.exports = isAlphanumeric;
module.exports.locales = locales;
