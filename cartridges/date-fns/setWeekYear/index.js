'use strict';

var _interopRequireDefault = require('../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.default = setWeekYear;
var _index = _interopRequireDefault(require('../differenceInCalendarDays/index.js'));
var _index2 = _interopRequireDefault(require('../startOfWeekYear/index.js'));
var _index3 = _interopRequireDefault(require('../toDate/index.js'));
var _index4 = _interopRequireDefault(require('../_lib/toInteger/index.js'));
var _index5 = _interopRequireDefault(require('../_lib/requiredArgs/index.js'));
var _index6 = require('../_lib/defaultOptions/index.js');
/**
 * @name setWeekYear
 * @category Week-Numbering Year Helpers
 * @summary Set the local week-numbering year to the given date.
 *
 * @description
 * Set the local week-numbering year to the given date,
 * saving the week number and the weekday number.
 * The exact calculation depends on the values of
 * `options.weekStartsOn` (which is the index of the first day of the week)
 * and `options.firstWeekContainsDate` (which is the day of January, which is always in
 * the first week of the week-numbering year)
 *
 * Week numbering: https://en.wikipedia.org/wiki/Week#Week_numbering
 *
 * @param {Date|number} dirtyDate - the date to be changed
 * @param {number} dirtyWeekYear - the local week-numbering year of the new date
 * @param {Object} options - an object with options.
 * @param {Locale} [options.locale=defaultLocale] - the locale object. See [Locale]{@link https://date-fns.org/docs/Locale}
 * @param {0|1|2|3|4|5|6} [options.weekStartsOn=0] - the index of the first day of the week (0 - Sunday)
 * @param {1|2|3|4|5|6|7} [options.firstWeekContainsDate=1] - the day of January, which is always in the first week of the year
 * @returns {Date} the new date with the local week-numbering year set
 * @throws {TypeError} 2 arguments required
 * @throws {RangeError} `options.weekStartsOn` must be between 0 and 6
 * @throws {RangeError} `options.firstWeekContainsDate` must be between 1 and 7
 *
 * @example
 * // Set the local week-numbering year 2004 to 2 January 2010 with default options:
 * const result = setWeekYear(new Date(2010, 0, 2), 2004)
 * //=> Sat Jan 03 2004 00:00:00
 *
 * @example
 * // Set the local week-numbering year 2004 to 2 January 2010,
 * // if Monday is the first day of week
 * // and 4 January is always in the first week of the year:
 * const result = setWeekYear(new Date(2010, 0, 2), 2004, {
 *   weekStartsOn: 1,
 *   firstWeekContainsDate: 4
 * })
 * //=> Sat Jan 01 2005 00:00:00
 */
function setWeekYear(dirtyDate, dirtyWeekYear, options) {
    var _ref; var _ref2; var _ref3; var _options$firstWeekCon; var _options$locale; var _options$locale$optio; var _defaultOptions$local; var
        _defaultOptions$local2;
    (0, _index5.default)(2, arguments);
    var defaultOptions = (0, _index6.getDefaultOptions)();
    var firstWeekContainsDate = (0, _index4.default)(((function () { _ref = ((function () { _ref2 = ((function () { _ref3 = ((function () { _options$firstWeekCon = options === null || options === undefined ? undefined : options.firstWeekContainsDate; return _options$firstWeekCon; }())) !== null && _options$firstWeekCon !== undefined ? _options$firstWeekCon : options === null || options === undefined ? undefined : ((function () { _options$locale = options.locale; return _options$locale; }())) === null || _options$locale === undefined ? undefined : ((function () { _options$locale$optio = _options$locale.options; return _options$locale$optio; }())) === null || _options$locale$optio === undefined ? undefined : _options$locale$optio.firstWeekContainsDate; return _ref3; }())) !== null && _ref3 !== undefined ? _ref3 : defaultOptions.firstWeekContainsDate; return _ref2; }())) !== null && _ref2 !== undefined ? _ref2 : ((function () { _defaultOptions$local = defaultOptions.locale; return _defaultOptions$local; }())) === null || _defaultOptions$local === undefined ? undefined : ((function () { _defaultOptions$local2 = _defaultOptions$local.options; return _defaultOptions$local2; }())) === null || _defaultOptions$local2 === undefined ? undefined : _defaultOptions$local2.firstWeekContainsDate; return _ref; }())) !== null && _ref !== undefined ? _ref : 1);
    var date = (0, _index3.default)(dirtyDate);
    var weekYear = (0, _index4.default)(dirtyWeekYear);
    var diff = (0, _index.default)(date, (0, _index2.default)(date, options));
    var firstWeek = new Date(0);
    firstWeek.setFullYear(weekYear, 0, firstWeekContainsDate);
    firstWeek.setHours(0, 0, 0, 0);
    date = (0, _index2.default)(firstWeek, options);
    date.setDate(date.getDate() + diff);
    return date;
}
module.exports = exports.default;
