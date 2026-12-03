'use strict';

var _interopRequireDefault = require('../../../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.EraParser = undefined;
var _classCallCheck2 = _interopRequireDefault(require('../../../_babel/classCallCheck'));
var _createClass2 = _interopRequireDefault(require('../../../_babel/createClass'));
var _assertThisInitialized2 = _interopRequireDefault(require('../../../_babel/assertThisInitialized'));
var _inherits2 = _interopRequireDefault(require('../../../_babel/inherits'));
var _createSuper2 = _interopRequireDefault(require('../../../_babel/createSuper'));
var _defineProperty2 = _interopRequireDefault(require('../../../_babel/defineProperty'));
var _Parser2 = require('../Parser.js');
var EraParser = /* #__PURE__ */(function (_Parser) {
    (0, _inherits2.default)(EraParser, _Parser);
    var _super = (0, _createSuper2.default)(EraParser);
    function EraParser() {
        var _this;
        (0, _classCallCheck2.default)(this, EraParser);
        var args = new Array(arguments.length);
        var _key = 0;
        while (_key < arguments.length) {
            args[_key] = arguments[_key];
            _key += 1;
        }
        _this = _super.call.apply(_super, [this].concat(args));
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'priority', 140);
        (0, _defineProperty2.default)((0, _assertThisInitialized2.default)(_this), 'incompatibleTokens', ['R', 'u', 't', 'T']);
        return _this;
    }
    (0, _createClass2.default)(EraParser, [{
        key: 'parse',
        value: function parse(dateString, token, match) {
            switch (token) {
                // AD, BC
                case 'G':
                case 'GG':
                case 'GGG':
                    return match.era(dateString, {
                        width: 'abbreviated'
                    }) || match.era(dateString, {
                        width: 'narrow'
                    });
                    // A, B
                case 'GGGGG':
                    return match.era(dateString, {
                        width: 'narrow'
                    });
                    // Anno Domini, Before Christ
                case 'GGGG':
                default:
                    return match.era(dateString, {
                        width: 'wide'
                    }) || match.era(dateString, {
                        width: 'abbreviated'
                    }) || match.era(dateString, {
                        width: 'narrow'
                    });
            }
        }
    }, {
        key: 'set',
        value: function set(date, flags, value) {
            flags.era = value;
            date.setUTCFullYear(value, 0, 1);
            date.setUTCHours(0, 0, 0, 0);
            return date;
        }
    }]);
    return EraParser;
}(_Parser2.Parser));
exports.EraParser = EraParser;
