'use strict';

// none of these are semvers
// [value, reason, opt]
var constants = require('../constants');
var MAX_LENGTH = constants.MAX_LENGTH;
var MAX_SAFE_INTEGER = constants.MAX_SAFE_INTEGER;
module.exports = [
[new Array(MAX_LENGTH).join('1') + '.0.0', 'too long'],
[MAX_SAFE_INTEGER + '0.0.0', 'too big'],
['0.' + MAX_SAFE_INTEGER + '0.0', 'too big'],
['0.0.' + MAX_SAFE_INTEGER + '0', 'too big'],
['hello, world', 'not a version'],
['hello, world', 'even loose, its still junk', true],
['xyz', 'even loose as an opt, same', { loose: true }],
[/a regexp/, 'regexp is not a string'],
[/1.2.3/, 'semver-ish regexp is not a string'],
[{ toString: function () {return '1.2.3';} }, 'obj with a tostring is not a string']];
