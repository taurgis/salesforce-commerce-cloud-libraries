'use strict';

var _interopRequireDefault = require('../../../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.ISODayParser = undefined;
var _classCallCheck2 = _interopRequireDefault(require('../../../_babel/classCallCheck'));
var _createClass2 = _interopRequireDefault(require('../../../_babel/createClass'));
var _assertThisInitialized2 = _interopRequireDefault(require('../../../_babel/assertThisInitialized'));
var _inherits2 = _interopRequireDefault(require('../../../_babel/inherits'));
var _createSuper2 = _interopRequireDefault(require('../../../_babel/createSuper'));
var _defineProperty2 = _interopRequireDefault(require('../../../_babel/defineProperty'));
var _Parser2 = require('../Parser.js');
var _utils = require('../utils.js');
var _index = _interopRequireDefault(require('../../../_lib/setUTCISODay/index.js'));
// ISO day of week
var ISODayParser = /* #__PURE__ */(function (_Parser) {
    (0, _inherits2.default)(ISODayParser, _Parser);
    var _super = (0, _createSuper2.default)(ISODayParser);
    function ISODayParser() {
        var _this;
        (0, _classCallCheck2.default)(this, ISODayParser);
        var args = new Array(arguments.length);
        var _key = 0;
        while (_key < arguments.length) {
            args[_key] = arguments[_key];
            _key += 1;
        }
        _this = _super.call.apply(_super, [this].concat(args));
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'priority', 90);
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'incompatibleTokens', ['y', 'Y', 'u', 'q', 'Q', 'M', 'L', 'w', 'd', 'D', 'E', 'e', 'c', 't', 'T']);
        return _this;
    }
    (0, _createClass2.default)(ISODayParser, [{
        key: 'parse',
        value: function parse(dateString, token, match) {
            var valueCallback = function valueCallback(value) {
                if (value === 0) {
                    return 7;
                }
                return value;
            };
            switch (token) {
                // 2
                case 'i':
                case 'ii':
                    // 02
                    return (0, _utils.parseNDigits)(token.length, dateString);
                    // 2nd
                case 'io':
                    return match.ordinalNumber(dateString, {
                        unit: 'day'
                    });
                    // Tue
                case 'iii':
                    return (0, _utils.mapValue)(match.day(dateString, {
                        width: 'abbreviated',
                        context: 'formatting'
                    }) || match.day(dateString, {
                        width: 'short',
                        context: 'formatting'
                    }) || match.day(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    }), valueCallback);
                    // T
                case 'iiiii':
                    return (0, _utils.mapValue)(match.day(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    }), valueCallback);
                    // Tu
                case 'iiiiii':
                    return (0, _utils.mapValue)(match.day(dateString, {
                        width: 'short',
                        context: 'formatting'
                    }) || match.day(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    }), valueCallback);
                    // Tuesday
                case 'iiii':
                default:
                    return (0, _utils.mapValue)(match.day(dateString, {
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
                    }), valueCallback);
            }
        }
    }, {
        key: 'validate',
        value: function validate(_date, value) {
            return value >= 1 && value <= 7;
        }
    }, {
        key: 'set',
        value: function set(date, _flags, value) {
            date = (0, _index.default)(date, value);
            date.setUTCHours(0, 0, 0, 0);
            return date;
        }
    }]);
    return ISODayParser;
}(_Parser2.Parser));
exports.ISODayParser = ISODayParser;
