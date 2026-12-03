'use strict';

var assertCases = require('../assertCases/run');

var groups = [
    require('./groups/g0'),
    require('./groups/g1'),
    require('./groups/g2'),
    require('./groups/g3'),
    require('./groups/g4'),
    require('./groups/g5'),
    require('./groups/g6'),
    require('./groups/g7'),
    require('./groups/g8'),
    require('./groups/g9')
];

var LEGACY_ORDER = [
    'add',
    'adjust',
    'all',
    'allPass',
    'always',
    'and',
    'any',
    'ap',
    'aperture',
    'append',
    'apply',
    'ascend',
    'assoc',
    'both',
    'chain',
    'clamp',
    'complement',
    'compose',
    'concat',
    'cond',
    'construct',
    'contains',
    'countBy',
    'defaultTo',
    'disscoPath',
    'divide',
    'drop',
    'either',
    'empty',
    'endsWith',
    'eqProps',
    'evolve',
    'findIndexBy',
    'findLast',
    'flatten',
    'fromPairs',
    'groupBy',
    'gte',
    'hasPath',
    'hasPathProfile',
    'identical',
    'ifElse',
    'includes',
    'indexOf',
    'insertAll',
    'intersperse',
    'isEmpty',
    'keys',
    'lens',
    'map',
    'max',
    'mean',
    'medium',
    'merge',
    'mergeDeepLeft',
    'modulo',
    'nth',
    'of',
    'omit',
    'over',
    'pair',
    'path',
    'paths',
    'pick',
    'pipe',
    'pluck',
    'product',
    'project',
    'range',
    'reduce',
    'reject',
    'remove',
    'reverse',
    'set',
    'slice',
    'split',
    'startsWith',
    'symmetricDifference',
    'tail',
    'take',
    'test',
    'thunkify',
    'toLower',
    'toPairs',
    'transpose',
    'trim',
    'tryCatch',
    'type',
    'unapply',
    'union',
    'unionWith',
    'unnest',
    'until',
    'values',
    'where',
    'without'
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
 * @param {string} name - case name
 * @returns {*} the module under test
 */
function load(name) {
    return require('ramda/' + name);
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
