'use strict';

var createLocal = require('../create/local.js').createLocal;

var createUTC = require('../create/utc.js').createUTC;

var createInvalid = require('../create/valid.js').createInvalid;

var isMoment = require('./constructor.js').isMoment;

var min = require('./min-max.js').min;

var max = require('./min-max.js').max;

var now = require('./now.js').now;

var momentPrototype = require('./prototype.js');

/**
 * createUnix.
 * @param {*} input - input value
 * @returns {*} result
 */
function createUnix(input) {
    return createLocal(input * 1000);
}

/**
 * createInZone.
 * @returns {*} result
 */
function createInZone() {
    return createLocal.apply(null, arguments).parseZone();
}

exports.createUnix = createUnix;

exports.createInZone = createInZone;

exports.now = now;

exports.min = min;

exports.max = max;

exports.isMoment = isMoment;

exports.createUTC = createUTC;

exports.createLocal = createLocal;

exports.createInvalid = createInvalid;

exports.momentPrototype = momentPrototype;
