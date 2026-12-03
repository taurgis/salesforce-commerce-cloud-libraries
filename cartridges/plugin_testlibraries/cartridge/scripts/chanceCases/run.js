'use strict';

var assertCases = require('../assertCases/run');

var groups = [
    require('./groups/g0'),
    require('./groups/g1'),
    require('./groups/g2'),
    require('./groups/g3'),
    require('./groups/hand')
];

var LEGACY_ORDER = [
    'bool',
    'falsy',
    'integer',
    'natural',
    'character',
    'float',
    'letter',
    'prime',
    'string',
    'age',
    'birthday',
    'cf',
    'first',
    'last',
    'cpf',
    'gender',
    'prefix',
    'suffix',
    'name',
    'ssn',
    'animal',
    'androidId',
    'appleToken',
    'bbpin',
    'hash',
    'wp7ANID',
    'wp8ANID2',
    'avatar',
    'email',
    'color',
    'company',
    'fbid',
    'ga',
    'hashtag',
    'ip',
    'ipv6',
    'klout',
    'profession',
    'twitter',
    'url',
    'address',
    'altitude',
    'areaCode',
    'city',
    'coordinates',
    'country',
    'depth',
    'geohash',
    'locale',
    'phone',
    'postal',
    'postcode',
    'province',
    'state',
    'zip',
    'ampm',
    'date',
    'hammertime',
    'timestamp',
    'timezone',
    'weekday',
    'cc',
    'currency',
    'currencypair',
    'dollar',
    'euro',
    'coin',
    'dice',
    'normal',
    'radio',
    'rpg',
    'weighted'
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
    return require('chance/' + name);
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
