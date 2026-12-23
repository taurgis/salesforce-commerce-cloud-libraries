'use strict';

var SemVer = require('./SemVer.js');
var minor = function (a, loose) { return new SemVer(a, loose).minor; };
module.exports = minor;
