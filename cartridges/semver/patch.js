'use strict';

const SemVer = require('./SemVer.js');
const patch = (a, loose) => new SemVer(a, loose).patch;
module.exports = patch;
