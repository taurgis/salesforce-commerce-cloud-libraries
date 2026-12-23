"use strict";

var _assert = _interopRequireDefault(require("assert"));
var _typeOf = _interopRequireDefault(require("../../../cartridges/validator/lib/util/typeOf"));
var _assertString = _interopRequireDefault(require("../../../cartridges/validator/lib/util/assertString"));
function _interopRequireDefault(e) {return e && e.__esModule ? e : { default: e };}
/**
 * All tests that tests any utility.
 * Prevent any breaking of functionality
 */

describe('Util', function () {
  it('should validate different typeOf', function () {
    _assert.default.strictEqual((0, _typeOf.default)([]), 'array');
    _assert.default.strictEqual((0, _typeOf.default)(null), 'null');
    _assert.default.strictEqual((0, _typeOf.default)({}), 'object');
    _assert.default.strictEqual((0, _typeOf.default)(new Date()), 'date');
    _assert.default.strictEqual((0, _typeOf.default)('ezkemboi'), 'string');
    _assert.default.strictEqual((0, _typeOf.default)(String('kemboi')), 'string');
    _assert.default.strictEqual((0, _typeOf.default)(undefined), 'undefined');
    _assert.default.strictEqual((0, _typeOf.default)(2021), 'number');
    _assert.default.notStrictEqual((0, _typeOf.default)([]), 'object');
  });
});
describe('assertString', function () {
  it('Should throw an error if argument provided is an undefined', function () {
    _assert.default.throws(function () {
      (0, _assertString.default)();
    }, TypeError);
  });
  it('Should throw an error if argument provided is a null', function () {
    _assert.default.throws(function () {
      (0, _assertString.default)(null);
    }, TypeError);
  });
  it('Should throw an error if argument provided is a Boolean', function () {
    _assert.default.throws(function () {
      (0, _assertString.default)(true);
    }, TypeError);
  });
  it('Should throw an error if argument provided is a Date', function () {
    _assert.default.throws(function () {
      (0, _assertString.default)(new Date());
    }, TypeError);
  });
  it('Should throw an error if argument provided is a Number(NaN)', function () {
    _assert.default.throws(function () {
      (0, _assertString.default)(NaN);
    }, TypeError);
  });
  it('Should throw an error if argument provided is a Number', function () {
    _assert.default.throws(function () {
      (0, _assertString.default)(2024);
    }, TypeError);
  });
  it('Should throw an error if argument provided is an Object', function () {
    _assert.default.throws(function () {
      (0, _assertString.default)({});
    }, TypeError);
  });
  it('Should throw an error if argument provided is an Array', function () {
    _assert.default.throws(function () {
      (0, _assertString.default)([]);
    }, TypeError);
  });
  it('Should not throw an error if the argument is an empty string', function () {
    _assert.default.doesNotThrow(function () {
      (0, _assertString.default)('');
    });
  });
  it('Should not throw an error if the argument is a String', function () {
    _assert.default.doesNotThrow(function () {
      (0, _assertString.default)('antidisestablishmentarianism');
    });
  });
});
