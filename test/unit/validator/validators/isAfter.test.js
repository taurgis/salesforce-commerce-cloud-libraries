"use strict";

var _testFunctions = _interopRequireDefault(require("../testFunctions"));
function _interopRequireDefault(e) {return e && e.__esModule ? e : { default: e };}
describe('isAfter', function () {
  it('should validate dates against a start date', function () {
    (0, _testFunctions.default)({
      validator: 'isAfter',
      args: [{
        comparisonDate: '2011-08-03'
      }],
      valid: ['2011-08-04', new Date(2011, 8, 10).toString()],
      invalid: ['2010-07-02', '2011-08-03', new Date(0).toString(), 'foo']
    });
    (0, _testFunctions.default)({
      validator: 'isAfter',
      valid: ['2100-08-04', new Date(Date.now() + 86400000).toString()],
      invalid: ['2010-07-02', new Date(0).toString()]
    });
    (0, _testFunctions.default)({
      validator: 'isAfter',
      args: [{
        comparisonDate: '2011-08-03'
      }],
      valid: ['2015-09-17'],
      invalid: ['invalid date']
    });
    (0, _testFunctions.default)({
      validator: 'isAfter',
      args: [{
        comparisonDate: 'invalid date'
      }],
      invalid: ['invalid date', '2015-09-17']
    });
    (0, _testFunctions.default)({
      validator: 'isAfter',
      args: [],
      // will fall back to the current date
      valid: ['2100-08-04', new Date(Date.now() + 86400000).toString()]
    });
    (0, _testFunctions.default)({
      validator: 'isAfter',
      args: [undefined],
      // will fall back to the current date
      valid: ['2100-08-04', new Date(Date.now() + 86400000).toString()]
    });
    (0, _testFunctions.default)({
      validator: 'isAfter',
      args: [{
        comparisonDate: undefined
      }],
      // will fall back to the current date
      valid: ['2100-08-04', new Date(Date.now() + 86400000).toString()]
    });
  });
  describe('(legacy syntax)', function () {
    it('should validate dates against a start date', function () {
      (0, _testFunctions.default)({
        validator: 'isAfter',
        args: ['2011-08-03'],
        valid: ['2011-08-04', new Date(2011, 8, 10).toString()],
        invalid: ['2010-07-02', '2011-08-03', new Date(0).toString(), 'foo']
      });
      (0, _testFunctions.default)({
        validator: 'isAfter',
        valid: ['2100-08-04', new Date(Date.now() + 86400000).toString()],
        invalid: ['2010-07-02', new Date(0).toString()]
      });
      (0, _testFunctions.default)({
        validator: 'isAfter',
        args: ['2011-08-03'],
        valid: ['2015-09-17'],
        invalid: ['invalid date']
      });
      (0, _testFunctions.default)({
        validator: 'isAfter',
        args: ['invalid date'],
        invalid: ['invalid date', '2015-09-17']
      });
    });
  });
});
