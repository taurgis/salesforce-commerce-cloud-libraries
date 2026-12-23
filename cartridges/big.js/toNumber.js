'use strict';

var constants = require('./internal/constants.js');
var stringify = require('./internal/stringify.js');

/**
 * Convert this Big to a primitive number.
 *
 * @returns {number} primitive number
 */
function toNumber() {
    var n = +stringify(this, true, true);
    if (this.constructor.strict === true && !this.eq(n.toString())) {
        throw new Error(constants.NAME + 'Imprecise conversion');
    }
    return n;
}

module.exports = toNumber;
