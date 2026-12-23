'use strict';

var isMoment = require('./constructor.js').isMoment;

var normalizeUnits = require('../units/aliases.js').normalizeUnits;

var createLocal = require('../create/local.js').createLocal;

/**
 * isAfter.
 * @param {*} input - input value
 * @param {*} units - units value
 * @returns {*} result
 */
function isAfter(input, units) {
    var unitsLocal = units;
    var localInput = isMoment(input) ? input : createLocal(input);
    if (!(this.isValid() && localInput.isValid())) {
        return false;
    }
    unitsLocal = normalizeUnits(unitsLocal) || 'millisecond';
    if (unitsLocal === 'millisecond') {
        return this.valueOf() > localInput.valueOf();
    }
    return localInput.valueOf() < this.clone().startOf(unitsLocal).valueOf();
}

/**
 * isBefore.
 * @param {*} input - input value
 * @param {*} units - units value
 * @returns {*} result
 */
function isBefore(input, units) {
    var unitsLocal = units;
    var localInput = isMoment(input) ? input : createLocal(input);
    if (!(this.isValid() && localInput.isValid())) {
        return false;
    }
    unitsLocal = normalizeUnits(unitsLocal) || 'millisecond';
    if (unitsLocal === 'millisecond') {
        return this.valueOf() < localInput.valueOf();
    }
    return this.clone().endOf(unitsLocal).valueOf() < localInput.valueOf();
}

/**
 * isBetween.
 * @param {*} from - from value
 * @param {*} to - to value
 * @param {*} units - units value
 * @param {*} inclusivity - inclusivity value
 * @returns {*} result
 */
function isBetween(from, to, units, inclusivity) {
    var inclusivityLocal = inclusivity;
    var localFrom = isMoment(from) ? from : createLocal(from);
    var localTo = isMoment(to) ? to : createLocal(to);
    if (!(this.isValid() && localFrom.isValid() && localTo.isValid())) {
        return false;
    }
    inclusivityLocal = inclusivityLocal || '()';
    return (
        (inclusivityLocal[0] === '('
            ? this.isAfter(localFrom, units)
            : !this.isBefore(localFrom, units))
        && (inclusivityLocal[1] === ')'
            ? this.isBefore(localTo, units)
            : !this.isAfter(localTo, units))
    );
}

/**
 * isSame.
 * @param {*} input - input value
 * @param {*} units - units value
 * @returns {*} result
 */
function isSame(input, units) {
    var unitsLocal = units;
    var localInput = isMoment(input) ? input : createLocal(input);
    var inputMs;
    if (!(this.isValid() && localInput.isValid())) {
        return false;
    }
    unitsLocal = normalizeUnits(unitsLocal) || 'millisecond';
    if (unitsLocal === 'millisecond') {
        return this.valueOf() === localInput.valueOf();
    }
    inputMs = localInput.valueOf();
    return (
        this.clone().startOf(unitsLocal).valueOf() <= inputMs
            && inputMs <= this.clone().endOf(unitsLocal).valueOf()
    );
}

/**
 * isSameOrAfter.
 * @param {*} input - input value
 * @param {*} units - units value
 * @returns {*} result
 */
function isSameOrAfter(input, units) {
    return this.isSame(input, units) || this.isAfter(input, units);
}

/**
 * isSameOrBefore.
 * @param {*} input - input value
 * @param {*} units - units value
 * @returns {*} result
 */
function isSameOrBefore(input, units) {
    return this.isSame(input, units) || this.isBefore(input, units);
}

exports.isAfter = isAfter;

exports.isBefore = isBefore;

exports.isBetween = isBetween;

exports.isSame = isSame;

exports.isSameOrAfter = isSameOrAfter;

exports.isSameOrBefore = isSameOrBefore;
