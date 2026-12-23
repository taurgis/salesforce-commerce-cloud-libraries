'use strict';

var mod0Module = require('./isFullWidth');
var fullWidth = mod0Module.fullWidth;
var mod2Module = require('./isHalfWidth');
var halfWidth = mod2Module.halfWidth;
var assertString = require('./lib/util/assertString');
/**
 * isVariableWidth.
 *
 * @param {*} str - str value
 * @returns {*} Result of isVariableWidth
 */
function isVariableWidth(str) {
    assertString(str);
    return fullWidth.test(str) && halfWidth.test(str);
}
module.exports = isVariableWidth;
