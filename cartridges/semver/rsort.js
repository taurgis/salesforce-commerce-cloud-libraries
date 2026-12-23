'use strict';

var compareBuild = require('./compareBuild.js');
var rsort = function (list, loose) { return list.sort(function (a, b) { return compareBuild(b, a, loose); }); };
module.exports = rsort;
