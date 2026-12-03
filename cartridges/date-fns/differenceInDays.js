'use strict';

var toDate = require('./toDate');
var differenceInCalendarDays = require('./differenceInCalendarDays');

/**
 * Compare local calendar fields. compareAsc uses getTime, so a local time in
 * the repeated hour when daylight saving ends compares equal to the other
 * instant and the full-day count is off by one.
 * @param {Date} dateLeft - The first date.
 * @param {Date} dateRight - The second date.
 * @returns {number} -1, 1, 0, or NaN.
 */
function compareLocalAsc(dateLeft, dateRight) {
    var diff = dateLeft.getFullYear() - dateRight.getFullYear()
        || dateLeft.getMonth() - dateRight.getMonth()
        || dateLeft.getDate() - dateRight.getDate()
        || dateLeft.getHours() - dateRight.getHours()
        || dateLeft.getMinutes() - dateRight.getMinutes()
        || dateLeft.getSeconds() - dateRight.getSeconds()
        || dateLeft.getMilliseconds() - dateRight.getMilliseconds();

    if (diff < 0) {
        return -1;
    }
    if (diff > 0) {
        return 1;
    }
    return diff;
}

/**
 * @name differenceInDays
 * @category Day Helpers
 * @summary Get the number of full days between the given dates.
 *
 * @description
 * Get the number of full day periods between the given dates.
 *
 * ### v2.0.0 breaking changes:
 *
 * - [Changes that are common for the whole library](https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#Common-Changes).
 *
 * @param {Date|number} dirtyDateLeft - the later date
 * @param {Date|number} dirtyDateRight - the earlier date
 * @returns {number} the number of full days
 * @throws {TypeError} 2 arguments required
 *
 * @example
 * // How many full days are between
 * // 2 July 2011 23:00:00 and 2 July 2012 00:00:00?
 * var result = differenceInDays(
 *   new Date(2012, 6, 2, 0, 0),
 *   new Date(2011, 6, 2, 23, 0)
 * )
 * //=> 365
 * // How many days are between
 * // 2 July 2011 23:59:00 and 3 July 2011 00:01:00?
 * var result = differenceInDays(
 *   new Date(2011, 6, 3, 0, 1),
 *   new Date(2011, 6, 2, 23, 59)
 * )
 * //=> 0
 */
module.exports = function differenceInDays(dirtyDateLeft, dirtyDateRight) {
    if (arguments.length < 2) {
        throw new TypeError(
            '2 arguments required, but only ' + arguments.length + ' present'
        );
    }

    var dateLeft = toDate(dirtyDateLeft);
    var dateRight = toDate(dirtyDateRight);

    var sign = compareLocalAsc(dateLeft, dateRight);
    var difference = Math.abs(differenceInCalendarDays(dateLeft, dateRight));

    dateLeft.setDate(dateLeft.getDate() - sign * difference);

    // Math.abs(diff in full days - diff in calendar days) === 1 if last calendar day is not full
    // If so, result must be decreased by 1 in absolute value
    var isLastDayNotFull = Number(compareLocalAsc(dateLeft, dateRight) === -sign);
    var result = sign * (difference - isLastDayNotFull);
    // Prevent negative zero
    return result === 0 ? 0 : result;
};
