'use strict';

var SemVer = require('./SemVer.js');
var major = function (a, loose) { return new SemVer(a, loose).major; };
module.exports = major;
