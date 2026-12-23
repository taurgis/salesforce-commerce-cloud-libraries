'use strict';

var hasOwnProp = require('./has-own-prop.js');

/**
 * extend.
 * @param {*} a - a value
 * @param {*} b - b value
 * @returns {*} result
 */
function extend(a, b) {
    var aLocal = a;
    var keys = Object.keys(b);
    var i;
    for (i = 0; i < keys.length; i++) {
        if (hasOwnProp(b, keys[i])) {
            aLocal[keys[i]] = b[keys[i]];
        }
    }

    if (hasOwnProp(b, 'toString')) {
        aLocal.toString = b.toString;
    }

    if (hasOwnProp(b, 'valueOf')) {
        aLocal.valueOf = b.valueOf;
    }

    return aLocal;
}

module.exports = extend;
