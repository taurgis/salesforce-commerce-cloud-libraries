'use strict';

/**
 * includes.
 *
 * @param {*} collection - collection value
 * @param {*} value - value value
 * @returns {*} Result of includes
 */
function includes(collection, value) {
    var i;
    if (collection == null) return false;
    if (typeof collection === 'string') return collection.indexOf(value) !== -1;
    for (i = 0; i < collection.length; i += 1) {
        if (collection[i] === value) return true;
    }
    return false;
}
module.exports = includes;
