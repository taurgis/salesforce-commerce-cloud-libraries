'use strict';

var _interopRequireDefault = require('../../../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.MonthParser = undefined;
var _classCallCheck2 = _interopRequireDefault(require('../../../_babel/classCallCheck'));
var _createClass2 = _interopRequireDefault(require('../../../_babel/createClass'));
var _assertThisInitialized2 = _interopRequireDefault(require('../../../_babel/assertThisInitialized'));
var _inherits2 = _interopRequireDefault(require('../../../_babel/inherits'));
var _createSuper2 = _interopRequireDefault(require('../../../_babel/createSuper'));
var _defineProperty2 = _interopRequireDefault(require('../../../_babel/defineProperty'));
var _utils = require('../utils.js');
var _Parser2 = require('../Parser.js');
var _constants = require('../constants.js');
var MonthParser = /* #__PURE__ */(function (_Parser) {
    (0, _inherits2.default)(MonthParser, _Parser);
    var _super = (0, _createSuper2.default)(MonthParser);
    function MonthParser() {
        var _this;
        (0, _classCallCheck2.default)(this, MonthParser);
        var args = new Array(arguments.length);
        var _key = 0;
        while (_key < arguments.length) {
            args[_key] = arguments[_key];
            _key += 1;
        }
        _this = _super.call.apply(_super, [this].concat(args));
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'incompatibleTokens', ['Y', 'R', 'q', 'Q', 'L', 'w', 'I', 'D', 'i', 'e', 'c', 't', 'T']);
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'priority', 110);
        return _this;
    }
    (0, _createClass2.default)(MonthParser, [{
        key: 'parse',
        value: function parse(dateString, token, match) {
            var valueCallback = function valueCallback(value) {
                return value - 1;
            };
            switch (token) {
                // 1, 2, ..., 12
                case 'M':
                    return (0, _utils.mapValue)((0, _utils.parseNumericPattern)(_constants.numericPatterns.month, dateString), valueCallback);
                    // 01, 02, ..., 12
                case 'MM':
                    return (0, _utils.mapValue)((0, _utils.parseNDigits)(2, dateString), valueCallback);
                    // 1st, 2nd, ..., 12th
                case 'Mo':
                    return (0, _utils.mapValue)(match.ordinalNumber(dateString, {
                        unit: 'month'
                    }), valueCallback);
                    // Jan, Feb, ..., Dec
                case 'MMM':
                    return match.month(dateString, {
                        width: 'abbreviated',
                        context: 'formatting'
                    }) || match.month(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    });
                    // J, F, ..., D
                case 'MMMMM':
                    return match.month(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    });
                    // January, February, ..., December
                case 'MMMM':
                default:
                    return match.month(dateString, {
                        width: 'wide',
                        context: 'formatting'
                    }) || match.month(dateString, {
                        width: 'abbreviated',
                        context: 'formatting'
                    }) || match.month(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    });
            }
        }
    }, {
        key: 'validate',
        value: function validate(_date, value) {
            return value >= 0 && value <= 11;
        }
    }, {
        key: 'set',
        value: function set(date, _flags, value) {
            date.setUTCMonth(value, 1);
            date.setUTCHours(0, 0, 0, 0);
            return date;
        }
    }]);
    return MonthParser;
}(_Parser2.Parser));
exports.MonthParser = MonthParser;
