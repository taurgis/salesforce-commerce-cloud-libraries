'use strict';

var compareBuild = require('./compareBuild.js');
var sort = function (list, loose) { return list.sort(function (a, b) { return compareBuild(a, b, loose); }); };
module.exports = sort;
