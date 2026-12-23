'use strict';

/**
 * map.
 * @param {*} arr - arr value
 * @param {*} fn - fn value
 * @returns {*} result
 */
function map(arr, fn) {
    var res = [];
    var i;
    var arrLen = arr.length;
    for (i = 0; i < arrLen; ++i) {
        res.push(fn(arr[i], i));
    }
    return res;
}

module.exports = map;
