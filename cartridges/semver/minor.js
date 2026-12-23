'use strict';

const SemVer = require('./SemVer.js');
const minor = (a, loose) => new SemVer(a, loose).minor;
module.exports = minor;
