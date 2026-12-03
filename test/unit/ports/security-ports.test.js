var assert = require('assert');

var template = require('../../../cartridges/lodash/template');
var unset = require('../../../cartridges/lodash/unset');
var omit = require('../../../cartridges/lodash/omit');
var zipObjectDeep = require('../../../cartridges/lodash/zipObjectDeep');
var set = require('../../../cartridges/lodash/set');
var trim = require('../../../cartridges/lodash/trim');
var trimEnd = require('../../../cartridges/lodash/trimEnd');
var toNumber = require('../../../cartridges/lodash/toNumber');
var parser = require('../../../cartridges/fast-xml-parser/parser');
var natural = require('../../../cartridges/chance/natural');
var addDays = require('../../../cartridges/date-fns/addDays');
var addMonths = require('../../../cartridges/date-fns/addMonths');
var differenceInDays = require('../../../cartridges/date-fns/differenceInDays');

describe('ported security fixes', function () {
    describe('lodash template', function () {
        it('should reject a variable option that is not an identifier', function () {
            assert.throws(function () {
                template('<%= a %>', { variable: 'a=1' });
            }, /Invalid `variable` option passed into `_.template`/);
        });

        it('should reject imports keys that are not identifiers', function () {
            assert.throws(function () {
                template('<%= a %>', { imports: { 'a){return 1}//': 1 } });
            }, /Invalid `imports` option passed into `_.template`/);
        });

        it('should ignore inherited keys when compiling', function () {
            var key = '){throw new Error("injected");}//';
            var objectPrototype = Object.prototype;
            Object.defineProperty(objectPrototype, key, {
                configurable: true,
                enumerable: true,
                value: 1
            });
            try {
                var compiled = template('<%= data.user %>', { variable: 'data' });
                assert.strictEqual(compiled({ user: 'ok' }), 'ok');
            } finally {
                delete objectPrototype[key];
            }
        });

        it('should not let a line separator in sourceURL escape the comment', function () {
            var compiled = template('<%= data.user %>', {
                variable: 'data',
                sourceURL: 'x\u2028throw new Error("injected")'
            });
            assert.strictEqual(compiled({ user: 'ok' }), 'ok');
        });
    });

    describe('lodash unset, omit, and set', function () {
        afterEach(function () {
            delete Object.prototype.kitePolluted;
            delete Number.prototype.kiteUnset;
        });

        it('should not delete prototype properties through unset', function () {
            var numberPrototype = Number.prototype;
            numberPrototype.kiteUnset = 1;
            assert.strictEqual(unset(0, 'constructor.prototype.kiteUnset'), false);
            assert.strictEqual(unset(0, [['constructor'], 'prototype', 'kiteUnset']), false);
            assert.strictEqual(numberPrototype.kiteUnset, 1);
        });

        it('should not delete prototype properties through an array-wrapped __proto__ path', function () {
            var object = {};
            assert.strictEqual(unset(object, [['__proto__'], 'toString']), false);
            assert.strictEqual(typeof ({}).toString, 'function');
        });

        it('should not delete prototype properties through omit', function () {
            var numberPrototype = Number.prototype;
            numberPrototype.kiteUnset = 1;
            omit(0, 'constructor.prototype.kiteUnset');
            assert.strictEqual(numberPrototype.kiteUnset, 1);
        });

        it('should not assign through constructor.prototype', function () {
            var object = {};
            set(object, 'constructor.prototype.kitePolluted', 'x');
            zipObjectDeep(['__proto__.kitePolluted'], ['x']);
            zipObjectDeep([['constructor', 'prototype', 'kitePolluted']], ['y']);
            assert.strictEqual(({}).kitePolluted, undefined);
        });

        it('should still set and unset ordinary paths', function () {
            var object = { a: { b: 1 } };
            set(object, 'a.c', 2);
            assert.strictEqual(object.a.c, 2);
            assert.strictEqual(unset(object, 'a.b'), true);
            assert.deepStrictEqual(object, { a: { c: 2 } });
        });
    });

    describe('lodash trim and toNumber', function () {
        it('should trim ordinary strings', function () {
            assert.strictEqual(trim('  ab  '), 'ab');
            assert.strictEqual(trimEnd('  ab  '), '  ab');
            assert.strictEqual(trim('-_-ab-_-', '_-'), 'ab');
            assert.strictEqual(toNumber('  3.2  '), 3.2);
        });

        it('should trim a long run of whitespace', function () {
            var spaces = new Array(20000).join(' ');
            assert.strictEqual(trim(spaces + 'a' + spaces), 'a');
            assert.strictEqual(trimEnd(spaces + 'a' + spaces), spaces + 'a');
            assert.strictEqual(toNumber(spaces + '4'), 4);
        });
    });

    describe('fast-xml-parser', function () {
        it('should not pollute Object.prototype from a tag name', function () {
            var parsed = parser.parse('<__proto__><polluted>hacked</polluted></__proto__>');
            assert.strictEqual(({}).polluted, undefined);
            assert.strictEqual(parsed['#__proto__'].polluted, 'hacked');
        });

        it('should not pollute Object.prototype from an attribute name', function () {
            var parsed = parser.parse('<item __proto__="hacked"></item>', {
                ignoreAttributes: false,
                attributeNamePrefix: ''
            });
            assert.strictEqual(({}).polluted, undefined);
            assert.notStrictEqual(parsed.item['#__proto__'], undefined);
        });

        it('should escape a CDATA terminator', function () {
            var xml = new parser.j2xParser({ cdataTagName: '__cdata' }).parse({
                note: { __cdata: 'a]]>b' }
            });
            assert.ok(xml.indexOf(']]]]><![CDATA[>') !== -1);
            assert.ok(xml.indexOf('<![CDATA[a]]>b]]>') === -1);
        });
    });

    describe('chance natural', function () {
        it('should leave out excluded double-digit values', function () {
            var i = 0;
            while (i < 200) {
                var value = natural({ min: 3, max: 20, exclude: [9, 18] });
                assert.ok(value >= 3 && value <= 20);
                assert.notStrictEqual(value, 9);
                assert.notStrictEqual(value, 18);
                i += 1;
            }
        });
    });

    describe('date-fns daylight-saving fixes', function () {
        it('should keep the time when adding zero days', function () {
            var date = new Date(2014, 8, 1, 12, 30, 15);
            assert.strictEqual(addDays(date, 0).getTime(), date.getTime());
        });

        it('should clamp the end of a short month', function () {
            var result = addMonths(new Date(2021, 0, 31, 15, 45), 1);
            assert.strictEqual(result.getFullYear(), 2021);
            assert.strictEqual(result.getMonth(), 1);
            assert.strictEqual(result.getDate(), 28);
            assert.strictEqual(result.getHours(), 15);
            assert.strictEqual(result.getMinutes(), 45);
        });

        it('should count a partial last day as zero full days', function () {
            assert.strictEqual(
                differenceInDays(new Date(2011, 6, 3, 0, 1), new Date(2011, 6, 2, 23, 59)),
                0
            );
        });
    });
});
