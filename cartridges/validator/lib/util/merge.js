'use strict';

/**
 * merge.
 *
 * @returns {*} Result of merge
 */
function merge() {
    var obj = (arguments.length > 0) && (arguments[0] !== undefined) ? arguments[0] : {};
    var defaults = arguments.length > 1 ? arguments[1] : undefined;
    if ((typeof obj !== 'object') || (obj === null)) {
        obj = {};
    }
    var forInKeys = Object.keys(defaults);
    for (var forInIndex = 0; forInIndex < forInKeys.length; forInIndex += 1) {
        var key = forInKeys[forInIndex];
        if (typeof obj[key] === 'undefined') {
            obj[key] = defaults[key];
        }
    }
    return obj;
}
module.exports = merge;
