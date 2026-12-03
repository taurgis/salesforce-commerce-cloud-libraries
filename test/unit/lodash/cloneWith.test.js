var assert = require('assert');
var cloneWith = require('../../../cartridges/lodash/cloneWith');
var cloneDeepWith = require('../../../cartridges/lodash/cloneDeepWith');

describe('cloneWith', function () {
    it('should use a customizer when it returns a value', function () {
        var object = { 'a': 1 };
        var actual = cloneWith(object, function (value) {
            if (value === object) {
                return { 'b': 2 };
            }
            return undefined;
        });

        assert.deepStrictEqual(actual, { 'b': 2 });
    });

    it('should shallow clone when the customizer returns undefined', function () {
        var objects = [{ 'a': 1 }];
        var actual = cloneWith(objects, function () {
            return undefined;
        });

        assert.deepStrictEqual(actual, objects);
        assert.strictEqual(actual[0], objects[0]);
    });
});

describe('cloneDeepWith', function () {
    it('should deep clone and let the customizer replace a nested value', function () {
        var nested = { 'b': 1 };
        var object = { 'a': nested };
        var actual = cloneDeepWith(object, function (value) {
            if (value === nested) {
                return { 'c': 2 };
            }
            return undefined;
        });

        assert.deepStrictEqual(actual, { 'a': { 'c': 2 } });
        assert.notStrictEqual(actual, object);
        assert.strictEqual(object.a, nested);
    });

    it('should deep clone when no customizer is given', function () {
        var objects = [{ 'a': 1 }];
        var actual = cloneDeepWith(objects);

        assert.deepStrictEqual(actual, objects);
        assert.notStrictEqual(actual[0], objects[0]);
    });
});
