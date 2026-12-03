'use strict';

var _interopRequireDefault = require('../../../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.DayPeriodParser = undefined;
var _classCallCheck2 = _interopRequireDefault(require('../../../_babel/classCallCheck'));
var _createClass2 = _interopRequireDefault(require('../../../_babel/createClass'));
var _assertThisInitialized2 = _interopRequireDefault(require('../../../_babel/assertThisInitialized'));
var _inherits2 = _interopRequireDefault(require('../../../_babel/inherits'));
var _createSuper2 = _interopRequireDefault(require('../../../_babel/createSuper'));
var _defineProperty2 = _interopRequireDefault(require('../../../_babel/defineProperty'));
var _Parser2 = require('../Parser.js');
var _utils = require('../utils.js');
// in the morning, in the afternoon, in the evening, at night
var DayPeriodParser = /* #__PURE__ */(function (_Parser) {
    (0, _inherits2.default)(DayPeriodParser, _Parser);
    var _super = (0, _createSuper2.default)(DayPeriodParser);
    function DayPeriodParser() {
        var _this;
        (0, _classCallCheck2.default)(this, DayPeriodParser);
        var args = new Array(arguments.length);
        var _key = 0;
        while (_key < arguments.length) {
            args[_key] = arguments[_key];
            _key += 1;
        }
        _this = _super.call.apply(_super, [this].concat(args));
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'priority', 80);
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'incompatibleTokens', ['a', 'b', 't', 'T']);
        return _this;
    }
    (0, _createClass2.default)(DayPeriodParser, [{
        key: 'parse',
        value: function parse(dateString, token, match) {
            switch (token) {
                case 'B':
                case 'BB':
                case 'BBB':
                    return match.dayPeriod(dateString, {
                        width: 'abbreviated',
                        context: 'formatting'
                    }) || match.dayPeriod(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    });
                case 'BBBBB':
                    return match.dayPeriod(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    });
                case 'BBBB':
                default:
                    return match.dayPeriod(dateString, {
                        width: 'wide',
                        context: 'formatting'
                    }) || match.dayPeriod(dateString, {
                        width: 'abbreviated',
                        context: 'formatting'
                    }) || match.dayPeriod(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    });
            }
        }
    }, {
        key: 'set',
        value: function set(date, _flags, value) {
            date.setUTCHours((0, _utils.dayPeriodEnumToHours)(value), 0, 0, 0);
            return date;
        }
    }]);
    return DayPeriodParser;
}(_Parser2.Parser));
exports.DayPeriodParser = DayPeriodParser;
