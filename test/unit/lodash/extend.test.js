var assert = require('assert');
var extend = require('../../../cartridges/lodash/extend');
var extendWith = require('../../../cartridges/lodash/extendWith');
var assignIn = require('../../../cartridges/lodash/assignIn');
var assignInWith = require('../../../cartridges/lodash/assignInWith');

describe('extend', function () {
    it('should be an alias of assignIn', function () {
        assert.strictEqual(extend, assignIn);
    });

    it('should assign inherited source properties', function () {
        function Foo() {
            this.a = 1;
        }
        Foo.prototype.b = 2;

        assert.deepStrictEqual(extend({ 'c': 3 }, new Foo()), { 'a': 1, 'b': 2, 'c': 3 });
    });
});

describe('extendWith', function () {
    it('should be an alias of assignInWith', function () {
        assert.strictEqual(extendWith, assignInWith);
    });

    it('should assign with a customizer', function () {
        function customizer(objValue, srcValue) {
            return objValue === undefined ? srcValue : objValue;
        }

        assert.deepStrictEqual(
            extendWith({ 'a': 1 }, { 'a': 2, 'b': 2 }, customizer),
            { 'a': 1, 'b': 2 }
        );
    });
});
