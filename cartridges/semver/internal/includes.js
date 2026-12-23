'use strict';

/**
 * includes.
 *
 * @param {*} value - string or array to test
 * @param {*} search - value to find
 * @returns {boolean} whether value contains search
 */
function includes(value, search) {
    var index;
    if (value && typeof value !== 'string' && typeof value.indexOf === 'function') {
        return value.indexOf(search) !== -1;
    }
    if (value && typeof value !== 'string') {
        for (index = 0; index < value.length; index += 1) {
            if (value[index] === search) return true;
        }
        return false;
    }
    return String(value).indexOf(String(search)) !== -1;
}

module.exports = includes;
