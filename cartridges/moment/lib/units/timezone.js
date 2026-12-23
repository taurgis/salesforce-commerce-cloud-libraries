'use strict';

var addFormatToken = require('../format/format.js').addFormatToken;

// MOMENTS

/**
 * getZoneAbbr.
 * @returns {*} result
 */
function getZoneAbbr() {
    return this.uIsUTC ? 'UTC' : '';
}

/**
 * getZoneName.
 * @returns {*} result
 */
function getZoneName() {
    return this.uIsUTC ? 'Coordinated Universal Time' : '';
}

// FORMATTING

addFormatToken('z', 0, 0, 'zoneAbbr');

addFormatToken('zz', 0, 0, 'zoneName');

exports.getZoneAbbr = getZoneAbbr;
exports.getZoneName = getZoneName;
