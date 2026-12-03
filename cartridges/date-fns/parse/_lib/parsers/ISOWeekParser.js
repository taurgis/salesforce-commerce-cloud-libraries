'use strict';

var _interopRequireDefault = require('../../../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.ISOWeekParser = undefined;
var _classCallCheck2 = _interopRequireDefault(require('../../../_babel/classCallCheck'));
var _createClass2 = _interopRequireDefault(require('../../../_babel/createClass'));
var _assertThisInitialized2 = _interopRequireDefault(require('../../../_babel/assertThisInitialized'));
var _inherits2 = _interopRequireDefault(require('../../../_babel/inherits'));
var _createSuper2 = _interopRequireDefault(require('../../../_babel/createSuper'));
var _defineProperty2 = _interopRequireDefault(require('../../../_babel/defineProperty'));
var _Parser2 = require('../Parser.js');
var _constants = require('../constants.js');
var _utils = require('../utils.js');
var _index = _interopRequireDefault(require('../../../_lib/setUTCISOWeek/index.js'));
var _index2 = _interopRequireDefault(require('../../../_lib/startOfUTCISOWeek/index.js'));
// ISO week of year
var ISOWeekParser = /* #__PURE__ */(function (_Parser) {
    (0, _inherits2.default)(ISOWeekParser, _Parser);
    var _super = (0, _createSuper2.default)(ISOWeekParser);
    function ISOWeekParser() {
        var _this;
        (0, _classCallCheck2.default)(this, ISOWeekParser);
        var args = new Array(arguments.length);
        var _key = 0;
        while (_key < arguments.length) {
            args[_key] = arguments[_key];
            _key += 1;
        }
        _this = _super.call.apply(_super, [this].concat(args));
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'priority', 100);
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'incompatibleTokens', ['y', 'Y', 'u', 'q', 'Q', 'M', 'L', 'w', 'd', 'D', 'e', 'c', 't', 'T']);
        return _this;
    }
    (0, _createClass2.default)(ISOWeekParser, [{
        key: 'parse',
        value: function parse(dateString, token, match) {
            switch (token) {
                case 'I':
                    return (0, _utils.parseNumericPattern)(_constants.numericPatterns.week, dateString);
                case 'Io':
                    return match.ordinalNumber(dateString, {
                        unit: 'week'
                    });
                default:
                    return (0, _utils.parseNDigits)(token.length, dateString);
            }
        }
    }, {
        key: 'validate',
        value: function validate(_date, value) {
            return value >= 1 && value <= 53;
        }
    }, {
        key: 'set',
        value: function set(date, _flags, value) {
            return (0, _index2.default)((0, _index.default)(date, value));
        }
    }]);
    return ISOWeekParser;
}(_Parser2.Parser));
exports.ISOWeekParser = ISOWeekParser;
