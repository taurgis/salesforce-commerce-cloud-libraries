'use strict';

var assertString = require('./lib/util/assertString');
var macAddress48 = /^(?:[0-9a-fA-F]{2}([-:\s]))([0-9a-fA-F]{2}\1){4}([0-9a-fA-F]{2})$/;
var macAddress48NoSeparators = /^([0-9a-fA-F]){12}$/;
var macAddress48WithDots = /^([0-9a-fA-F]{4}\.){2}([0-9a-fA-F]{4})$/;
var macAddress64 = /^(?:[0-9a-fA-F]{2}([-:\s]))([0-9a-fA-F]{2}\1){6}([0-9a-fA-F]{2})$/;
var macAddress64NoSeparators = /^([0-9a-fA-F]){16}$/;
var macAddress64WithDots = /^([0-9a-fA-F]{4}\.){3}([0-9a-fA-F]{4})$/;
/**
 * isMACAddress.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isMACAddress
 */
function isMACAddress(str, options) {
    var opts = options;
    assertString(str);
    if ((opts != null) && opts.eui) {
        opts = {
            eui: String(opts.eui),
            no_colons: opts.no_colons,
            no_separators: opts.no_separators
        };
    }
    /**
  * @deprecated `no_colons` TODO: remove it in the next major
  */
    if (((opts != null) && opts.no_colons) || ((opts != null) && opts.no_separators)) {
        if (opts.eui === '48') {
            return macAddress48NoSeparators.test(str);
        }
        if (opts.eui === '64') {
            return macAddress64NoSeparators.test(str);
        }
        return macAddress48NoSeparators.test(str) || macAddress64NoSeparators.test(str);
    }
    if ((opts == null ? undefined : opts.eui) === '48') {
        return macAddress48.test(str) || macAddress48WithDots.test(str);
    }
    if ((opts == null ? undefined : opts.eui) === '64') {
        return macAddress64.test(str) || macAddress64WithDots.test(str);
    }
    return isMACAddress(str, {
        eui: '48'
    }) || isMACAddress(str, {
        eui: '64'
    });
}
module.exports = isMACAddress;
