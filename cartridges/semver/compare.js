'use strict';

var SemVer = require('./SemVer.js');
var compare = function (a, b, loose) { return new SemVer(a, loose).compare(new SemVer(b, loose)); };
module.exports = compare;
