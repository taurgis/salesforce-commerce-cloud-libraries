'use strict';

/**
 * Return missing keys unless enough of them are present.
 *
 * @param {*} data - current data
 * @param {number} needCount - minimum keys that must be present
 * @param {Array} options - keys to check
 * @returns {Array} missing keys, or an empty array
 */
function missingSome(data, needCount, options) {
    var apply = require('../apply.js');
    var areMissing = apply({ missing: options }, data);
    if (options.length - areMissing.length >= needCount) {
        return [];
    }
    return areMissing;
}

module.exports = missingSome;
