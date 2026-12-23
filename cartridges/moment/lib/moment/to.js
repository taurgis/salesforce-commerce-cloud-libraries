'use strict';

var createDuration = require('../duration/create.js').createDuration;

var createLocal = require('../create/local.js').createLocal;

var isMoment = require('../moment/constructor.js').isMoment;

/**
 * to.
 * @param {*} time - time value
 * @param {*} withoutSuffix - withoutSuffix value
 * @returns {*} result
 */
function to(time, withoutSuffix) {
    if (
        this.isValid()
        && ((isMoment(time) && time.isValid()) || createLocal(time).isValid())
    ) {
        return createDuration({ from: this, to: time })
            .locale(this.locale())
            .humanize(!withoutSuffix);
    }
    return this.localeData().invalidDate();
}

/**
 * toNow.
 * @param {*} withoutSuffix - withoutSuffix value
 * @returns {*} result
 */
function toNow(withoutSuffix) {
    return this.to(createLocal(), withoutSuffix);
}

exports.to = to;

exports.toNow = toNow;
