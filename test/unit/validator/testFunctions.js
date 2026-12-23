"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = test;
var _assert = _interopRequireDefault(require("assert"));
var _util = require("util");
var _index = _interopRequireDefault(require("./validator"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function stringifyArgs(argsArr) {
  return argsArr.map(arg => JSON.stringify(arg)).join(', ');
}
function test(options) {
  const args = options.args || [];
  args.unshift(null);
  if (options.error) {
    options.error.forEach(error => {
      args[0] = error;
      try {
        _assert.default.throws(() => _index.default[options.validator](...args));
      } catch (err) {
        const warning = (0, _util.format)('validator.%s(%s) passed but should error', options.validator, stringifyArgs(args));
        throw new Error(warning);
      }
    });
  }
  if (options.valid) {
    options.valid.forEach(valid => {
      args[0] = valid;
      if (_index.default[options.validator](...args) !== true) {
        const warning = (0, _util.format)('validator.%s(%s) failed but should have passed', options.validator, stringifyArgs(args));
        throw new Error(warning);
      }
    });
  }
  if (options.invalid) {
    options.invalid.forEach(invalid => {
      args[0] = invalid;
      if (_index.default[options.validator](...args) !== false) {
        const warning = (0, _util.format)('validator.%s(%s) passed but should have failed', options.validator, stringifyArgs(args));
        throw new Error(warning);
      }
    });
  }
}