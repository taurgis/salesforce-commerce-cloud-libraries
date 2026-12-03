var RealDate = Date;
var realNow = Date.now;

/**
 * Milliseconds from the real clock, even while Date is replaced.
 * @returns {number} current time
 */
function now() {
    return realNow();
}

/**
 * Receives whatever the caller passes as `this`.
 * @returns {Object} the this value
 */
function receiver() {
    return this;
}

/**
 * The object scripts read `Date` from. `call(null)` is the global on Rhino
 * and on non-strict Node. Jest loads this file strict, where that is null
 * and Node's `global` is used instead.
 * @returns {Object} the object whose Date constructor the runtime uses
 */
function globalObject() {
    var host = receiver.call(null);
    if (host && host.Date) return host;
    if (typeof global !== 'undefined' && global.Date) return global;
    return host;
}

/**
 * Make `new Date()` and `Date.now()` return one fixed instant.
 * `new Date(year, month, ...)` still builds that local date.
 * @param {Array<number>} parts - year, monthIndex, day, and optional time parts
 * @returns {Function} restores the previous Date
 */
function install(parts) {
    var stamp = new RealDate(
        parts[0],
        parts[1],
        parts.length > 2 ? parts[2] : 1,
        parts[3] || 0,
        parts[4] || 0,
        parts[5] || 0,
        parts[6] || 0
    ).getTime();
    var host = globalObject();
    var previous = host.Date;

    /**
     * @param {number} year - full year, or a timestamp when it is the only argument
     * @param {number} month - month index
     * @param {number} day - day of month
     * @param {number} hours - hours
     * @param {number} minutes - minutes
     * @param {number} seconds - seconds
     * @param {number} milliseconds - milliseconds
     * @returns {Date} the patched date
     */
    function PatchedDate(year, month, day, hours, minutes, seconds, milliseconds) {
        var length = arguments.length;
        if (!(this instanceof PatchedDate)) {
            return new PatchedDate(year, month, day, hours, minutes, seconds, milliseconds).toString();
        }
        if (length === 0) return new RealDate(stamp);
        if (length === 1) return new RealDate(year);
        if (length === 2) return new RealDate(year, month);
        if (length === 3) return new RealDate(year, month, day);
        if (length === 4) return new RealDate(year, month, day, hours);
        if (length === 5) return new RealDate(year, month, day, hours, minutes);
        if (length === 6) return new RealDate(year, month, day, hours, minutes, seconds);
        return new RealDate(year, month, day, hours, minutes, seconds, milliseconds);
    }

    PatchedDate.now = function () { return stamp; };
    PatchedDate.parse = RealDate.parse;
    PatchedDate.UTC = RealDate.UTC;
    PatchedDate.prototype = RealDate.prototype;
    host.Date = PatchedDate;
    return function restore() {
        host.Date = previous;
    };
}

module.exports = {
    now: now,
    install: install
};
