"use strict";

var _assert = _interopRequireDefault(require("assert"));
var _typeOf = _interopRequireDefault(require("../../../cartridges/validator/lib/util/typeOf"));
var _assertString = _interopRequireDefault(require("../../../cartridges/validator/lib/util/assertString"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
/**
 * All tests that tests any utility.
 * Prevent any breaking of functionality
 */

describe('Util', () => {
  it('should validate different typeOf', () => {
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
describe('assertString', () => {
  it('Should throw an error if argument provided is an undefined', () => {
    _assert.default.throws(() => {
      (0, _assertString.default)();
    }, TypeError);
  });
  it('Should throw an error if argument provided is a null', () => {
    _assert.default.throws(() => {
      (0, _assertString.default)(null);
    }, TypeError);
  });
  it('Should throw an error if argument provided is a Boolean', () => {
    _assert.default.throws(() => {
      (0, _assertString.default)(true);
    }, TypeError);
  });
  it('Should throw an error if argument provided is a Date', () => {
    _assert.default.throws(() => {
      (0, _assertString.default)(new Date());
    }, TypeError);
  });
  it('Should throw an error if argument provided is a Number(NaN)', () => {
    _assert.default.throws(() => {
      (0, _assertString.default)(NaN);
    }, TypeError);
  });
  it('Should throw an error if argument provided is a Number', () => {
    _assert.default.throws(() => {
      (0, _assertString.default)(2024);
    }, TypeError);
  });
  it('Should throw an error if argument provided is an Object', () => {
    _assert.default.throws(() => {
      (0, _assertString.default)({});
    }, TypeError);
  });
  it('Should throw an error if argument provided is an Array', () => {
    _assert.default.throws(() => {
      (0, _assertString.default)([]);
    }, TypeError);
  });
  it('Should not throw an error if the argument is an empty string', () => {
    _assert.default.doesNotThrow(() => {
      (0, _assertString.default)('');
    });
  });
  it('Should not throw an error if the argument is a String', () => {
    _assert.default.doesNotThrow(() => {
      (0, _assertString.default)('antidisestablishmentarianism');
    });
  });
});