'use strict';

var _interopRequireDefault = require('../../../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.StandAloneLocalDayParser = undefined;
var _classCallCheck2 = _interopRequireDefault(require('../../../_babel/classCallCheck'));
var _createClass2 = _interopRequireDefault(require('../../../_babel/createClass'));
var _assertThisInitialized2 = _interopRequireDefault(require('../../../_babel/assertThisInitialized'));
var _inherits2 = _interopRequireDefault(require('../../../_babel/inherits'));
var _createSuper2 = _interopRequireDefault(require('../../../_babel/createSuper'));
var _defineProperty2 = _interopRequireDefault(require('../../../_babel/defineProperty'));
var _Parser2 = require('../Parser.js');
var _utils = require('../utils.js');
var _index = _interopRequireDefault(require('../../../_lib/setUTCDay/index.js'));
// Stand-alone local day of week
var StandAloneLocalDayParser = /* #__PURE__ */(function (_Parser) {
    (0, _inherits2.default)(StandAloneLocalDayParser, _Parser);
    var _super = (0, _createSuper2.default)(StandAloneLocalDayParser);
    function StandAloneLocalDayParser() {
        var _this;
        (0, _classCallCheck2.default)(this, StandAloneLocalDayParser);
        var args = new Array(arguments.length);
        var _key = 0;
        while (_key < arguments.length) {
            args[_key] = arguments[_key];
            _key += 1;
        }
        _this = _super.call.apply(_super, [this].concat(args));
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'priority', 90);
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'incompatibleTokens', ['y', 'R', 'u', 'q', 'Q', 'M', 'L', 'I', 'd', 'D', 'E', 'i', 'e', 't', 'T']);
        return _this;
    }
    (0, _createClass2.default)(StandAloneLocalDayParser, [{
        key: 'parse',
        value: function parse(dateString, token, match, options) {
            var valueCallback = function valueCallback(value) {
                var wholeWeekDays = Math.floor((value - 1) / 7) * 7;
                return (value + options.weekStartsOn + 6) % 7 + wholeWeekDays;
            };
            switch (token) {
                // 3
                case 'c':
                case 'cc':
                    // 03
                    return (0, _utils.mapValue)((0, _utils.parseNDigits)(token.length, dateString), valueCallback);
                    // 3rd
                case 'co':
                    return (0, _utils.mapValue)(match.ordinalNumber(dateString, {
                        unit: 'day'
                    }), valueCallback);
                    // Tue
                case 'ccc':
                    return match.day(dateString, {
                        width: 'abbreviated',
                        context: 'standalone'
                    }) || match.day(dateString, {
                        width: 'short',
                        context: 'standalone'
                    }) || match.day(dateString, {
                        width: 'narrow',
                        context: 'standalone'
                    });
                    // T
                case 'ccccc':
                    return match.day(dateString, {
                        width: 'narrow',
                        context: 'standalone'
                    });
                    // Tu
                case 'cccccc':
                    return match.day(dateString, {
                        width: 'short',
                        context: 'standalone'
                    }) || match.day(dateString, {
                        width: 'narrow',
                        context: 'standalone'
                    });
                    // Tuesday
                case 'cccc':
                default:
                    return match.day(dateString, {
                        width: 'wide',
                        context: 'standalone'
                    }) || match.day(dateString, {
                        width: 'abbreviated',
                        context: 'standalone'
                    }) || match.day(dateString, {
                        width: 'short',
                        context: 'standalone'
                    }) || match.day(dateString, {
                        width: 'narrow',
                        context: 'standalone'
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
    return StandAloneLocalDayParser;
}(_Parser2.Parser));
exports.StandAloneLocalDayParser = StandAloneLocalDayParser;
