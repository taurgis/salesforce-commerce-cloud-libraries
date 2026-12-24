'use strict';

/*!
 * jsonpath-plus 11.3.0 for Salesforce B2C Commerce Rhino.
 * https://github.com/JSONPath-Plus/JSONPath
 * MIT licensed. See LICENSE.
 *
 * require('jsonpath-plus/index') loads this file and core.js.
 * Path helpers load on the first evaluate. The safe evaluator and jsep
 * load on the first filter or script expression.
 */

var core = require('./core.js');

module.exports = core.JSONPath;
module.exports.JSONPath = core.JSONPath;
module.exports.JSONPathClass = core.JSONPathClass;
