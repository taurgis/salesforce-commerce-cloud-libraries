'use strict';

var _interopRequireDefault = require('../../../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.TimestampSecondsParser = undefined;
var _classCallCheck2 = _interopRequireDefault(require('../../../_babel/classCallCheck'));
var _createClass2 = _interopRequireDefault(require('../../../_babel/createClass'));
var _assertThisInitialized2 = _interopRequireDefault(require('../../../_babel/assertThisInitialized'));
var _inherits2 = _interopRequireDefault(require('../../../_babel/inherits'));
var _createSuper2 = _interopRequireDefault(require('../../../_babel/createSuper'));
var _defineProperty2 = _interopRequireDefault(require('../../../_babel/defineProperty'));
var _Parser2 = require('../Parser.js');
var _utils = require('../utils.js');
var TimestampSecondsParser = /* #__PURE__ */(function (_Parser) {
    (0, _inherits2.default)(TimestampSecondsParser, _Parser);
    var _super = (0, _createSuper2.default)(TimestampSecondsParser);
    function TimestampSecondsParser() {
        var _this;
        (0, _classCallCheck2.default)(this, TimestampSecondsParser);
        var args = new Array(arguments.length);
        var _key = 0;
        while (_key < arguments.length) {
            args[_key] = arguments[_key];
            _key += 1;
        }
        _this = _super.call.apply(_super, [this].concat(args));
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'priority', 40);
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'incompatibleTokens', '*');
        return _this;
    }
    (0, _createClass2.default)(TimestampSecondsParser, [{
        key: 'parse',
        value: function parse(dateString) {
            return (0, _utils.parseAnyDigitsSigned)(dateString);
        }
    }, {
        key: 'set',
        value: function set(_date, _flags, value) {
            return [new Date(value * 1000), {
                timestampIsSet: true
            }];
        }
    }]);
    return TimestampSecondsParser;
}(_Parser2.Parser));
exports.TimestampSecondsParser = TimestampSecondsParser;
