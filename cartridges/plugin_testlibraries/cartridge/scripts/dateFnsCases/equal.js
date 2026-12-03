'use strict';

/**
 * Compare date-fns results, including invalid dates and nested values.
 * @param {*} actual - value returned by the case
 * @param {*} expected - value the upstream test asserts
 * @returns {boolean} whether the two values match
 */
function same(actual, expected) {
    var index;
    var keys;
    var actualTime;
    var expectedTime;
    if (actual === expected) return true;
    if (typeof actual === 'number' && typeof expected === 'number' && isNaN(actual) && isNaN(expected)) {
        return true;
    }
    if (actual instanceof Date || expected instanceof Date) {
        if (!(actual instanceof Date) || !(expected instanceof Date)) return false;
        actualTime = actual.getTime();
        expectedTime = expected.getTime();
        if (isNaN(actualTime) && isNaN(expectedTime)) return true;
        return actualTime === expectedTime;
    }
    if (Array.isArray(actual) || Array.isArray(expected)) {
        if (!Array.isArray(actual) || !Array.isArray(expected) || actual.length !== expected.length) return false;
        for (index = 0; index < actual.length; index += 1) {
            if (!same(actual[index], expected[index])) return false;
        }
        return true;
    }
    if (actual && expected && typeof actual === 'object' && typeof expected === 'object') {
        keys = Object.keys(actual);
        if (keys.length !== Object.keys(expected).length) return false;
        for (index = 0; index < keys.length; index += 1) {
            if (!Object.prototype.hasOwnProperty.call(expected, keys[index])) return false;
            if (!same(actual[keys[index]], expected[keys[index]])) return false;
        }
        return true;
    }
    return false;
}

/**
 * Describe a value with local date parts so the JSON report does not depend on the offset.
 * @param {*} value - a case result
 * @returns {*} a JSON-safe description
 */
function describeValue(value) {
    var index;
    var keys;
    var described;
    var text;
    if (value instanceof Date) {
        if (isNaN(value.getTime())) return 'Invalid Date';
        text = value.getFullYear() + '-'
            + ('0' + (value.getMonth() + 1)).slice(-2) + '-'
            + ('0' + value.getDate()).slice(-2) + 'T'
            + ('0' + value.getHours()).slice(-2) + ':'
            + ('0' + value.getMinutes()).slice(-2) + ':'
            + ('0' + value.getSeconds()).slice(-2) + '.'
            + ('00' + value.getMilliseconds()).slice(-3);
        return text;
    }
    if (Array.isArray(value)) {
        described = [];
        for (index = 0; index < value.length; index += 1) described.push(describeValue(value[index]));
        return described;
    }
    if (value && typeof value === 'object') {
        described = {};
        keys = Object.keys(value);
        for (index = 0; index < keys.length; index += 1) {
            described[keys[index]] = describeValue(value[keys[index]]);
        }
        return described;
    }
    if (typeof value === 'number' && isNaN(value)) return 'NaN';
    return value;
}

module.exports = {
    same: same,
    describeValue: describeValue
};
