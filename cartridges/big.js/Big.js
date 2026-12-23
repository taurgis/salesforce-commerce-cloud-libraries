'use strict';

var parse = require('./internal/parse.js');
var constants = require('./internal/constants.js');

var P = {};

/**
 * Fill a Big instance from a number, string, or another Big.
 *
 * @param {Function} Ctor - constructor that owns DP, RM, and strict
 * @param {Object} x - instance to fill
 * @param {number|string|Object} n - numeric value
 * @returns {void}
 */
function initBig(Ctor, x, n) {
    var target = x;
    var value = n;

    if (value instanceof Ctor) {
        target.s = value.s;
        target.e = value.e;
        target.c = value.c.slice();
    } else {
        if (typeof value !== 'string') {
            if (Ctor.strict === true && typeof value !== 'bigint') {
                throw new TypeError(constants.INVALID + 'value');
            }
            value = value === 0 && 1 / value < 0 ? '-0' : String(value);
        }
        parse(target, value);
    }

    target.constructor = Ctor;
}

/**
 * Attach the shared prototype methods and the default numeric settings.
 *
 * @param {Function} Ctor - Big constructor
 * @returns {Function} the same constructor
 */
function decorate(Ctor) {
    var ctor = Ctor;
    ctor.prototype = P;
    ctor.DP = 20;
    ctor.RM = 1;
    ctor.NE = -7;
    ctor.PE = 21;
    ctor.strict = false;
    ctor.roundDown = 0;
    ctor.roundHalfUp = 1;
    ctor.roundHalfEven = 2;
    ctor.roundUp = 3;
    ctor.Big = ctor;
    ctor.default = ctor;
    return ctor;
}

/**
 * Build a Big constructor with its own DP, RM, NE, PE, and strict settings.
 *
 * @returns {Function} Big constructor
 */
function createBig() {
    /**
     * Create a Big number from a number, string, or another Big.
     *
     * @param {number|string|Object} n - numeric value
     * @returns {Object} Big instance or constructor
     */
    function FreshBig(n) {
        if (!(this instanceof FreshBig)) {
            if (n === undefined && arguments.length === 0) {
                return createBig();
            }
            return new FreshBig(n);
        }
        initBig(FreshBig, this, n);
        return undefined;
    }

    return decorate(FreshBig);
}

/**
 * Create a Big number from a number, string, or another Big.
 * Call without new to get a fresh constructor, matching big.js 7.0.1.
 *
 * @param {number|string|Object} n - numeric value
 * @returns {Object} Big instance or constructor
 */
function Big(n) {
    if (!(this instanceof Big)) {
        if (n === undefined && arguments.length === 0) {
            return createBig();
        }
        return new Big(n);
    }
    initBig(Big, this, n);
    return undefined;
}

decorate(Big);

P.abs = require('./abs.js');
P.add = require('./add.js');
P.cmp = require('./cmp.js');
P.div = require('./div.js');
P.eq = require('./eq.js');
P.gt = require('./gt.js');
P.gte = require('./gte.js');
P.lt = require('./lt.js');
P.lte = require('./lte.js');
P.minus = require('./minus.js');
P.mod = require('./mod.js');
P.mul = require('./mul.js');
P.neg = require('./neg.js');
P.plus = require('./plus.js');
P.pow = require('./pow.js');
P.prec = require('./prec.js');
P.round = require('./round.js');
P.sqrt = require('./sqrt.js');
P.sub = require('./sub.js');
P.times = require('./times.js');
P.toExponential = require('./toExponential.js');
P.toFixed = require('./toFixed.js');
P.toJSON = require('./toJSON.js');
P.toNumber = require('./toNumber.js');
P.toPrecision = require('./toPrecision.js');
P.toString = require('./toString.js');
P.valueOf = require('./valueOf.js');

module.exports = Big;
