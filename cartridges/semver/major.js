'use strict';

const SemVer = require('./SemVer.js');
const major = (a, loose) => new SemVer(a, loose).major;
module.exports = major;
