'use strict';

var defaultInvalidDate;

/**
 * invalidDate.
 * @returns {*} result
 */
function invalidDate() {
    return this.uInvalidDate;
}

defaultInvalidDate = 'Invalid date';

exports.invalidDate = invalidDate;
exports.defaultInvalidDate = defaultInvalidDate;
