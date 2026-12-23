'use strict';

var toInt = require('./to-int.js');

// compare two arrays, return the number of differences
/**
 * compareArrays.
 * @param {*} array1 - array1 value
 * @param {*} array2 - array2 value
 * @param {*} dontConvert - dontConvert value
 * @returns {*} result
 */
function compareArrays(array1, array2, dontConvert) {
    var len = Math.min(array1.length, array2.length);
    var lengthDiff = Math.abs(array1.length - array2.length);
    var diffs = 0;
    var i;
    for (i = 0; i < len; i++) {
        if (
            (dontConvert && array1[i] !== array2[i])
            || (!dontConvert && toInt(array1[i]) !== toInt(array2[i]))
        ) {
            diffs++;
        }
    }
    return diffs + lengthDiff;
}

module.exports = compareArrays;
