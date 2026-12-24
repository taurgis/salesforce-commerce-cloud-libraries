'use strict';

var assertCases = require('../assertCases/run');

var groups = [
    require('./groups/core'),
    require('./groups/plugins'),
    require('./groups/autotable'),
    require('./groups/barcodes'),
    require('./groups/compress'),
    require('./groups/output')
];

var LEGACY_ORDER = [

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
    return null;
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
