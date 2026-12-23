'use strict';

var isArray = require('./isArray.js');
var truthy = require('../truthy.js');

/**
 * Evaluate an if / ?: chain without running unused branches.
 *
 * @param {Array} values - condition and branch pairs
 * @param {*} data - current data
 * @param {Function} apply - evaluator
 * @returns {*} branch result
 */
function evaluateIf(values, data, apply) {
    var i;
    for (i = 0; i < values.length - 1; i += 2) {
        if (truthy(apply(values[i], data))) {
            return apply(values[i + 1], data);
        }
    }
    if (values.length === i + 1) {
        return apply(values[i], data);
    }
    return null;
}

/**
 * Return the first falsy value, or the last value.
 *
 * @param {Array} values - operands
 * @param {*} data - current data
 * @param {Function} apply - evaluator
 * @returns {*} result
 */
function evaluateAnd(values, data, apply) {
    var i;
    var current;
    for (i = 0; i < values.length; i += 1) {
        current = apply(values[i], data);
        if (!truthy(current)) {
            return current;
        }
    }
    return current;
}

/**
 * Return the first truthy value, or the last value.
 *
 * @param {Array} values - operands
 * @param {*} data - current data
 * @param {Function} apply - evaluator
 * @returns {*} result
 */
function evaluateOr(values, data, apply) {
    var i;
    var current;
    for (i = 0; i < values.length; i += 1) {
        current = apply(values[i], data);
        if (truthy(current)) {
            return current;
        }
    }
    return current;
}

/**
 * Filter an array with a rule.
 *
 * @param {Array} values - data rule and filter rule
 * @param {*} data - current data
 * @param {Function} apply - evaluator
 * @returns {Array} kept items
 */
function evaluateFilter(values, data, apply) {
    var scopedData = apply(values[0], data);
    var scopedLogic = values[1];
    var kept = [];
    var i;
    if (!isArray(scopedData)) {
        return [];
    }
    for (i = 0; i < scopedData.length; i += 1) {
        if (truthy(apply(scopedLogic, scopedData[i]))) {
            kept.push(scopedData[i]);
        }
    }
    return kept;
}

/**
 * Map an array with a rule.
 *
 * @param {Array} values - data rule and map rule
 * @param {*} data - current data
 * @param {Function} apply - evaluator
 * @returns {Array} mapped items
 */
function evaluateMap(values, data, apply) {
    var scopedData = apply(values[0], data);
    var scopedLogic = values[1];
    var mapped = [];
    var i;
    if (!isArray(scopedData)) {
        return [];
    }
    for (i = 0; i < scopedData.length; i += 1) {
        mapped.push(apply(scopedLogic, scopedData[i]));
    }
    return mapped;
}

/**
 * Reduce an array with a rule.
 *
 * @param {Array} values - data rule, reducer rule, and optional initial value
 * @param {*} data - current data
 * @param {Function} apply - evaluator
 * @returns {*} reduced value
 */
function evaluateReduce(values, data, apply) {
    var scopedData = apply(values[0], data);
    var scopedLogic = values[1];
    var initial = typeof values[2] !== 'undefined' ? apply(values[2], data) : null;
    var accumulator = initial;
    var i;
    if (!isArray(scopedData)) {
        return initial;
    }
    for (i = 0; i < scopedData.length; i += 1) {
        accumulator = apply(scopedLogic, { current: scopedData[i], accumulator: accumulator });
    }
    return accumulator;
}

/**
 * Return true when every item matches. An empty array is false.
 *
 * @param {Array} values - data rule and test rule
 * @param {*} data - current data
 * @param {Function} apply - evaluator
 * @returns {boolean} result
 */
function evaluateAll(values, data, apply) {
    var scopedData = apply(values[0], data);
    var scopedLogic = values[1];
    var i;
    if (!isArray(scopedData) || !scopedData.length) {
        return false;
    }
    for (i = 0; i < scopedData.length; i += 1) {
        if (!truthy(apply(scopedLogic, scopedData[i]))) {
            return false;
        }
    }
    return true;
}

/**
 * Return true when no item matches. An empty array is true.
 *
 * @param {Array} values - data rule and test rule
 * @param {*} data - current data
 * @param {Function} apply - evaluator
 * @returns {boolean} result
 */
function evaluateNone(values, data, apply) {
    var scopedData = apply(values[0], data);
    var scopedLogic = values[1];
    var i;
    if (!isArray(scopedData) || !scopedData.length) {
        return true;
    }
    for (i = 0; i < scopedData.length; i += 1) {
        if (truthy(apply(scopedLogic, scopedData[i]))) {
            return false;
        }
    }
    return true;
}

/**
 * Return true when any item matches. An empty array is false.
 *
 * @param {Array} values - data rule and test rule
 * @param {*} data - current data
 * @param {Function} apply - evaluator
 * @returns {boolean} result
 */
function evaluateSome(values, data, apply) {
    var scopedData = apply(values[0], data);
    var scopedLogic = values[1];
    var i;
    if (!isArray(scopedData) || !scopedData.length) {
        return false;
    }
    for (i = 0; i < scopedData.length; i += 1) {
        if (truthy(apply(scopedLogic, scopedData[i]))) {
            return true;
        }
    }
    return false;
}

module.exports = {
    evaluateIf: evaluateIf,
    evaluateAnd: evaluateAnd,
    evaluateOr: evaluateOr,
    evaluateFilter: evaluateFilter,
    evaluateMap: evaluateMap,
    evaluateReduce: evaluateReduce,
    evaluateAll: evaluateAll,
    evaluateNone: evaluateNone,
    evaluateSome: evaluateSome
};
