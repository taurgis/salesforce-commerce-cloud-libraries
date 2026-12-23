'use strict';

var momentProperties;
var updateInProgress;

var hooks = require('../utils/hooks.js').hooks;

var isUndefined = require('../utils/is-undefined.js');

var getParsingFlags = require('../create/parsing-flags.js');

var aliasMoment = require('../utils/underscore-alias.js').aliasMoment;

/**
 * copyConfig.
 * @param {*} to - to value
 * @param {*} from - from value
 * @returns {*} result
 */
function copyConfig(to, from) {
    var toLocal = to;
    var i;
    var prop;
    var val;
    var momentPropertiesLen = momentProperties.length;

    if (!isUndefined(from.uIsAMomentObject)) {
        toLocal.uIsAMomentObject = from.uIsAMomentObject;
    }
    if (!isUndefined(from.uI)) {
        toLocal.uI = from.uI;
    }
    if (!isUndefined(from.uF)) {
        toLocal.uF = from.uF;
    }
    if (!isUndefined(from.uL)) {
        toLocal.uL = from.uL;
    }
    if (!isUndefined(from.uStrict)) {
        toLocal.uStrict = from.uStrict;
    }
    if (!isUndefined(from.uTzm)) {
        toLocal.uTzm = from.uTzm;
    }
    if (!isUndefined(from.uIsUTC)) {
        toLocal.uIsUTC = from.uIsUTC;
    }
    if (!isUndefined(from.uOffset)) {
        toLocal.uOffset = from.uOffset;
    }
    if (!isUndefined(from.uPf)) {
        toLocal.uPf = getParsingFlags(from);
    }
    if (!isUndefined(from.uLocale)) {
        toLocal.uLocale = from.uLocale;
    }

    if (momentPropertiesLen > 0) {
        for (i = 0; i < momentPropertiesLen; i++) {
            prop = momentProperties[i];
            val = from[prop];
            if (!isUndefined(val)) {
                toLocal[prop] = val;
            }
        }
    }

    return toLocal;
}

// Moment prototype object
/**
 * Moment.
 * @param {*} config - config value
 */
function Moment(config) {
    copyConfig(this, config);
    aliasMoment(this);
    this.uD = new Date(config.uD != null ? config.uD.getTime() : NaN);
    if (!this.isValid()) {
        this.uD = new Date(NaN);
    }
    // Prevent infinite loop in case updateOffset creates new moment
    // objects.
    if (updateInProgress === false) {
        updateInProgress = true;
        hooks.updateOffset(this);
        updateInProgress = false;
    }
}

/**
 * isMoment.
 * @param {*} obj - obj value
 * @returns {*} result
 */
function isMoment(obj) {
    return (
        obj instanceof Moment || (obj != null && obj.uIsAMomentObject != null)
    );
}

// Plugins that add properties should also add the key here (null value),
// so we can properly clone ourselves.
momentProperties = hooks.momentProperties = [];

updateInProgress = false;

exports.copyConfig = copyConfig;
exports.Moment = Moment;
exports.isMoment = isMoment;
