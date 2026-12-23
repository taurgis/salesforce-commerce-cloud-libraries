'use strict';

var assertString = require('./lib/util/assertString');
var checkHost = require('./lib/util/checkHost');
var isByteLength = require('./isByteLength');
var isFQDN = require('./isFQDN');
var isIP = require('./isIP');
var merge = require('./lib/util/merge');
var startsWith = require('./lib/util/startsWith');
var endsWith = require('./lib/util/endsWith');
var charRange = require('./lib/util/charRange');
var defaultEmailOptions = {
    allow_display_name: false,
    allow_underscores: false,
    require_display_name: false,
    allow_utf8_local_part: true,
    require_tld: true,
    blacklisted_chars: '',
    ignore_max_length: false,
    host_blacklist: [],
    host_whitelist: []
};
var splitNameAddress = new RegExp('^([^' + charRange.escapeClass(charRange(0, 31) + charRange(127, 159) + String.fromCharCode(24)) + ']+)<', 'i');
var emailUserPart = /^[a-z\d!#$%&'*+\-/=?^_`{|}~]+$/i;
var gmailUserPart = /^[a-z\d]+$/;
var quotedEmailUser = new RegExp('^([\\s' + charRange.escapeClass(charRange(1, 8) + String.fromCharCode(11) + String.fromCharCode(12) + charRange(14, 31)) + '\\x7f\\x21\\x23-\\x5b\\x5d-\\x7e]|(\\\\[\\x01-\\x09\\x0b\\x0c\\x0d-\\x7f]))*$', 'i');
var emailUserUtf8Part = /^[a-z\d!#$%&'*+\-/=?^_`{|}~\u00A1-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+$/i;
var quotedEmailUserUtf8 = new RegExp('^([\\s' + charRange.escapeClass(charRange(1, 8) + String.fromCharCode(11) + String.fromCharCode(12) + charRange(14, 31)) + '\\x7f\\x21\\x23-\\x5b\\x5d-\\x7e\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF]|(\\\\[\\x01-\\x09\\x0b\\x0c\\x0d-\\x7f\\u00A0-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF]))*$', 'i');
var defaultMaxEmailLength = 254;
/**
 * validateDisplayName.
 *
 * @param {*} displayName - displayName value
 * @returns {*} Result of validateDisplayName
 */
function validateDisplayName(displayName) {
    var displayNameWithoutQuotes = displayName.replace(/^"(.+)"$/, '$1');
    // display name with only spaces is not valid
    if (!displayNameWithoutQuotes.trim()) {
        return false;
    }

    // check whether display name contains illegal character
    var containsIllegal = /[.";<>]/.test(displayNameWithoutQuotes);
    if (containsIllegal) {
    // if contains illegal characters,
    // must to be enclosed in double-quotes, otherwise it's not a valid display name
        if (displayNameWithoutQuotes === displayName) {
            return false;
        }

        // the quotes in display name must start with character symbol \
        var allStartWithBackSlash = displayNameWithoutQuotes.split('"').length === displayNameWithoutQuotes.split('\\"').length;
        if (!allStartWithBackSlash) {
            return false;
        }
    }
    return true;
}
/**
 * isEmail.
 *
 * @param {*} str - str value
 * @param {*} options - options value
 * @returns {*} Result of isEmail
 */
function isEmail(str, options) {
    var strValue = str;
    var optionsValue = options;
    assertString(strValue);
    optionsValue = merge(optionsValue, defaultEmailOptions);
    if (optionsValue.require_display_name || optionsValue.allow_display_name) {
        var displayEmail = strValue.match(splitNameAddress);
        if (displayEmail) {
            var displayName = displayEmail[1];

            // Remove display name and angle brackets to get email address
            // Can be done in the regex but will introduce a ReDOS (See  #1597 for more info)
            strValue = strValue.replace(displayName, '').replace(/(^<|>$)/g, '');

            // sometimes need to trim the last space to get the display name
            // because there may be a space between display name and email address
            // eg. myname <address@gmail.com>
            // the display name is `myname` instead of `myname `, so need to trim the last space
            if (endsWith(displayName, ' ')) {
                displayName = displayName.slice(0, -1);
            }
            if (!validateDisplayName(displayName)) {
                return false;
            }
        } else if (optionsValue.require_display_name) {
            return false;
        }
    }
    if (!optionsValue.ignore_max_length && (strValue.length > defaultMaxEmailLength)) {
        return false;
    }
    var parts = strValue.split('@');
    var domain = parts.pop();
    var lowerDomain = domain.toLowerCase();
    if ((optionsValue.host_blacklist.length > 0) && checkHost(lowerDomain, optionsValue.host_blacklist)) {
        return false;
    }
    if ((optionsValue.host_whitelist.length > 0) && !checkHost(lowerDomain, optionsValue.host_whitelist)) {
        return false;
    }
    var user = parts.join('@');
    if (optionsValue.domain_specific_validation && (((lowerDomain === 'gmail.com') || (lowerDomain === 'googlemail.com')))) {
    /*
    Previously we removed dots for gmail addresses before validating.
    This was removed because it allows `multiple..dots@gmail.com`
    to be reported as valid, but it is not.
    Gmail only normalizes single dots, removing them from here is pointless,
    should be done in normalizeEmail
    */
        user = user.toLowerCase();

        // Removing sub-address from username before gmail validation
        var username = user.split('+')[0];

        // Dots are not included in gmail length restriction
        if (!isByteLength(username.replace(/\./g, ''), {
            min: 6,
            max: 30
        })) {
            return false;
        }
        var userParts = username.split('.');
        for (var i = 0; i < userParts.length; i++) {
            if (!gmailUserPart.test(userParts[i])) {
                return false;
            }
        }
    }
    if ((optionsValue.ignore_max_length === false) && ((!isByteLength(user, {
        max: 64
    }) || !isByteLength(domain, {
        max: 254
    })))) {
        return false;
    }
    if (!isFQDN(domain, {
        require_tld: optionsValue.require_tld,
        ignore_max_length: optionsValue.ignore_max_length,
        allow_underscores: optionsValue.allow_underscores
    })) {
        if (!optionsValue.allow_ip_domain) {
            return false;
        }
        if (!isIP(domain)) {
            if (!startsWith(domain, '[') || !endsWith(domain, ']')) {
                return false;
            }
            var noBracketdomain = domain.slice(1, -1);
            if ((noBracketdomain.length === 0) || !isIP(noBracketdomain)) {
                return false;
            }
        }
    }
    if (optionsValue.blacklisted_chars) {
        if (user.search(new RegExp(`[${optionsValue.blacklisted_chars}]+`, 'g')) !== -1) return false;
    }
    if ((user[0] === '"') && (user[user.length - 1] === '"')) {
        user = user.slice(1, user.length - 1);
        return optionsValue.allow_utf8_local_part ? quotedEmailUserUtf8.test(user) : quotedEmailUser.test(user);
    }
    var pattern = optionsValue.allow_utf8_local_part ? emailUserUtf8Part : emailUserPart;
    var userPartsAgain1 = user.split('.');
    for (var iAgain2 = 0; iAgain2 < userPartsAgain1.length; iAgain2++) {
        if (!pattern.test(userPartsAgain1[iAgain2])) {
            return false;
        }
    }
    return true;
}
module.exports = isEmail;
