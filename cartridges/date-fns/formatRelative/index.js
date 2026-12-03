'use strict';

var _interopRequireDefault = require('../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.default = formatRelative;
var _index = require('../_lib/defaultOptions/index.js');
var _index2 = _interopRequireDefault(require('../differenceInCalendarDays/index.js'));
var _index3 = _interopRequireDefault(require('../format/index.js'));
var _index4 = _interopRequireDefault(require('../_lib/defaultLocale/index.js'));
var _index5 = _interopRequireDefault(require('../subMilliseconds/index.js'));
var _index6 = _interopRequireDefault(require('../toDate/index.js'));
var _index7 = _interopRequireDefault(require('../_lib/getTimezoneOffsetInMilliseconds/index.js'));
var _index8 = _interopRequireDefault(require('../_lib/requiredArgs/index.js'));
var _index9 = _interopRequireDefault(require('../_lib/toInteger/index.js'));
/**
 * @name formatRelative
 * @category Common Helpers
 * @summary Represent the date in words relative to the given base date.
 *
 * @description
 * Represent the date in words relative to the given base date.
 *
 * | Distance to the base date | Result                    |
 * |---------------------------|---------------------------|
 * | Previous 6 days           | last Sunday at 04:30 AM   |
 * | Last day                  | yesterday at 04:30 AM     |
 * | Same day                  | today at 04:30 AM         |
 * | Next day                  | tomorrow at 04:30 AM      |
 * | Next 6 days               | Sunday at 04:30 AM        |
 * | Other                     | 12/31/2017                |
 *
 * @param {Date|number} dirtyDate - the date to format
 * @param {Date|number} dirtyBaseDate - the date to compare with
 * @param {Object} options - an object with options.
 * @param {Locale} [options.locale=defaultLocale] - the locale object. See [Locale]{@link https://date-fns.org/docs/Locale}
 * @param {0|1|2|3|4|5|6} [options.weekStartsOn=0] - the index of the first day of the week (0 - Sunday)
 * @returns {string} the date in words
 * @throws {TypeError} 2 arguments required
 * @throws {RangeError} `date` must not be Invalid Date
 * @throws {RangeError} `baseDate` must not be Invalid Date
 * @throws {RangeError} `options.weekStartsOn` must be between 0 and 6
 * @throws {RangeError} `options.locale` must contain `localize` property
 * @throws {RangeError} `options.locale` must contain `formatLong` property
 * @throws {RangeError} `options.locale` must contain `formatRelative` property
 *
 * @example
 * // Represent the date of 6 days ago in words relative to the given base date. In this example, today is Wednesday
 * const result = formatRelative(addDays(new Date(), -6), new Date())
 * //=> "last Thursday at 12:45 AM"
 */
function formatRelative(dirtyDate, dirtyBaseDate, options) {
    var _ref; var _options$locale; var _ref2; var _ref3; var _ref4; var _options$weekStartsOn; var _options$locale2; var _options$locale2$opti; var _defaultOptions$local; var
        _defaultOptions$local2;
    (0, _index8.default)(2, arguments);
    var date = (0, _index6.default)(dirtyDate);
    var baseDate = (0, _index6.default)(dirtyBaseDate);
    var defaultOptions = (0, _index.getDefaultOptions)();
    var locale = ((function () { _ref = ((function () { _options$locale = options === null || options === undefined ? undefined : options.locale; return _options$locale; }())) !== null && _options$locale !== undefined ? _options$locale : defaultOptions.locale; return _ref; }())) !== null && _ref !== undefined ? _ref : _index4.default;
    var weekStartsOn = (0, _index9.default)(((function () { _ref2 = ((function () { _ref3 = ((function () { _ref4 = ((function () { _options$weekStartsOn = options === null || options === undefined ? undefined : options.weekStartsOn; return _options$weekStartsOn; }())) !== null && _options$weekStartsOn !== undefined ? _options$weekStartsOn : options === null || options === undefined ? undefined : ((function () { _options$locale2 = options.locale; return _options$locale2; }())) === null || _options$locale2 === undefined ? undefined : ((function () { _options$locale2$opti = _options$locale2.options; return _options$locale2$opti; }())) === null || _options$locale2$opti === undefined ? undefined : _options$locale2$opti.weekStartsOn; return _ref4; }())) !== null && _ref4 !== undefined ? _ref4 : defaultOptions.weekStartsOn; return _ref3; }())) !== null && _ref3 !== undefined ? _ref3 : ((function () { _defaultOptions$local = defaultOptions.locale; return _defaultOptions$local; }())) === null || _defaultOptions$local === undefined ? undefined : ((function () { _defaultOptions$local2 = _defaultOptions$local.options; return _defaultOptions$local2; }())) === null || _defaultOptions$local2 === undefined ? undefined : _defaultOptions$local2.weekStartsOn; return _ref2; }())) !== null && _ref2 !== undefined ? _ref2 : 0);
    if (!locale.localize) {
        throw new RangeError('locale must contain localize property');
    }
    if (!locale.formatLong) {
        throw new RangeError('locale must contain formatLong property');
    }
    if (!locale.formatRelative) {
        throw new RangeError('locale must contain formatRelative property');
    }
    var diff = (0, _index2.default)(date, baseDate);
    if (isNaN(diff)) {
        throw new RangeError('Invalid time value');
    }
    var token;
    if (diff < -6) {
        token = 'other';
    } else if (diff < -1) {
        token = 'lastWeek';
    } else if (diff < 0) {
        token = 'yesterday';
    } else if (diff < 1) {
        token = 'today';
    } else if (diff < 2) {
        token = 'tomorrow';
    } else if (diff < 7) {
        token = 'nextWeek';
    } else {
        token = 'other';
    }
    var utcDate = (0, _index5.default)(date, (0, _index7.default)(date));
    var utcBaseDate = (0, _index5.default)(baseDate, (0, _index7.default)(baseDate));
    var formatStr = locale.formatRelative(token, utcDate, utcBaseDate, {
        locale: locale,
        weekStartsOn: weekStartsOn
    });
    return (0, _index3.default)(date, formatStr, {
        locale: locale,
        weekStartsOn: weekStartsOn
    });
}
module.exports = exports.default;
