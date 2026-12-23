'use strict';

var createDuration;

/**
 * addSubtract.
 * @param {*} duration - duration value
 * @param {*} input - input value
 * @param {*} value - value value
 * @param {*} direction - direction value
 * @returns {*} result
 */
function addSubtract(duration, input, value, direction) {
    var durationLocal = duration;
    var other = createDuration(input, value);

    durationLocal.uMilliseconds += direction * other.uMilliseconds;
    durationLocal.uDays += direction * other.uDays;
    durationLocal.uMonths += direction * other.uMonths;

    return durationLocal.uBubble();
}

// supports only 2.0-style add(1, 's') or add(duration)
/**
 * add.
 * @param {*} input - input value
 * @param {*} value - value value
 * @returns {*} result
 */
function add(input, value) {
    return addSubtract(this, input, value, 1);
}

// supports only 2.0-style subtract(1, 's') or subtract(duration)
/**
 * subtract.
 * @param {*} input - input value
 * @param {*} value - value value
 * @returns {*} result
 */
function subtract(input, value) {
    return addSubtract(this, input, value, -1);
}

exports.add = add;
exports.subtract = subtract;

createDuration = require('./create.js').createDuration;

exports.add = add;
exports.subtract = subtract;
