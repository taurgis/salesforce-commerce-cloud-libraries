'use strict';

/**
 * createSet.
 *
 * @param {*} values - values value
 * @returns {*} Result of createSet
 */
function createSet(values) {
    var map = {};
    var i;
    var list = values || [];
    for (i = 0; i < list.length; i += 1) {
        map[list[i]] = true;
    }
    return {
        has: function (value) {
            return Object.prototype.hasOwnProperty.call(map, value);
        },
        delete: function (value) {
            var existed = Object.prototype.hasOwnProperty.call(map, value);
            delete map[value];
            return existed;
        }
    };
}
module.exports = createSet;
