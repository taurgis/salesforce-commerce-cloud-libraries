'use strict';

/**
 * assertString.
 *
 * @param {*} input - input value
 */
function assertString(input) {
    var received;
    if ((input === undefined) || (input === null)) {
        throw new TypeError('Expected a string but received a ' + input);
    }
    if (typeof input === 'string') return;
    received = input.constructor && input.constructor.name ? input.constructor.name : Object.prototype.toString.call(input).slice(8, -1);
    if (received !== 'String') {
        throw new TypeError('Expected a string but received a ' + received);
    }
}
module.exports = assertString;
