"use strict";

var _assert = _interopRequireDefault(require("assert"));
var _index = _interopRequireDefault(require("./validator"));
var _isPostalCode = require("../../../cartridges/validator/isPostalCode");
var _isAlpha = require("../../../cartridges/validator/isAlpha");
var _isAlphanumeric = require("../../../cartridges/validator/isAlphanumeric");
var _isMobilePhone = require("../../../cartridges/validator/isMobilePhone");
var _isFloat = require("../../../cartridges/validator/isFloat");
var _isIBAN = require("../../../cartridges/validator/isIBAN");
var _isPassportNumber = require("../../../cartridges/validator/isPassportNumber");
var validatorPackage = require("../../../cartridges/validator/package.json");
function _interopRequireDefault(e) {return e && e.__esModule ? e : { default: e };}
describe('Exports', function () {
  it('should export isPassportNumbers\'s supported locales', function () {
    _assert.default.ok(_isPassportNumber.locales instanceof Array);
    _assert.default.ok(_index.default.passportNumberLocales instanceof Array);
  });
  it('should export validators', function () {
    _assert.default.strictEqual(typeof _index.default.isEmail, 'function');
    _assert.default.strictEqual(typeof _index.default.isAlpha, 'function');
  });
  it('should export sanitizers', function () {
    _assert.default.strictEqual(typeof _index.default.toBoolean, 'function');
    _assert.default.strictEqual(typeof _index.default.toFloat, 'function');
  });
  it('should export the version number', function () {
    _assert.default.strictEqual(_index.default.version, validatorPackage.version, 'Version number mismatch in "package.json" vs. "validator.js"');
  });
  it('should export isPostalCode\'s supported locales', function () {
    _assert.default.ok(_isPostalCode.locales instanceof Array);
    _assert.default.ok(_index.default.isPostalCodeLocales instanceof Array);
  });
  it('should export isAlpha\'s supported locales', function () {
    _assert.default.ok(_isAlpha.locales instanceof Array);
    _assert.default.ok(_index.default.isAlphaLocales instanceof Array);
  });
  it('should export isAlphanumeric\'s supported locales', function () {
    _assert.default.ok(_isAlphanumeric.locales instanceof Array);
    _assert.default.ok(_index.default.isAlphanumericLocales instanceof Array);
  });
  it('should export isMobilePhone\'s supported locales', function () {
    _assert.default.ok(_isMobilePhone.locales instanceof Array);
    _assert.default.ok(_index.default.isMobilePhoneLocales instanceof Array);
  });
  it('should export isFloat\'s supported locales', function () {
    _assert.default.ok(_isFloat.locales instanceof Array);
    _assert.default.ok(_index.default.isFloatLocales instanceof Array);
  });
  it('should export a list of country codes that implement IBAN', function () {
    _assert.default.ok(_isIBAN.locales instanceof Array);
    _assert.default.ok(_index.default.ibanLocales instanceof Array);
  });
});
