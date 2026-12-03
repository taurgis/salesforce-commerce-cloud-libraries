'use strict';

var _interopRequireDefault = require('../../../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.DayParser = undefined;
var _classCallCheck2 = _interopRequireDefault(require('../../../_babel/classCallCheck'));
var _createClass2 = _interopRequireDefault(require('../../../_babel/createClass'));
var _assertThisInitialized2 = _interopRequireDefault(require('../../../_babel/assertThisInitialized'));
var _inherits2 = _interopRequireDefault(require('../../../_babel/inherits'));
var _createSuper2 = _interopRequireDefault(require('../../../_babel/createSuper'));
var _defineProperty2 = _interopRequireDefault(require('../../../_babel/defineProperty'));
var _Parser2 = require('../Parser.js');
var _index = _interopRequireDefault(require('../../../_lib/setUTCDay/index.js'));
// Day of week
var DayParser = /* #__PURE__ */(function (_Parser) {
    (0, _inherits2.default)(DayParser, _Parser);
    var _super = (0, _createSuper2.default)(DayParser);
    function DayParser() {
        var _this;
        (0, _classCallCheck2.default)(this, DayParser);
        var args = new Array(arguments.length);
        var _key = 0;
        while (_key < arguments.length) {
            args[_key] = arguments[_key];
            _key += 1;
        }
        _this = _super.call.apply(_super, [this].concat(args));
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'priority', 90);
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'incompatibleTokens', ['D', 'i', 'e', 'c', 't', 'T']);
        return _this;
    }
    (0, _createClass2.default)(DayParser, [{
        key: 'parse',
        value: function parse(dateString, token, match) {
            switch (token) {
                // Tue
                case 'E':
                case 'EE':
                case 'EEE':
                    return match.day(dateString, {
                        width: 'abbreviated',
                        context: 'formatting'
                    }) || match.day(dateString, {
                        width: 'short',
                        context: 'formatting'
                    }) || match.day(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    });
                    // T
                case 'EEEEE':
                    return match.day(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    });
                    // Tu
                case 'EEEEEE':
                    return match.day(dateString, {
                        width: 'short',
                        context: 'formatting'
                    }) || match.day(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    });
                    // Tuesday
                case 'EEEE':
                default:
                    return match.day(dateString, {
                        width: 'wide',
                        context: 'formatting'
                    }) || match.day(dateString, {
                        width: 'abbreviated',
                        context: 'formatting'
                    }) || match.day(dateString, {
                        width: 'short',
                        context: 'formatting'
                    }) || match.day(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    });
            }
        }
    }, {
        key: 'validate',
        value: function validate(_date, value) {
            return value >= 0 && value <= 6;
        }
    }, {
        key: 'set',
        value: function set(date, _flags, value, options) {
            date = (0, _index.default)(date, value, options);
            date.setUTCHours(0, 0, 0, 0);
            return date;
        }
    }]);
    return DayParser;
}(_Parser2.Parser));
exports.DayParser = DayParser;
