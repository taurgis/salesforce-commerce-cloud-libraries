'use strict';

var compare = require('./compare.js');
var compareLoose = function (a, b) { return compare(a, b, true); };
module.exports = compareLoose;
