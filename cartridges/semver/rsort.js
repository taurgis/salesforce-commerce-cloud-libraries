'use strict';

const compareBuild = require('./compareBuild.js');
const rsort = (list, loose) => list.sort((a, b) => compareBuild(b, a, loose));
module.exports = rsort;
