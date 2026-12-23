'use strict';

var priorities;

var hasOwnProp = require('../utils/has-own-prop.js');

/**
 * getPrioritizedUnits.
 * @param {*} unitsObj - unitsObj value
 * @returns {*} result
 */
function getPrioritizedUnits(unitsObj) {
    var units = [];
    var u;
    var keys = Object.keys(unitsObj);
    var keyIndex;
    for (keyIndex = 0; keyIndex < keys.length; keyIndex++) {
        u = keys[keyIndex];
        if (hasOwnProp(unitsObj, u)) {
            units.push({ unit: u, priority: priorities[u] });
        }
    }
    units.sort(function (a, b) {
        return a.priority - b.priority;
    });
    return units;
}

priorities = {
    date: 9,
    day: 11,
    weekday: 11,
    isoWeekday: 11,
    dayOfYear: 4,
    hour: 13,
    millisecond: 16,
    minute: 14,
    month: 8,
    quarter: 7,
    second: 15,
    weekYear: 1,
    isoWeekYear: 1,
    week: 5,
    isoWeek: 5,
    year: 1
};

exports.getPrioritizedUnits = getPrioritizedUnits;
