'use strict';

/**
 * startsWith.
 *
 * @param {*} value - string to test
 * @param {*} search - prefix
 * @returns {boolean} whether value starts with search
 */
function startsWith(value, search) {
    var text = String(value);
    var prefix = String(search);
    return text.indexOf(prefix) === 0;
}

module.exports = startsWith;
