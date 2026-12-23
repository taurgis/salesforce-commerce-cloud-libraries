'use strict';

/**
 * valueOf.
 * @returns {*} result
 */
function valueOf() {
    return this.uD.valueOf() - (this.uOffset || 0) * 60000;
}

/**
 * unix.
 * @returns {*} result
 */
function unix() {
    return Math.floor(this.valueOf() / 1000);
}

/**
 * toDate.
 * @returns {*} result
 */
function toDate() {
    return new Date(this.valueOf());
}

/**
 * toArray.
 * @returns {*} result
 */
function toArray() {
    var m = this;
    return [
        m.year(),
        m.month(),
        m.date(),
        m.hour(),
        m.minute(),
        m.second(),
        m.millisecond()
    ];
}

/**
 * toObject.
 * @returns {*} result
 */
function toObject() {
    var m = this;
    return {
        years: m.year(),
        months: m.month(),
        date: m.date(),
        hours: m.hours(),
        minutes: m.minutes(),
        seconds: m.seconds(),
        milliseconds: m.milliseconds()
    };
}

/**
 * toJSON.
 * @returns {*} result
 */
function toJSON() {
    // new Date(NaN).toJSON() === null
    return this.isValid() ? this.toISOString() : null;
}

exports.valueOf = valueOf;

exports.unix = unix;

exports.toDate = toDate;

exports.toArray = toArray;

exports.toObject = toObject;

exports.toJSON = toJSON;
