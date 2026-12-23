"use strict";

var _testFunctions = _interopRequireDefault(require("../testFunctions"));
function _interopRequireDefault(e) {return e && e.__esModule ? e : { default: e };}
describe('isISO31661Alpha3', function () {
  it('should validate ISO 3166-1 alpha 3 country codes', function () {
    // from https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3
    (0, _testFunctions.default)({
      validator: 'isISO31661Alpha3',
      valid: ['ABW', 'HND', 'KHM', 'RWA'],
      invalid: ['', 'FR', 'fR', 'GB', 'PT', 'CM', 'JP', 'PM', 'ZW', 'XXK']
    });
  });
  it('should validate user assigned ISO 3166-1 alpha 3 code if provided', function () {
    (0, _testFunctions.default)({
      validator: 'isISO31661Alpha3',
      args: [{
        userAssignedCodes: ['XXK', 'xxl']
      }],
      valid: ['BEL', 'FRA', 'GBR', 'USA', 'XXK', 'XXL'],
      invalid: ['XXA', 'GGG']
    });
  });
  it('should not validate user assigned ISO 3166-1 alpha 3 not valid code if provided', function () {
    (0, _testFunctions.default)({
      validator: 'isISO31661Alpha3',
      args: [{
        userAssignedCodes: ['', 'x', 'XX', 'XXXX']
      }],
      valid: ['FRA'],
      invalid: ['XX', 'XXXX', 'X']
    });
  });
  it('should still validate ISO 3166-1 alpha 3 country codes if the options object is empty', function () {
    (0, _testFunctions.default)({
      validator: 'isISO31661Alpha3',
      args: [{}],
      valid: ['FRA', 'USA'],
      invalid: ['XXK']
    });
  });
  it('should still validate ISO 3166-1 alpha 3 country codes if the userAssignedCodes option is empty', function () {
    (0, _testFunctions.default)({
      validator: 'isISO31661Alpha3',
      args: [{
        userAssignedCodes: []
      }],
      valid: ['FRA', 'USA'],
      invalid: ['XXK']
    });
  });
});
