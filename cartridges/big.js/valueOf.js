'use strict';

var constants = require('./internal/constants.js');
var stringify = require('./internal/stringify.js');

/**
 * Return the primitive string value of this Big, including the sign of negative zero.
 *
 * @returns {string} primitive value
 */
function valueOf() {
    var x = this;
    var Big = x.constructor;
    if (Big.strict === true) {
        throw new Error(constants.NAME + 'valueOf disallowed');
    }
    return stringify(x, x.e <= Big.NE || x.e >= Big.PE, true);
}

module.exports = valueOf;
