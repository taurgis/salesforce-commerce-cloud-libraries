'use strict';

var trim = require('./trim');
var isEmail = require('./isEmail');
var assertString = require('./lib/util/assertString');
var createSet = require('./lib/util/createSet');
/**
 * parseMailtoQueryString.
 *
 * @param {*} queryString - queryString value
 * @returns {*} Result of parseMailtoQueryString
 */
function parseMailtoQueryString(queryString) {
    var allowedParams = createSet(['subject', 'body', 'cc', 'bcc']);
    var query = {
        cc: '',
        bcc: ''
    };
    var isParseFailed = false;
    var queryParams = queryString.split('&');
    if (queryParams.length > 4) {
        return false;
    }
    for (var forOfIndex = 0; forOfIndex < queryParams.length; forOfIndex += 1) {
        var q = queryParams[forOfIndex];
        var [key, value] = q.split('=');

        // checked for invalid and duplicated query params
        if (key && !allowedParams.has(key)) {
            isParseFailed = true;
            break;
        }
        if (value && (key === 'cc' || key === 'bcc')) {
            query[key] = value;
        }
        if (key) {
            allowedParams.delete(key);
        }
    }
    return isParseFailed ? false : query;
}
/**
 * isMailtoURI.
 *
 * @param {*} url - url value
 * @param {*} options - options value
 * @returns {*} Result of isMailtoURI
 */
function isMailtoURI(url, options) {
    assertString(url);
    if (url.indexOf('mailto:') !== 0) {
        return false;
    }
    var [to, queryString = ''] = url.replace('mailto:', '').split('?');
    if (!to && !queryString) {
        return true;
    }
    var query = parseMailtoQueryString(queryString);
    if (!query) {
        return false;
    }
    return ((('' + (to) + (',')) + (query.cc) + (',')) + (query.bcc)).split(',')
        .every(function (email) {
            var emailValue = email;
            emailValue = trim(emailValue, ' ');
            if (emailValue) {
                return isEmail(emailValue, options);
            }
            return true;
        });
}
module.exports = isMailtoURI;
