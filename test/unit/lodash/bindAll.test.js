var assert = require('assert');
var bindAll = require('../../../cartridges/lodash/bindAll');

describe('bindAll', function () {
    it('should bind methods to the object', function () {
        var view = {
            'label': 'docs',
            'click': function () {
                return this.label;
            }
        };

        bindAll(view, 'click');
        var click = view.click;

        assert.strictEqual(click(), 'docs');
    });

    it('should accept an array of method names', function () {
        var object = {
            'a': 1,
            'b': 2,
            'foo': function () {
                return this.a;
            },
            'bar': function () {
                return this.b;
            }
        };

        bindAll(object, ['foo', 'bar']);
        var foo = object.foo;
        var bar = object.bar;

        assert.strictEqual(foo(), 1);
        assert.strictEqual(bar(), 2);
    });

    it('should accept method names as separate arguments', function () {
        var object = {
            'a': 1,
            'foo': function () {
                return this.a;
            }
        };

        bindAll(object, 'foo');
        assert.strictEqual(object.foo.call(null), 1);
    });
});
