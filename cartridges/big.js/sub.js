'use strict';

var minus = require('./minus.js');

/**
 * Subtract y from this Big. Alias of minus.
 *
 * @param {*} y - subtrahend
 * @returns {Object} difference
 */
function sub(y) {
    return minus.call(this, y);
}

module.exports = sub;
