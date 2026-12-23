'use strict';

var assertString = require('./lib/util/assertString');
var checkHost = require('./lib/util/checkHost');
var includes = require('./lib/util/includesString');
var isFQDN = require('./isFQDN');
var isIP = require('./isIP');
var merge = require('./lib/util/merge');

/*
options for isURL method

protocols - valid protocols can be modified with this option.
require_tld - If set to false isURL will not check if the URL's host includes a top-level domain.
require_protocol - if set to true isURL will return false if protocol is not present in the URL.
require_host - if set to false isURL will not check if host is present in the URL.
require_port - if set to true isURL will check if port is present in the URL.
require_valid_protocol - isURL will check if the URL's protocol is present in the protocols option.
allow_underscores - if set to true, the validator will allow underscores in the URL.
host_whitelist - if set to an array of strings or regexp, and the domain matches none of the strings
                 defined in it, the validation fails.
host_blacklist - if set to an array of strings or regexp, and the domain matches any of the strings
                 defined in it, the validation fails.
allow_trailing_dot - if set to true, the validator will allow the domain to end with
                     a `.` character.
allow_protocol_relative_urls - if set to true protocol relative URLs will be allowed.
allow_fragments - if set to false isURL will return false if fragments are present.
allow_query_components - if set to false isURL will return false if query components are present.
disallow_auth - if set to true, the validator will fail if the URL contains an authentication
                                component, e.g. `http://username:password@example.com`
validate_length - if set to false isURL will skip string length validation. `max_allowed_length`
                                    will be ignored if this is set as `false`.
max_allowed_length - if set, isURL will not allow URLs longer than the specified value (default is
                     2084 that IE maximum URL length).

*/

var defaultUrlOptions = {
    protocols: ['http', 'https', 'ftp'],
    require_tld: true,
    require_protocol: false,
    require_host: true,
    require_port: false,
    require_valid_protocol: true,
    allow_underscores: false,
    allow_trailing_dot: false,
    allow_protocol_relative_urls: false,
    allow_fragments: true,
    allow_query_components: true,
    validate_length: true,
    max_allowed_length: 2084
};
var wrappedIpv6 = /^\[([^\]]+)\](?::([0-9]+))?$/;
/**
 * isURL.
 *
 * @param {*} url - url value
 * @param {*} options - options value
 * @returns {*} Result of isURL
 */
