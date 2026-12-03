'use strict';

var assertCases = require('../assertCases/run');

var groups = [
    require('./groups/parse')
];

var LEGACY_ORDER = [
    'parseTestSimple',
    'parseTestArray',
    'parseSoap',
    'xmlFromJson',
    'numbers',
    'numbersStrict',
    'numbersBuilt'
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
 * @returns {*} the module under test
 */
function load() {
    return require('fast-xml-parser/parser');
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
