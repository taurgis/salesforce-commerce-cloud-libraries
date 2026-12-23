'use strict';

const compareBuild = require('./compareBuild.js');
const sort = (list, loose) => list.sort((a, b) => compareBuild(a, b, loose));
module.exports = sort;
