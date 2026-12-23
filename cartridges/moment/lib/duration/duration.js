'use strict';

var createDuration;

var isDuration;

var getSetRelativeTimeRounding;

var getSetRelativeTimeThreshold;

require('./prototype.js');

createDuration = require('./create.js').createDuration;

isDuration = require('./constructor.js').isDuration;

getSetRelativeTimeRounding = require('./humanize.js').getSetRelativeTimeRounding;

getSetRelativeTimeThreshold = require('./humanize.js').getSetRelativeTimeThreshold;

exports.createDuration = createDuration;

exports.isDuration = isDuration;

exports.getSetRelativeTimeRounding = getSetRelativeTimeRounding;

exports.getSetRelativeTimeThreshold = getSetRelativeTimeThreshold;
