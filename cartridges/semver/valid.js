'use strict';

var parse = require('./parse.js');
var valid = function (version, options) {
    var v = parse(version, options);
    return v ? v.version : null;
};
module.exports = valid;
