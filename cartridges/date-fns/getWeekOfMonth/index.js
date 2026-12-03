'use strict';

var _interopRequireDefault = require('../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.default = getWeekOfMonth;
var _index = require('../_lib/defaultOptions/index.js');
var _index2 = _interopRequireDefault(require('../getDate/index.js'));
var _index3 = _interopRequireDefault(require('../getDay/index.js'));
var _index4 = _interopRequireDefault(require('../startOfMonth/index.js'));
var _index5 = _interopRequireDefault(require('../_lib/requiredArgs/index.js'));
var _index6 = _interopRequireDefault(require('../_lib/toInteger/index.js'));
/**
 * @name getWeekOfMonth
 * @category Week Helpers
 * @summary Get the week of the month of the given date.
 *
 * @description
 * Get the week of the month of the given date.
 *
 * @param {Date|number} date - the given date
 * @param {Object} options - an object with options.
 * @param {Locale} [options.locale=defaultLocale] - the locale object. See [Locale]{@link https://date-fns.org/docs/Locale}
 * @param {0|1|2|3|4|5|6} [options.weekStartsOn=0] - the index of the first day of the week (0 - Sunday)
 * @returns {number} the week of month
 * @throws {TypeError} 1 argument required
 * @throws {RangeError} `options.weekStartsOn` must be between 0 and 6 inclusively
 *
 * @example
 * // Which week of the month is 9 November 2017?
 * const result = getWeekOfMonth(new Date(2017, 10, 9))
 * //=> 2
 */
function getWeekOfMonth(date, options) {
    var _ref; var _ref2; var _ref3; var _options$weekStartsOn; var _options$locale; var _options$locale$optio; var _defaultOptions$local; var
        _defaultOptions$local2;
    (0, _index5.default)(1, arguments);
    var defaultOptions = (0, _index.getDefaultOptions)();
    var weekStartsOn = (0, _index6.default)(((function () { _ref = ((function () { _ref2 = ((function () { _ref3 = ((function () { _options$weekStartsOn = options === null || options === undefined ? undefined : options.weekStartsOn; return _options$weekStartsOn; }())) !== null && _options$weekStartsOn !== undefined ? _options$weekStartsOn : options === null || options === undefined ? undefined : ((function () { _options$locale = options.locale; return _options$locale; }())) === null || _options$locale === undefined ? undefined : ((function () { _options$locale$optio = _options$locale.options; return _options$locale$optio; }())) === null || _options$locale$optio === undefined ? undefined : _options$locale$optio.weekStartsOn; return _ref3; }())) !== null && _ref3 !== undefined ? _ref3 : defaultOptions.weekStartsOn; return _ref2; }())) !== null && _ref2 !== undefined ? _ref2 : ((function () { _defaultOptions$local = defaultOptions.locale; return _defaultOptions$local; }())) === null || _defaultOptions$local === undefined ? undefined : ((function () { _defaultOptions$local2 = _defaultOptions$local.options; return _defaultOptions$local2; }())) === null || _defaultOptions$local2 === undefined ? undefined : _defaultOptions$local2.weekStartsOn; return _ref; }())) !== null && _ref !== undefined ? _ref : 0);
    if (!(weekStartsOn >= 0 && weekStartsOn <= 6)) {
        throw new RangeError('weekStartsOn must be between 0 and 6 inclusively');
    }
    var currentDayOfMonth = (0, _index2.default)(date);
    if (isNaN(currentDayOfMonth)) return NaN;
    var startWeekDay = (0, _index3.default)((0, _index4.default)(date));
    var lastDayOfFirstWeek = weekStartsOn - startWeekDay;
    if (lastDayOfFirstWeek <= 0) lastDayOfFirstWeek += 7;
    var remainingDaysAfterFirstWeek = currentDayOfMonth - lastDayOfFirstWeek;
    return Math.ceil(remainingDaysAfterFirstWeek / 7) + 1;
}
module.exports = exports.default;
