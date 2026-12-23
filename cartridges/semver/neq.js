'use strict';

var compare = require('./compare.js');
var neq = function (a, b, loose) { return compare(a, b, loose) !== 0; };
module.exports = neq;
