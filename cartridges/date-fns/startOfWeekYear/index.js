'use strict';

var _interopRequireDefault = require('../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.default = startOfWeekYear;
var _index = _interopRequireDefault(require('../getWeekYear/index.js'));
var _index2 = _interopRequireDefault(require('../startOfWeek/index.js'));
var _index3 = _interopRequireDefault(require('../_lib/toInteger/index.js'));
var _index4 = _interopRequireDefault(require('../_lib/requiredArgs/index.js'));
var _index5 = require('../_lib/defaultOptions/index.js');
/**
 * @name startOfWeekYear
 * @category Week-Numbering Year Helpers
 * @summary Return the start of a local week-numbering year for the given date.
 *
 * @description
 * Return the start of a local week-numbering year.
 * The exact calculation depends on the values of
 * `options.weekStartsOn` (which is the index of the first day of the week)
 * and `options.firstWeekContainsDate` (which is the day of January, which is always in
 * the first week of the week-numbering year)
 *
 * Week numbering: https://en.wikipedia.org/wiki/Week#Week_numbering
 *
 * @param {Date|number} dirtyDate - the original date
 * @param {Object} options - an object with options.
 * @param {Locale} [options.locale=defaultLocale] - the locale object. See [Locale]{@link https://date-fns.org/docs/Locale}
 * @param {0|1|2|3|4|5|6} [options.weekStartsOn=0] - the index of the first day of the week (0 - Sunday)
 * @param {1|2|3|4|5|6|7} [options.firstWeekContainsDate=1] - the day of January, which is always in the first week of the year
 * @returns {Date} the start of a week-numbering year
 * @throws {TypeError} 1 argument required
 * @throws {RangeError} `options.weekStartsOn` must be between 0 and 6
 * @throws {RangeError} `options.firstWeekContainsDate` must be between 1 and 7
 *
 * @example
 * // The start of an a week-numbering year for 2 July 2005 with default settings:
 * const result = startOfWeekYear(new Date(2005, 6, 2))
 * //=> Sun Dec 26 2004 00:00:00
 *
 * @example
 * // The start of a week-numbering year for 2 July 2005
 * // if Monday is the first day of week
 * // and 4 January is always in the first week of the year:
 * const result = startOfWeekYear(new Date(2005, 6, 2), {
 *   weekStartsOn: 1,
 *   firstWeekContainsDate: 4
 * })
 * //=> Mon Jan 03 2005 00:00:00
 */
function startOfWeekYear(dirtyDate, options) {
    var _ref; var _ref2; var _ref3; var _options$firstWeekCon; var _options$locale; var _options$locale$optio; var _defaultOptions$local; var
        _defaultOptions$local2;
    (0, _index4.default)(1, arguments);
    var defaultOptions = (0, _index5.getDefaultOptions)();
    var firstWeekContainsDate = (0, _index3.default)(((function () { _ref = ((function () { _ref2 = ((function () { _ref3 = ((function () { _options$firstWeekCon = options === null || options === undefined ? undefined : options.firstWeekContainsDate; return _options$firstWeekCon; }())) !== null && _options$firstWeekCon !== undefined ? _options$firstWeekCon : options === null || options === undefined ? undefined : ((function () { _options$locale = options.locale; return _options$locale; }())) === null || _options$locale === undefined ? undefined : ((function () { _options$locale$optio = _options$locale.options; return _options$locale$optio; }())) === null || _options$locale$optio === undefined ? undefined : _options$locale$optio.firstWeekContainsDate; return _ref3; }())) !== null && _ref3 !== undefined ? _ref3 : defaultOptions.firstWeekContainsDate; return _ref2; }())) !== null && _ref2 !== undefined ? _ref2 : ((function () { _defaultOptions$local = defaultOptions.locale; return _defaultOptions$local; }())) === null || _defaultOptions$local === undefined ? undefined : ((function () { _defaultOptions$local2 = _defaultOptions$local.options; return _defaultOptions$local2; }())) === null || _defaultOptions$local2 === undefined ? undefined : _defaultOptions$local2.firstWeekContainsDate; return _ref; }())) !== null && _ref !== undefined ? _ref : 1);
    var year = (0, _index.default)(dirtyDate, options);
    var firstWeek = new Date(0);
    firstWeek.setFullYear(year, 0, firstWeekContainsDate);
    firstWeek.setHours(0, 0, 0, 0);
    var date = (0, _index2.default)(firstWeek, options);
    return date;
}
module.exports = exports.default;
