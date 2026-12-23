'use strict';

var Range = require('./Range.js');

// Mostly just for testing and legacy API reasons
var toComparators = function (range, options) { return new Range(range, options).set.map(function (comp) { return comp.map(function (c) { return c.value; }).join(' ').trim().split(' '); }); };
module.exports = toComparators;
