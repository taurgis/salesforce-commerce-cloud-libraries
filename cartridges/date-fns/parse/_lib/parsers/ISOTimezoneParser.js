'use strict';

var _interopRequireDefault = require('../../../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.ISOTimezoneParser = undefined;
var _classCallCheck2 = _interopRequireDefault(require('../../../_babel/classCallCheck'));
var _createClass2 = _interopRequireDefault(require('../../../_babel/createClass'));
var _assertThisInitialized2 = _interopRequireDefault(require('../../../_babel/assertThisInitialized'));
var _inherits2 = _interopRequireDefault(require('../../../_babel/inherits'));
var _createSuper2 = _interopRequireDefault(require('../../../_babel/createSuper'));
var _defineProperty2 = _interopRequireDefault(require('../../../_babel/defineProperty'));
var _Parser2 = require('../Parser.js');
var _constants = require('../constants.js');
var _utils = require('../utils.js');
// Timezone (ISO-8601)
var ISOTimezoneParser = /* #__PURE__ */(function (_Parser) {
    (0, _inherits2.default)(ISOTimezoneParser, _Parser);
    var _super = (0, _createSuper2.default)(ISOTimezoneParser);
    function ISOTimezoneParser() {
        var _this;
        (0, _classCallCheck2.default)(this, ISOTimezoneParser);
        var args = new Array(arguments.length);
        var _key = 0;
        while (_key < arguments.length) {
            args[_key] = arguments[_key];
            _key += 1;
        }
        _this = _super.call.apply(_super, [this].concat(args));
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'priority', 10);
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'incompatibleTokens', ['t', 'T', 'X']);
        return _this;
    }
    (0, _createClass2.default)(ISOTimezoneParser, [{
        key: 'parse',
        value: function parse(dateString, token) {
            switch (token) {
                case 'x':
                    return (0, _utils.parseTimezonePattern)(_constants.timezonePatterns.basicOptionalMinutes, dateString);
                case 'xx':
                    return (0, _utils.parseTimezonePattern)(_constants.timezonePatterns.basic, dateString);
                case 'xxxx':
                    return (0, _utils.parseTimezonePattern)(_constants.timezonePatterns.basicOptionalSeconds, dateString);
                case 'xxxxx':
                    return (0, _utils.parseTimezonePattern)(_constants.timezonePatterns.extendedOptionalSeconds, dateString);
                case 'xxx':
                default:
                    return (0, _utils.parseTimezonePattern)(_constants.timezonePatterns.extended, dateString);
            }
        }
    }, {
        key: 'set',
        value: function set(date, flags, value) {
            if (flags.timestampIsSet) {
                return date;
            }
            return new Date(date.getTime() - value);
        }
    }]);
    return ISOTimezoneParser;
}(_Parser2.Parser));
exports.ISOTimezoneParser = ISOTimezoneParser;
