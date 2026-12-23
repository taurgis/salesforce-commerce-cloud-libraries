'use strict';

var ordering;

var hasOwnProp = require('../utils/has-own-prop.js');

var toInt = require('../utils/to-int.js');

var indexOf = require('../utils/index-of.js');

var createDuration;

/**
 * isDurationValid.
 * @param {*} m - m value
 * @returns {*} result
 */
function isDurationValid(m) {
    var mLocal = m;
    var key;
    var unitHasDecimal = false;
    var i;
    var orderLen = ordering.length;
    var keys = Object.keys(mLocal);
    var keyIndex;
    for (keyIndex = 0; keyIndex < keys.length; keyIndex++) {
        key = keys[keyIndex];
        if (
            hasOwnProp(mLocal, key)
            && !(
                indexOf.call(ordering, key) !== -1
                && (mLocal[key] == null || !isNaN(mLocal[key]))
            )
        ) {
            return false;
        }
    }

    for (i = 0; i < orderLen; ++i) {
        if (mLocal[ordering[i]]) {
            if (unitHasDecimal) {
                return false; // only allow non-integers for smallest unit
            }
            if (parseFloat(mLocal[ordering[i]]) !== toInt(mLocal[ordering[i]])) {
                unitHasDecimal = true;
            }
        }
    }

    return true;
}

/**
 * isValid.
 * @returns {*} result
 */
function isValid() {
    return this.uIsValid;
}

/**
 * createInvalid.
 * @returns {*} result
 */
function createInvalid() {
    return createDuration(NaN);
}

module.exports = isDurationValid;
module.exports.isValid = isValid;
module.exports.createInvalid = createInvalid;

createDuration = require('./create.js').createDuration;

ordering = [
    'year',
    'quarter',
    'month',
    'week',
    'day',
    'hour',
    'minute',
    'second',
    'millisecond'
];

module.exports = isDurationValid;
module.exports.isValid = isValid;
module.exports.createInvalid = createInvalid;
