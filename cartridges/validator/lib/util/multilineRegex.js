'use strict';

/**
 * multilineRegexp.
 *
 * @param {*} parts - parts value
 * @param {*} flags - flags value
 * @returns {*} Result of multilineRegexp
 */
function multilineRegexp(parts, flags) {
    var regexpAsStringLiteral = parts.join('');
    return new RegExp(regexpAsStringLiteral, flags);
}
module.exports = multilineRegexp;
