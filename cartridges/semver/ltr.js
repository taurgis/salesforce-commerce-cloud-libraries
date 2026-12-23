'use strict';

var outside = require('./outside.js');
// Determine if version is less than all the versions possible in the range
var ltr = function (version, range, options) { return outside(version, range, '<', options); };
module.exports = ltr;
