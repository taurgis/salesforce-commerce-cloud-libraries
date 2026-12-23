'use strict';

var createDuration;

/**
 * clone.
 * @returns {*} result
 */
function clone() {
    return createDuration(this);
}

exports.clone = clone;

createDuration = require('./create.js').createDuration;

exports.clone = clone;
