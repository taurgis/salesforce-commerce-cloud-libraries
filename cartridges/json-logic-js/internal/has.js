'use strict';

/**
 * Return true when the object owns the key.
 * @param {Object} object - object to inspect
 * @param {string} key - property name
 * @returns {boolean} true when the key is owned
  */
function has(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
}

module.exports = has;
