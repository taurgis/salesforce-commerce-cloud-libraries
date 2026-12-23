'use strict';

var mathAbs;

/**
 * abs.
 * @returns {*} result
 */
function abs() {
    var data = this.uData;

    this.uMilliseconds = mathAbs(this.uMilliseconds);
    this.uDays = mathAbs(this.uDays);
    this.uMonths = mathAbs(this.uMonths);

    data.milliseconds = mathAbs(data.milliseconds);
    data.seconds = mathAbs(data.seconds);
    data.minutes = mathAbs(data.minutes);
    data.hours = mathAbs(data.hours);
    data.months = mathAbs(data.months);
    data.years = mathAbs(data.years);

    return this;
}

mathAbs = Math.abs;

exports.abs = abs;
