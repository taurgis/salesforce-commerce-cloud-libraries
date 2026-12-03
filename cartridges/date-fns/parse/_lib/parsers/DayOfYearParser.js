'use strict';

var _interopRequireDefault = require('../../../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.DayOfYearParser = undefined;
var _classCallCheck2 = _interopRequireDefault(require('../../../_babel/classCallCheck'));
var _createClass2 = _interopRequireDefault(require('../../../_babel/createClass'));
var _assertThisInitialized2 = _interopRequireDefault(require('../../../_babel/assertThisInitialized'));
var _inherits2 = _interopRequireDefault(require('../../../_babel/inherits'));
var _createSuper2 = _interopRequireDefault(require('../../../_babel/createSuper'));
var _defineProperty2 = _interopRequireDefault(require('../../../_babel/defineProperty'));
var _Parser2 = require('../Parser.js');
var _constants = require('../constants.js');
var _utils = require('../utils.js');
var DayOfYearParser = /* #__PURE__ */(function (_Parser) {
    (0, _inherits2.default)(DayOfYearParser, _Parser);
    var _super = (0, _createSuper2.default)(DayOfYearParser);
    function DayOfYearParser() {
        var _this;
        (0, _classCallCheck2.default)(this, DayOfYearParser);
        var args = new Array(arguments.length);
        var _key = 0;
        while (_key < arguments.length) {
            args[_key] = arguments[_key];
            _key += 1;
        }
        _this = _super.call.apply(_super, [this].concat(args));
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'priority', 90);
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'subpriority', 1);
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'incompatibleTokens', ['Y', 'R', 'q', 'Q', 'M', 'L', 'w', 'I', 'd', 'E', 'i', 'e', 'c', 't', 'T']);
        return _this;
    }
    (0, _createClass2.default)(DayOfYearParser, [{
        key: 'parse',
        value: function parse(dateString, token, match) {
            switch (token) {
                case 'D':
                case 'DD':
                    return (0, _utils.parseNumericPattern)(_constants.numericPatterns.dayOfYear, dateString);
                case 'Do':
                    return match.ordinalNumber(dateString, {
                        unit: 'date'
                    });
                default:
                    return (0, _utils.parseNDigits)(token.length, dateString);
            }
        }
    }, {
        key: 'validate',
        value: function validate(date, value) {
            var year = date.getUTCFullYear();
            var isLeapYear = (0, _utils.isLeapYearIndex)(year);
            if (isLeapYear) {
                return value >= 1 && value <= 366;
            }
            return value >= 1 && value <= 365;
        }
    }, {
        key: 'set',
        value: function set(date, _flags, value) {
            date.setUTCMonth(0, value);
            date.setUTCHours(0, 0, 0, 0);
            return date;
        }
    }]);
    return DayOfYearParser;
}(_Parser2.Parser));
exports.DayOfYearParser = DayOfYearParser;
