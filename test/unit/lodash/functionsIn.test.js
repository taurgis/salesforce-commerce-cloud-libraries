var assert = require('assert');
var functionsIn = require('../../../cartridges/lodash/functionsIn');
var identity = require('../../../cartridges/lodash/identity');
var noop = require('../helpers/stubs').noop;

describe('functionsIn', function () {
    it('should return own and inherited function names', function () {
        function Foo() {
            this.a = identity;
            this.b = 'b';
        }
        Foo.prototype.c = noop;

        assert.deepStrictEqual(functionsIn(new Foo()).sort(), ['a', 'c']);
    });

    it('should return an empty array for nullish values', function () {
        assert.deepStrictEqual(functionsIn(null), []);
        assert.deepStrictEqual(functionsIn(undefined), []);
    });
});
