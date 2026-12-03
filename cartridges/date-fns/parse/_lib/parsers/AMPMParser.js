'use strict';

var _interopRequireDefault = require('../../../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.AMPMParser = undefined;
var _classCallCheck2 = _interopRequireDefault(require('../../../_babel/classCallCheck'));
var _createClass2 = _interopRequireDefault(require('../../../_babel/createClass'));
var _assertThisInitialized2 = _interopRequireDefault(require('../../../_babel/assertThisInitialized'));
var _inherits2 = _interopRequireDefault(require('../../../_babel/inherits'));
var _createSuper2 = _interopRequireDefault(require('../../../_babel/createSuper'));
var _defineProperty2 = _interopRequireDefault(require('../../../_babel/defineProperty'));
var _Parser2 = require('../Parser.js');
var _utils = require('../utils.js');
var AMPMParser = /* #__PURE__ */(function (_Parser) {
    (0, _inherits2.default)(AMPMParser, _Parser);
    var _super = (0, _createSuper2.default)(AMPMParser);
    function AMPMParser() {
        var _this;
        (0, _classCallCheck2.default)(this, AMPMParser);
        var args = new Array(arguments.length);
        var _key = 0;
        while (_key < arguments.length) {
            args[_key] = arguments[_key];
            _key += 1;
        }
        _this = _super.call.apply(_super, [this].concat(args));
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'priority', 80);
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'incompatibleTokens', ['b', 'B', 'H', 'k', 't', 'T']);
        return _this;
    }
    (0, _createClass2.default)(AMPMParser, [{
        key: 'parse',
        value: function parse(dateString, token, match) {
            switch (token) {
                case 'a':
                case 'aa':
                case 'aaa':
                    return match.dayPeriod(dateString, {
                        width: 'abbreviated',
                        context: 'formatting'
                    }) || match.dayPeriod(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    });
                case 'aaaaa':
                    return match.dayPeriod(dateString, {
                        width: 'narrow',
                        context: 'formatting'
                    });
                case 'aaaa':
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
    return AMPMParser;
}(_Parser2.Parser));
exports.AMPMParser = AMPMParser;
