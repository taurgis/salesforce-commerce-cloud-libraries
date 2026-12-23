'use strict';

var hasOwnProp = require('./has-own-prop.js');

/**
 * isObjectEmpty.
 * @param {*} obj - obj value
 * @returns {*} result
 */
function isObjectEmpty(obj) {
    if (Object.getOwnPropertyNames) {
        return Object.getOwnPropertyNames(obj).length === 0;
    }
    var keys = Object.keys(obj);
    var i;
    for (i = 0; i < keys.length; i++) {
        if (hasOwnProp(obj, keys[i])) {
            return false;
        }
    }
    return true;
}

module.exports = isObjectEmpty;
