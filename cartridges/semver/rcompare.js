'use strict';

var compare = require('./compare.js');
var rcompare = function (a, b, loose) { return compare(b, a, loose); };
module.exports = rcompare;
