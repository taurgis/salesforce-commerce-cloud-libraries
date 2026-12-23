'use strict';

var assertCases = require('../assertCases/run');

var groups = [
    require('./groups/hand')
];

var LEGACY_ORDER = [
    'isEmail',
    'isURL',
    'isIBAN',
    'isVAT',
    'isPostalCode',
    'isCreditCard',
    'isLuhnNumber',
    'normalizeEmail'
];

/**
 * @returns {Array<Object>} every case
 */
function collect() {
    var items = [];
    var index;
    var list;
    var cursor;
    for (index = 0; index < groups.length; index += 1) {
        list = groups[index]();
        for (cursor = 0; cursor < list.length; cursor += 1) items.push(list[cursor]);
    }
    return items;
}

/**
 * @param {string} name - validator module name
 * @returns {*} the module under test
 */
function load(name) {
    return require('validator/' + name);
}

/**
 * @returns {Object} summary, legacy entries, cases, and the JSON body
 */
function run() {
    return assertCases.run(collect(), load, LEGACY_ORDER);
}

module.exports = {
    run: run
};
