'use strict';

var add;
var subtract;

var deprecateSimple = require('../utils/deprecate.js').deprecateSimple;

var hooks = require('../utils/hooks.js').hooks;

var absRound = require('../utils/abs-round.js');

var get;

var set;

var setMonth;

var loadDuration;

// TODO: remove 'name' arg after deprecation is removed
/**
 * addSubtract.
 * @param {*} mom - mom value
 * @param {*} duration - duration value
 * @param {*} isAdding - isAdding value
 * @param {*} updateOffset - updateOffset value
 */
function addSubtract(mom, duration, isAdding, updateOffset) {
    var updateOffsetLocal = updateOffset;
    var milliseconds = duration.uMilliseconds;
    var days = absRound(duration.uDays);
    var months = absRound(duration.uMonths);

    if (!mom.isValid()) {
        // No op
        return;
    }

    updateOffsetLocal = updateOffsetLocal == null ? true : updateOffsetLocal;

    if (months) {
        setMonth(mom, get(mom, 'Month') + months * isAdding);
    }
    if (days) {
        set(mom, 'Date', get(mom, 'Date') + days * isAdding);
    }
    if (milliseconds) {
        mom.uD.setTime(mom.uD.valueOf() + milliseconds * isAdding);
    }
    if (updateOffsetLocal) {
        hooks.updateOffset(mom, days || months);
    }
}

/**
 * createAdder.
 * @param {*} direction - direction value
 * @param {*} name - name value
 * @returns {*} result
 */
function createAdder(direction, name) {
    return function (val, period) {
        var valLocal = val;
        var periodLocal = period;
        var dur; var
            tmp;
        // invert the arguments, but complain about it
        if (periodLocal !== null && !isNaN(+periodLocal)) {
            deprecateSimple(
                name,
                'moment().'
                    + name
                    + '(period, number) is deprecated. Please use moment().'
                    + name
                    + '(number, period). '
                    + 'See http://momentjs.com/guides/#/warnings/add-inverted-param/ for more info.'
            );
            tmp = valLocal;
            valLocal = periodLocal;
            periodLocal = tmp;
        }

        dur = loadDuration().createDuration(valLocal, periodLocal);
        addSubtract(this, dur, direction);
        return this;
    };
}

exports.addSubtract = addSubtract;
exports.add = add;
exports.subtract = subtract;

get = require('./get-set.js').get;

set = require('./get-set.js').set;

setMonth = require('../units/month.js').setMonth;

loadDuration = require('../optional.js').loadDuration;

add = createAdder(1, 'add');

subtract = createAdder(-1, 'subtract');

exports.addSubtract = addSubtract;
exports.add = add;
exports.subtract = subtract;
