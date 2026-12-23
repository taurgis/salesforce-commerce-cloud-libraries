'use strict';

var parse = require('./parse.js');
var prerelease = function (version, options) {
    var parsed = parse(version, options);
    return parsed && parsed.prerelease.length ? parsed.prerelease : null;
};
module.exports = prerelease;
