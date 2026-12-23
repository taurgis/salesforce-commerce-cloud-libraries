'use strict';

var compare = require('./compare.js');
var gte = function (a, b, loose) { return compare(a, b, loose) >= 0; };
module.exports = gte;
