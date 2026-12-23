'use strict';

/**
 * toString.
 *
 * @param {*} input - input value
 * @returns {*} Result of toString
 */
function toString(input) {
    var inputValue = input;
    if ((typeof inputValue === 'object') && (inputValue !== null)) {
        if (typeof inputValue.toString === 'function') {
            inputValue = inputValue.toString();
        } else {
            inputValue = '[object Object]';
        }
    } else if ((inputValue === null) || (typeof inputValue === 'undefined') || (isNaN(inputValue) && !inputValue.length)) {
        inputValue = '';
    }
    return String(inputValue);
}
module.exports = toString;
