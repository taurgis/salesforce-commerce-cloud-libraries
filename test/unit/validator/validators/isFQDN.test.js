"use strict";

var _testFunctions = _interopRequireDefault(require("../testFunctions"));
function _interopRequireDefault(e) {return e && e.__esModule ? e : { default: e };}
describe('isFQDN', function () {
  it('should validate domain names.', function () {
    (0, _testFunctions.default)({
      validator: 'isFQDN',
      args: [],
      valid: ['google.com'],
      invalid: ['google.l33t']
    });
    (0, _testFunctions.default)({
      validator: 'isFQDN',
      args: [{
        allow_numeric_tld: true
      }],
      valid: ['google.com', 'google.l33t'],
      invalid: []
    });
  });
});
