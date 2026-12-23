'use strict';

var includes = function (arr, val) { return arr.some(function (arrVal) { return val === arrVal; }); };
module.exports = includes;
