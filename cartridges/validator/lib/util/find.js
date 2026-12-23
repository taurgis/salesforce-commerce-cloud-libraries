'use strict';

/**
 * find.
 *
 * @param {*} collection - collection value
 * @param {*} predicate - predicate value
 * @returns {*} Result of find
 */
function find(collection, predicate) {
    var i;
    for (i = 0; i < collection.length; i += 1) {
        if (predicate(collection[i], i, collection)) return collection[i];
    }
    return undefined;
}
module.exports = find;
