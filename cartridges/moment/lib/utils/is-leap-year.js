'use strict';

/**
 * isLeapYear.
 * @param {*} year - year value
 * @returns {*} result
 */
function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

exports.isLeapYear = isLeapYear;
