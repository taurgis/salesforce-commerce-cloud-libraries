'use strict';

var SemVer = require('./SemVer.js');
var patch = function (a, loose) { return new SemVer(a, loose).patch; };
module.exports = patch;
