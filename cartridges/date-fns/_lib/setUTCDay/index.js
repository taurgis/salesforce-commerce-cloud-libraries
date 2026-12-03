'use strict';

var _interopRequireDefault = require('../../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.default = setUTCDay;
var _index = _interopRequireDefault(require('../../toDate/index.js'));
var _index2 = _interopRequireDefault(require('../requiredArgs/index.js'));
var _index3 = _interopRequireDefault(require('../toInteger/index.js'));
var _index4 = require('../defaultOptions/index.js');
function setUTCDay(dirtyDate, dirtyDay, options) {
    var _ref; var _ref2; var _ref3; var _options$weekStartsOn; var _options$locale; var _options$locale$optio; var _defaultOptions$local; var
        _defaultOptions$local2;
    (0, _index2.default)(2, arguments);
    var defaultOptions = (0, _index4.getDefaultOptions)();
    var weekStartsOn = (0, _index3.default)(((function () { _ref = ((function () { _ref2 = ((function () { _ref3 = ((function () { _options$weekStartsOn = options === null || options === undefined ? undefined : options.weekStartsOn; return _options$weekStartsOn; }())) !== null && _options$weekStartsOn !== undefined ? _options$weekStartsOn : options === null || options === undefined ? undefined : ((function () { _options$locale = options.locale; return _options$locale; }())) === null || _options$locale === undefined ? undefined : ((function () { _options$locale$optio = _options$locale.options; return _options$locale$optio; }())) === null || _options$locale$optio === undefined ? undefined : _options$locale$optio.weekStartsOn; return _ref3; }())) !== null && _ref3 !== undefined ? _ref3 : defaultOptions.weekStartsOn; return _ref2; }())) !== null && _ref2 !== undefined ? _ref2 : ((function () { _defaultOptions$local = defaultOptions.locale; return _defaultOptions$local; }())) === null || _defaultOptions$local === undefined ? undefined : ((function () { _defaultOptions$local2 = _defaultOptions$local.options; return _defaultOptions$local2; }())) === null || _defaultOptions$local2 === undefined ? undefined : _defaultOptions$local2.weekStartsOn; return _ref; }())) !== null && _ref !== undefined ? _ref : 0);

    // Test if weekStartsOn is between 0 and 6 _and_ is not NaN
    if (!(weekStartsOn >= 0 && weekStartsOn <= 6)) {
        throw new RangeError('weekStartsOn must be between 0 and 6 inclusively');
    }
    var date = (0, _index.default)(dirtyDate);
    var day = (0, _index3.default)(dirtyDay);
    var currentDay = date.getUTCDay();
    var remainder = day % 7;
    var dayIndex = (remainder + 7) % 7;
    var diff = (dayIndex < weekStartsOn ? 7 : 0) + day - currentDay;
    date.setUTCDate(date.getUTCDate() + diff);
    return date;
}
module.exports = exports.default;
