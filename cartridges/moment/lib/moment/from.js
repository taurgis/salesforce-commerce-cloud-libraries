'use strict';

var createDuration = require('../duration/create.js').createDuration;

var createLocal = require('../create/local.js').createLocal;

var isMoment = require('../moment/constructor.js').isMoment;

/**
 * from.
 * @param {*} time - time value
 * @param {*} withoutSuffix - withoutSuffix value
 * @returns {*} result
 */
function from(time, withoutSuffix) {
    if (
        this.isValid()
        && ((isMoment(time) && time.isValid()) || createLocal(time).isValid())
    ) {
        return createDuration({ to: this, from: time })
            .locale(this.locale())
            .humanize(!withoutSuffix);
    }
    return this.localeData().invalidDate();
}

/**
 * fromNow.
 * @param {*} withoutSuffix - withoutSuffix value
 * @returns {*} result
 */
function fromNow(withoutSuffix) {
    return this.from(createLocal(), withoutSuffix);
}

exports.from = from;

exports.fromNow = fromNow;
