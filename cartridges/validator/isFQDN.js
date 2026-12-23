'use strict';

var assertString = require('./lib/util/assertString');
var merge = require('./lib/util/merge');
var defaultFqdnOptions = {
    require_tld: true,
    allow_underscores: false,
    allow_trailing_dot: false,
    allow_numeric_tld: false,
    allow_wildcard: false,
    ignore_max_length: false
};
/**
 * isFQDN.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isFQDN
 */
function isFQDN(str, options) {
    var strValue = str;
    var optionsValue = options;
    assertString(strValue);
    optionsValue = merge(optionsValue, defaultFqdnOptions);

    /* Remove the optional trailing dot before checking validity */
    if (optionsValue.allow_trailing_dot && strValue[strValue.length - 1] === '.') {
        strValue = strValue.substring(0, strValue.length - 1);
    }

    /* Remove the optional wildcard before checking validity */
    if (optionsValue.allow_wildcard === true && strValue.indexOf('*.') === 0) {
        strValue = strValue.substring(2);
    }
    var parts = strValue.split('.');
    var tld = parts[parts.length - 1];
    if (optionsValue.require_tld) {
    // disallow fqdns without tld
        if (parts.length < 2) {
            return false;
        }
        if (!optionsValue.allow_numeric_tld && !/^([a-z\u00A1-\u00A8\u00AA-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]{2,}|xn[a-z0-9-]{2,})$/i.test(tld)) {
            return false;
        }

        // disallow spaces
        if (/\s/.test(tld)) {
            return false;
        }
    }

    // reject numeric TLDs
    if (!optionsValue.allow_numeric_tld && /^\d+$/.test(tld)) {
        return false;
    }
    return parts.every(function (part) {
        if (part.length > 63 && !optionsValue.ignore_max_length) {
            return false;
        }
        if (!/^[a-z_\u00a1-\uffff0-9-]+$/i.test(part)) {
            return false;
        }

        // disallow full-width chars
        if (/[\uff01-\uff5e]/.test(part)) {
            return false;
        }

        // disallow parts starting or ending with hyphen
        if (/^-|-$/.test(part)) {
            return false;
        }
        if (!optionsValue.allow_underscores && /_/.test(part)) {
            return false;
        }
        return true;
    });
}
module.exports = isFQDN;
