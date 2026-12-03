'use strict';

var _interopRequireDefault = require('../../../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.SecondParser = undefined;
var _classCallCheck2 = _interopRequireDefault(require('../../../_babel/classCallCheck'));
var _createClass2 = _interopRequireDefault(require('../../../_babel/createClass'));
var _assertThisInitialized2 = _interopRequireDefault(require('../../../_babel/assertThisInitialized'));
var _inherits2 = _interopRequireDefault(require('../../../_babel/inherits'));
var _createSuper2 = _interopRequireDefault(require('../../../_babel/createSuper'));
var _defineProperty2 = _interopRequireDefault(require('../../../_babel/defineProperty'));
var _Parser2 = require('../Parser.js');
var _constants = require('../constants.js');
var _utils = require('../utils.js');
var SecondParser = /* #__PURE__ */(function (_Parser) {
    (0, _inherits2.default)(SecondParser, _Parser);
    var _super = (0, _createSuper2.default)(SecondParser);
    function SecondParser() {
        var _this;
        (0, _classCallCheck2.default)(this, SecondParser);
        var args = new Array(arguments.length);
        var _key = 0;
        while (_key < arguments.length) {
            args[_key] = arguments[_key];
            _key += 1;
        }
        _this = _super.call.apply(_super, [this].concat(args));
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'priority', 50);
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'incompatibleTokens', ['t', 'T']);
        return _this;
    }
    (0, _createClass2.default)(SecondParser, [{
        key: 'parse',
        value: function parse(dateString, token, match) {
            switch (token) {
                case 's':
                    return (0, _utils.parseNumericPattern)(_constants.numericPatterns.second, dateString);
                case 'so':
                    return match.ordinalNumber(dateString, {
                        unit: 'second'
                    });
                default:
                    return (0, _utils.parseNDigits)(token.length, dateString);
            }
        }
    }, {
        key: 'validate',
        value: function validate(_date, value) {
            return value >= 0 && value <= 59;
        }
    }, {
        key: 'set',
        value: function set(date, _flags, value) {
            date.setUTCSeconds(value, 0);
            return date;
        }
    }]);
    return SecondParser;
}(_Parser2.Parser));
exports.SecondParser = SecondParser;
