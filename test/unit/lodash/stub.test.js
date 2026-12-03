var assert = require('assert');
var stubArray = require('../../../cartridges/lodash/stubArray');
var stubFalse = require('../../../cartridges/lodash/stubFalse');
var stubObject = require('../../../cartridges/lodash/stubObject');
var stubString = require('../../../cartridges/lodash/stubString');
var stubTrue = require('../../../cartridges/lodash/stubTrue');

describe('stub methods', function () {
    it('should return a new empty array', function () {
        var array = stubArray();

        assert.deepStrictEqual(array, []);
        assert.notStrictEqual(stubArray(), array);
    });

    it('should return false', function () {
        assert.strictEqual(stubFalse(), false);
    });

    it('should return a new empty object', function () {
        var object = stubObject();

        assert.deepStrictEqual(object, {});
        assert.notStrictEqual(stubObject(), object);
    });

    it('should return an empty string', function () {
        assert.strictEqual(stubString(), '');
    });

    it('should return true', function () {
        assert.strictEqual(stubTrue(), true);
    });
});
