'use strict';

var formatMoment = require('../format/format.js').formatMoment;

var hooks = require('../utils/hooks.js').hooks;

var isFunction = require('../utils/is-function.js');

/**
 * toString.
 * @returns {*} result
 */
function toString() {
    return this.clone().locale('en').format('ddd MMM DD YYYY HH:mm:ss [GMT]ZZ');
}

/**
 * toISOString.
 * @param {*} keepOffset - keepOffset value
 * @returns {*} result
 */
function toISOString(keepOffset) {
    if (!this.isValid()) {
        return null;
    }
    var utc = keepOffset !== true;
    var m = utc ? this.clone().utc() : this;
    if (m.year() < 0 || m.year() > 9999) {
        return formatMoment(
            m,
            utc
                ? 'YYYYYY-MM-DD[T]HH:mm:ss.SSS[Z]'
                : 'YYYYYY-MM-DD[T]HH:mm:ss.SSSZ'
        );
    }
    if (isFunction(Date.prototype.toISOString)) {
        // native implementation is ~50x faster, use it when we can
        if (utc) {
            return this.toDate().toISOString();
        }
        return new Date(this.valueOf() + this.utcOffset() * 60 * 1000)
            .toISOString()
            .replace('Z', formatMoment(m, 'Z'));
    }
    return formatMoment(
        m,
        utc ? 'YYYY-MM-DD[T]HH:mm:ss.SSS[Z]' : 'YYYY-MM-DD[T]HH:mm:ss.SSSZ'
    );
}

/**
 * Return a human readable representation of a moment that can
 * also be evaluated to get a new moment which is the same
 *
 * @link https://nodejs.org/dist/latest/docs/api/util.html#util_custom_inspect_function_on_objects
  * @returns {*} result
 */
function inspect() {
    if (!this.isValid()) {
        return 'moment.invalid(/* ' + this.uI + ' */)';
    }
    var func = 'moment';
    var zone = '';
    var prefix;
    var year;
    var datetime;
    var suffix;
    if (!this.isLocal()) {
        func = this.utcOffset() === 0 ? 'moment.utc' : 'moment.parseZone';
        zone = 'Z';
    }
    prefix = '[' + func + '("]';
    year = this.year() >= 0 && this.year() <= 9999 ? 'YYYY' : 'YYYYYY';
    datetime = '-MM-DD[T]HH:mm:ss.SSS';
    suffix = zone + '[")]';

    return this.format(prefix + year + datetime + suffix);
}

/**
 * format.
 * @param {*} inputString - inputString value
 * @returns {*} result
 */
function format(inputString) {
    var inputStringLocal = inputString;
    if (!inputStringLocal) {
        inputStringLocal = this.isUtc()
            ? hooks.defaultFormatUtc
            : hooks.defaultFormat;
    }
    var output = formatMoment(this, inputStringLocal);
    return this.localeData().postformat(output);
}

hooks.defaultFormat = 'YYYY-MM-DDTHH:mm:ssZ';

hooks.defaultFormatUtc = 'YYYY-MM-DDTHH:mm:ss[Z]';

exports.toString = toString;
exports.toISOString = toISOString;
exports.inspect = inspect;
exports.format = format;
