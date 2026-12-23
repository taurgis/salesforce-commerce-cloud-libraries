"use strict";

var _testFunctions = _interopRequireDefault(require("../testFunctions"));
function _interopRequireDefault(e) {return e && e.__esModule ? e : { default: e };}
describe('isBefore', function () {
  describe('should validate dates a given end date', function () {
    describe('new syntax', function () {
      (0, _testFunctions.default)({
        validator: 'isBefore',
        args: [{
          comparisonDate: '08/04/2011'
        }],
        valid: ['2010-07-02', '2010-08-04', new Date(0).toString()],
        invalid: ['08/04/2011', new Date(2011, 9, 10).toString()]
      });
      (0, _testFunctions.default)({
        validator: 'isBefore',
        args: [{
          comparisonDate: new Date(2011, 7, 4).toString()
        }],
        valid: ['2010-07-02', '2010-08-04', new Date(0).toString()],
        invalid: ['08/04/2011', new Date(2011, 9, 10).toString()]
      });
      (0, _testFunctions.default)({
        validator: 'isBefore',
        args: [{
          comparisonDate: '2011-08-03'
        }],
        valid: ['1999-12-31'],
        invalid: ['invalid date']
      });
      (0, _testFunctions.default)({
        validator: 'isBefore',
        args: [{
          comparisonDate: 'invalid date'
        }],
        invalid: ['invalid date', '1999-12-31']
      });
    });
    describe('legacy syntax', function () {
      (0, _testFunctions.default)({
        validator: 'isBefore',
        args: ['08/04/2011'],
        valid: ['2010-07-02', '2010-08-04', new Date(0).toString()],
        invalid: ['08/04/2011', new Date(2011, 9, 10).toString()]
      });
      (0, _testFunctions.default)({
        validator: 'isBefore',
        args: [new Date(2011, 7, 4).toString()],
        valid: ['2010-07-02', '2010-08-04', new Date(0).toString()],
        invalid: ['08/04/2011', new Date(2011, 9, 10).toString()]
      });
      (0, _testFunctions.default)({
        validator: 'isBefore',
        args: ['2011-08-03'],
        valid: ['1999-12-31'],
        invalid: ['invalid date']
      });
      (0, _testFunctions.default)({
        validator: 'isBefore',
        args: ['invalid date'],
        invalid: ['invalid date', '1999-12-31']
      });
    });
  });
  describe('should validate dates a default end date', function () {
    describe('new syntax', function () {
      (0, _testFunctions.default)({
        validator: 'isBefore',
        valid: ['2000-08-04', new Date(0).toString(), new Date(Date.now() - 86400000).toString()],
        invalid: ['2100-07-02', new Date(2217, 10, 10).toString()]
      });
      (0, _testFunctions.default)({
        validator: 'isBefore',
        args: undefined,
        // will fall back to the current date
        valid: ['1999-06-07']
      });
      (0, _testFunctions.default)({
        validator: 'isBefore',
        args: [],
        // will fall back to the current date
        valid: ['1999-06-07']
      });
      (0, _testFunctions.default)({
        validator: 'isBefore',
        args: [undefined],
        // will fall back to the current date
        valid: ['1999-06-07']
      });
      (0, _testFunctions.default)({
        validator: 'isBefore',
        args: [{
          comparisonDate: undefined
        }],
        // will fall back to the current date
        valid: ['1999-06-07']
      });
    });
    describe('legacy syntax', function () {
      (0, _testFunctions.default)({
        validator: 'isBefore',
        valid: ['2000-08-04', new Date(0).toString(), new Date(Date.now() - 86400000).toString()],
        invalid: ['2100-07-02', new Date(2217, 10, 10).toString()]
      });
      (0, _testFunctions.default)({
        validator: 'isBefore',
        args: undefined,
        // will fall back to the current date
        valid: ['1999-06-07']
      });
      (0, _testFunctions.default)({
        validator: 'isBefore',
        args: [],
        // will fall back to the current date
        valid: ['1999-06-07']
      });
      (0, _testFunctions.default)({
        validator: 'isBefore',
        args: [undefined],
        // will fall back to the current date
        valid: ['1999-06-07']
      });
    });
  });
  it('records the isBefore cases above', function () {
    expect(true).toBe(true);
  });
});
