'use strict';

var toInteger = require('./_lib/toInteger/index');
var toDate = require('./toDate');

/**
 * @name addMonths
 * @category Month Helpers
 * @summary Add the specified number of months to the given date.
 *
 * @description
 * Add the specified number of months to the given date.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|number} dirtyDate - the date to be changed
 * @param {number} dirtyAmount - the amount of months to be added
 * @returns {Date} the new date with the months added
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // Add 5 months to 1 September 2014:
 * var result = addMonths(new Date(2014, 8, 1), 5)
 * //=> Sun Feb 01 2015 00:00:00
 */
module.exports = function addMonths(dirtyDate, dirtyAmount) {
    if (arguments.length < 2) {
        throw new TypeError(
            '2 arguments required, but only ' + arguments.length + ' present'
        );
    }

    var date = toDate(dirtyDate);
    var amount = toInteger(dirtyAmount);
    if (isNaN(amount)) {
        return new Date(NaN);
    }
    // Adding zero months still runs setMonth, which can move a time that falls
    // in the repeated hour at the end of daylight saving time.
    if (!amount) {
        return date;
    }
    var dayOfMonth = date.getDate();

    // Date accepts out-of-range months and days. new Date(2020, 13, 31) is
    // 3 Mar 2021, not the end of February. Step to the month after the
    // desired one and use day 0 to land on the last day of the desired month.
    var endOfDesiredMonth = new Date(date.getTime());
    endOfDesiredMonth.setMonth(date.getMonth() + amount + 1, 0);
    var daysInMonth = endOfDesiredMonth.getDate();
    if (dayOfMonth >= daysInMonth) {
        return endOfDesiredMonth;
    }
    // setMonth on `date` keeps the original time. endOfDesiredMonth may have
    // lost an hour when the last day of the month is a daylight-saving change.
    date.setFullYear(
        endOfDesiredMonth.getFullYear(),
        endOfDesiredMonth.getMonth(),
        dayOfMonth
    );
    return date;
};
