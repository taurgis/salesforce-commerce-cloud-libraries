'use strict';

const SemVer = require('./SemVer.js');
const compare = (a, b, loose) => new SemVer(a, loose).compare(new SemVer(b, loose));
module.exports = compare;
