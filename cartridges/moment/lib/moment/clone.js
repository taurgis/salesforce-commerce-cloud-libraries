'use strict';

var Moment = require('./constructor.js').Moment;

/**
 * clone.
 * @returns {*} result
 */
function clone() {
    return new Moment(this);
}

exports.clone = clone;
