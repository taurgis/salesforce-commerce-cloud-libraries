'use strict';

var assertString = require('./lib/util/assertString');
/**
 * toDate.
 *
 * @param {*} date - date value
 * @returns {*} Result of toDate
 */
function toDate(date) {
    var dateValue = date;
    assertString(dateValue);
    dateValue = Date.parse(dateValue);
    return !isNaN(dateValue) ? new Date(dateValue) : null;
}
module.exports = toDate;
