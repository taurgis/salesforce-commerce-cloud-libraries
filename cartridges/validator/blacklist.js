'use strict';

var assertString = require('./lib/util/assertString');
/**
 * blacklist.
 *
 * @param {*} str - str value
 * @param {*} chars - chars value
 * @returns {*} Result of blacklist
 */
function blacklist(str, chars) {
    assertString(str);
    return str.replace(new RegExp(('[' + chars + ']+'), 'g'), '');
}
module.exports = blacklist;
