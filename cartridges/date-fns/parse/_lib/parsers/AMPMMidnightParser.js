'use strict';

var _interopRequireDefault = require('../../../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.AMPMMidnightParser = undefined;
var _classCallCheck2 = _interopRequireDefault(require('../../../_babel/classCallCheck'));
var _createClass2 = _interopRequireDefault(require('../../../_babel/createClass'));
var _assertThisInitialized2 = _interopRequireDefault(require('../../../_babel/assertThisInitialized'));
var _inherits2 = _interopRequireDefault(require('../../../_babel/inherits'));
var _createSuper2 = _interopRequireDefault(require('../../../_babel/createSuper'));
var _defineProperty2 = _interopRequireDefault(require('../../../_babel/defineProperty'));
var _Parser2 = require('../Parser.js');
var _utils = require('../utils.js');
var AMPMMidnightParser = /* #__PURE__ */(function (_Parser) {
    (0, _inherits2.default)(AMPMMidnightParser, _Parser);
    var _super = (0, _createSuper2.default)(AMPMMidnightParser);
    function AMPMMidnightParser() {
        var _this;
        (0, _classCallCheck2.default)(this, AMPMMidnightParser);
        var args = new Array(arguments.length);
        var _key = 0;
        while (_key < arguments.length) {
            args[_key] = arguments[_key];
            _key += 1;
        }
        _this = _super.call.apply(_super, [this].concat(args));
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'priority', 80);
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'incompatibleTokens', ['a', 'B', 'H', 'k', 't', 'T']);
        return _this;
    }
    (0, _createClass2.default)(AMPMMidnightParser, [{
        key: 'parse',
        value: function parse(dateString, token, match) {
            switch (token) {
                case 'b':
                case 'bb':
                case 'bbb':
                    return match.dayPeriod(dateString, {
                        width: 'abbreviated',
                        context: 'formatting'
                    }) || match.dayPeriod(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    });
                case 'bbbbb':
                    return match.dayPeriod(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    });
                case 'bbbb':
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
    return AMPMMidnightParser;
}(_Parser2.Parser));
exports.AMPMMidnightParser = AMPMMidnightParser;
