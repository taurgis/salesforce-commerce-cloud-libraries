'use strict';

/**
 * startsWith.
 *
 * @param {*} str - str value
 * @param {*} prefix - prefix value
 * @returns {*} Result of startsWith
 */
function startsWith(str, prefix) {
    return String(str).indexOf(prefix) === 0;
}
module.exports = startsWith;
