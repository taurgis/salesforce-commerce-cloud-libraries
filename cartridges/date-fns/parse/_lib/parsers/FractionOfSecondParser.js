'use strict';

var _interopRequireDefault = require('../../../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.FractionOfSecondParser = undefined;
var _classCallCheck2 = _interopRequireDefault(require('../../../_babel/classCallCheck'));
var _createClass2 = _interopRequireDefault(require('../../../_babel/createClass'));
var _assertThisInitialized2 = _interopRequireDefault(require('../../../_babel/assertThisInitialized'));
var _inherits2 = _interopRequireDefault(require('../../../_babel/inherits'));
var _createSuper2 = _interopRequireDefault(require('../../../_babel/createSuper'));
var _defineProperty2 = _interopRequireDefault(require('../../../_babel/defineProperty'));
var _Parser2 = require('../Parser.js');
var _utils = require('../utils.js');
var FractionOfSecondParser = /* #__PURE__ */(function (_Parser) {
    (0, _inherits2.default)(FractionOfSecondParser, _Parser);
    var _super = (0, _createSuper2.default)(FractionOfSecondParser);
    function FractionOfSecondParser() {
        var _this;
        (0, _classCallCheck2.default)(this, FractionOfSecondParser);
        var args = new Array(arguments.length);
        var _key = 0;
        while (_key < arguments.length) {
            args[_key] = arguments[_key];
            _key += 1;
        }
        _this = _super.call.apply(_super, [this].concat(args));
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'priority', 30);
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'incompatibleTokens', ['t', 'T']);
        return _this;
    }
    (0, _createClass2.default)(FractionOfSecondParser, [{
        key: 'parse',
        value: function parse(dateString, token) {
            var valueCallback = function valueCallback(value) {
                return Math.floor(value * 10 ** (-token.length + 3));
            };
            return (0, _utils.mapValue)((0, _utils.parseNDigits)(token.length, dateString), valueCallback);
        }
    }, {
        key: 'set',
        value: function set(date, _flags, value) {
            date.setUTCMilliseconds(value);
            return date;
        }
    }]);
    return FractionOfSecondParser;
}(_Parser2.Parser));
exports.FractionOfSecondParser = FractionOfSecondParser;
