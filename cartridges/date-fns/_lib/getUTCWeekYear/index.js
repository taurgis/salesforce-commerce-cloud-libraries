'use strict';

var _interopRequireDefault = require('../../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.default = getUTCWeekYear;
var _index = _interopRequireDefault(require('../../toDate/index.js'));
var _index2 = _interopRequireDefault(require('../requiredArgs/index.js'));
var _index3 = _interopRequireDefault(require('../startOfUTCWeek/index.js'));
var _index4 = _interopRequireDefault(require('../toInteger/index.js'));
var _index5 = require('../defaultOptions/index.js');
function getUTCWeekYear(dirtyDate, options) {
    var _ref; var _ref2; var _ref3; var _options$firstWeekCon; var _options$locale; var _options$locale$optio; var _defaultOptions$local; var
        _defaultOptions$local2;
    (0, _index2.default)(1, arguments);
    var date = (0, _index.default)(dirtyDate);
    var year = date.getUTCFullYear();
    var defaultOptions = (0, _index5.getDefaultOptions)();
    var firstWeekContainsDate = (0, _index4.default)(((function () { _ref = ((function () { _ref2 = ((function () { _ref3 = ((function () { _options$firstWeekCon = options === null || options === undefined ? undefined : options.firstWeekContainsDate; return _options$firstWeekCon; }())) !== null && _options$firstWeekCon !== undefined ? _options$firstWeekCon : options === null || options === undefined ? undefined : ((function () { _options$locale = options.locale; return _options$locale; }())) === null || _options$locale === undefined ? undefined : ((function () { _options$locale$optio = _options$locale.options; return _options$locale$optio; }())) === null || _options$locale$optio === undefined ? undefined : _options$locale$optio.firstWeekContainsDate; return _ref3; }())) !== null && _ref3 !== undefined ? _ref3 : defaultOptions.firstWeekContainsDate; return _ref2; }())) !== null && _ref2 !== undefined ? _ref2 : ((function () { _defaultOptions$local = defaultOptions.locale; return _defaultOptions$local; }())) === null || _defaultOptions$local === undefined ? undefined : ((function () { _defaultOptions$local2 = _defaultOptions$local.options; return _defaultOptions$local2; }())) === null || _defaultOptions$local2 === undefined ? undefined : _defaultOptions$local2.firstWeekContainsDate; return _ref; }())) !== null && _ref !== undefined ? _ref : 1);

    // Test if weekStartsOn is between 1 and 7 _and_ is not NaN
    if (!(firstWeekContainsDate >= 1 && firstWeekContainsDate <= 7)) {
        throw new RangeError('firstWeekContainsDate must be between 1 and 7 inclusively');
    }
    var firstWeekOfNextYear = new Date(0);
    firstWeekOfNextYear.setUTCFullYear(year + 1, 0, firstWeekContainsDate);
    firstWeekOfNextYear.setUTCHours(0, 0, 0, 0);
    var startOfNextYear = (0, _index3.default)(firstWeekOfNextYear, options);
    var firstWeekOfThisYear = new Date(0);
    firstWeekOfThisYear.setUTCFullYear(year, 0, firstWeekContainsDate);
    firstWeekOfThisYear.setUTCHours(0, 0, 0, 0);
    var startOfThisYear = (0, _index3.default)(firstWeekOfThisYear, options);
    if (date.getTime() >= startOfNextYear.getTime()) {
        return year + 1;
    } if (date.getTime() >= startOfThisYear.getTime()) {
        return year;
    }
    return year - 1;
}
module.exports = exports.default;