function isURL(url, options) {
    var urlValue = url;
    var optionsValue = options;
    assertString(urlValue);
    if (!urlValue || /[\s<>]/.test(urlValue)) {
        return false;
    }
    if (urlValue.indexOf('mailto:') === 0) {
        return false;
    }
    optionsValue = merge(optionsValue, defaultUrlOptions);
    if (optionsValue.validate_length && (urlValue.length > optionsValue.max_allowed_length)) {
        return false;
    }
    if (!optionsValue.allow_fragments && includes(urlValue, '#')) {
        return false;
    }
    if (!optionsValue.allow_query_components && ((includes(urlValue, '?') || includes(urlValue, '&')))) {
        return false;
    }
    var protocol;
    var auth;
    var host;
    var hostname;
    var port;
    var portStr;
    var split;
    var ipv6;
    split = urlValue.split('#');
    urlValue = split.shift();
    split = urlValue.split('?');
    urlValue = split.shift();

    // Replaced the 'split("://")' logic with a regex to match the protocol.
    // This correctly identifies schemes like `javascript:` which don't use `//`.
    // However, we need to be careful not to confuse authentication credentials (user:password@host)
    // with protocols. A colon before an @ symbol might be part of auth, not a protocol separator.
    var protocolMatch = urlValue.match(/^([a-z][a-z0-9+\-.]*):/i);
    var hadExplicitProtocol = false;
    var cleanUpProtocol = potentialProtocol => {
        hadExplicitProtocol = true;
        protocol = potentialProtocol.toLowerCase();
        if (optionsValue.require_valid_protocol && (optionsValue.protocols.indexOf(protocol) === -1)) {
            // The identified protocol is not in the allowed list.
            return false;
        }

        // Remove the protocol from the URL string.
        return urlValue.substring(protocolMatch[0].length);
    };
    if (protocolMatch) {
        var potentialProtocol = protocolMatch[1];
        var afterColon = urlValue.substring(protocolMatch[0].length);

        // Check if what follows looks like authentication credentials (user:password@host)
        // rather than a protocol. This happens when:
        // 1. There's no `//` after the colon (protocols like `http://` have this)
        // 2. There's an `@` symbol before any `/`
        // 3. The part before `@` contains only valid auth characters (alphanumeric, -, _, ., %, :)
        var startsWithSlashes = afterColon.slice(0, 2) === '//';
        if (!startsWithSlashes) {
            var firstSlashPosition = afterColon.indexOf('/');
            var beforeSlash = firstSlashPosition === -1 ? afterColon : afterColon.substring(0, firstSlashPosition);
            var atPosition = beforeSlash.indexOf('@');
            if (atPosition !== -1) {
                var beforeAt = beforeSlash.substring(0, atPosition);
                var validAuthRegex = /^[a-zA-Z0-9\-_.%:]*$/;
                var isValidAuth = validAuthRegex.test(beforeAt);

                // Check if this contains URL-encoded content that could be malicious
                // For example: javascript:%61%6c%65%72%74%28%31%29@example.com
                // The encoded part decodes to: alert(1)
                var hasEncodedContent = /%[0-9a-fA-F]{2}/.test(beforeAt);
                if (isValidAuth && !hasEncodedContent) {
                    // This looks like authentication (e.g., user:password@host), not a protocol
                    if (optionsValue.require_protocol) {
                        return false;
                    }

                    // Don't consume the colon; let the auth parsing handle it later
                } else {
                    // This looks like a malicious protocol (e.g., javascript:alert();@host)
                    // or URL-encoded protocol handler (e.g., javascript:%61%6c%65%72%74%28%31%29@host)
                    urlValue = cleanUpProtocol(potentialProtocol);
                    if (urlValue === false) {
                        return false;
                    }
                }
            } else {
                // No @ symbol found. Check if this could be a port number instead of a protocol.
                // If what's after the colon is numeric (or starts with a digit and contains only
                // valid port characters until a path separator), it's likely hostname:port, not a protocol.
                var looksLikePort = /^[0-9]/.test(afterColon);
                if (looksLikePort) {
                    // This looks like hostname:port, not a protocol
                    if (optionsValue.require_protocol) {
                        return false;
                    }
                    // Don't consume anything; let it be parsed as hostname:port
                } else {
                    // This is definitely a protocol
                    urlValue = cleanUpProtocol(potentialProtocol);
                    if (urlValue === false) {
                        return false;
                    }
                }
            }
        } else {
            // Starts with '//', this is definitely a protocol like http://
            urlValue = cleanUpProtocol(potentialProtocol);
            if (urlValue === false) {
                return false;
            }
        }
    } else if (optionsValue.require_protocol) {
        return false;
    }

    // Handle leading '//' only as protocol-relative when there was NO explicit protocol.
    // If there was an explicit protocol, '//' is the normal separator
    // and should be stripped unconditionally.
    if (urlValue.slice(0, 2) === '//') {
        if (!hadExplicitProtocol && !optionsValue.allow_protocol_relative_urls) {
            return false;
        }
        urlValue = urlValue.slice(2);
    }
    if (urlValue === '') {
        return false;
    }
    split = urlValue.split('/');
    urlValue = split.shift();
    if ((urlValue === '') && !optionsValue.require_host) {
        return true;
    }
    split = urlValue.split('@');
    if (split.length > 1) {
        if (optionsValue.disallow_auth) {
            return false;
        }
        if (split[0] === '') {
            return false;
        }
        auth = split.shift();
        if ((auth.indexOf(':') >= 0) && (auth.split(':').length > 2)) {
            return false;
        }
        var [user, password] = auth.split(':');
        if ((user === '') && (password === '')) {
            return false;
        }
    }
    hostname = split.join('@');
    portStr = null;
    ipv6 = null;
    var ipv6Match = hostname.match(wrappedIpv6);
    if (ipv6Match) {
        host = '';
        ipv6 = ipv6Match[1];
        portStr = ipv6Match[2] || null;
    } else {
        split = hostname.split(':');
        host = split.shift();
        if (split.length) {
            portStr = split.join(':');
        }
    }
    if ((portStr !== null) && (portStr.length > 0)) {
        port = parseInt(portStr, 10);
        if (!/^[0-9]+$/.test(portStr) || (port <= 0) || (port > 65535)) {
            return false;
        }
    } else if (optionsValue.require_port) {
        return false;
    }
    if (optionsValue.host_whitelist) {
        return checkHost(host, optionsValue.host_whitelist);
    }
    if ((host === '') && !optionsValue.require_host) {
        return true;
    }
    if (!isIP(host) && !isFQDN(host, optionsValue) && ((!ipv6 || !isIP(ipv6, 6)))) {
        return false;
    }
    host = host || ipv6;
    if (optionsValue.host_blacklist && checkHost(host, optionsValue.host_blacklist)) {
        return false;
    }
    return true;
}
module.exports = isURL;
