'use strict';

var prototypeMin;
var prototypeMax;

var deprecate = require('../utils/deprecate.js').deprecate;

var isArray = require('../utils/is-array.js');

var createLocal = require('../create/local.js').createLocal;

var createInvalid = require('../create/valid.js').createInvalid;

var isMoment = require('./constructor.js').isMoment;

// Pick a moment m from moments so that m[fn](other) is true for all
// other. This relies on the function fn to be transitive.
//
// moments should either be an array of moment objects or an array, whose
// first element is an array of moment objects.
/**
 * pickBy.
 * @param {*} fn - fn value
 * @param {*} moments - moments value
 * @returns {*} result
 */
function pickBy(fn, moments) {
    var momentsLocal = moments;
    var res; var
        i;
    if (momentsLocal.length === 1 && isArray(momentsLocal[0])) {
        momentsLocal = momentsLocal[0];
    }
    if (!momentsLocal.length) {
        return createLocal();
    }
    for (i = 0; i < momentsLocal.length; ++i) {
        if (isMoment(momentsLocal[i])) {
            res = momentsLocal[i];
            break;
        }
    }
    if (!res) {
        return createInvalid();
    }
    for (++i; i < momentsLocal.length; ++i) {
        if (
            isMoment(momentsLocal[i])
            && (!momentsLocal[i].isValid() || momentsLocal[i][fn](res))
        ) {
            res = momentsLocal[i];
        }
    }
    return res;
}

// TODO: Use [].sort instead?
/**
 * min.
 * @returns {*} result
 */
function min() {
    var args = [].slice.call(arguments, 0);

    return pickBy('isBefore', args);
}

/**
 * max.
 * @returns {*} result
 */
function max() {
    var args = [].slice.call(arguments, 0);

    return pickBy('isAfter', args);
}

prototypeMin = deprecate(
    'moment().min is deprecated, use moment.max instead. http://momentjs.com/guides/#/warnings/min-max/',
    /**
         * helper.
         * @returns {*} result
         */
    function () {
        var other = createLocal.apply(null, arguments);
        if (this.isValid() && other.isValid()) {
            return other < this ? this : other;
        }
        return createInvalid();
    }
);

prototypeMax = deprecate(
    'moment().max is deprecated, use moment.min instead. http://momentjs.com/guides/#/warnings/min-max/',
    /**
         * helper.
         * @returns {*} result
         */
    function () {
        var other = createLocal.apply(null, arguments);
        if (this.isValid() && other.isValid()) {
            return other > this ? this : other;
        }
        return createInvalid();
    }
);

exports.min = min;
exports.max = max;
exports.prototypeMin = prototypeMin;
exports.prototypeMax = prototypeMax;
