var jsonLogic = require('../../../cartridges/json-logic-js/logic');
var apply = require('../../../cartridges/json-logic-js/apply');
var tests = require('../../fixtures/json-logic/tests.json');
var ruleLikeTests = require('../../fixtures/json-logic/rule_like.json');

describe('json-logic-js', function () {
    test('apply matches the upstream fixtures', function () {
        var count = 0;
        tests.forEach(function (row) {
            if (typeof row === 'string') {
                return;
            }
            expect(apply(row[0], row[1])).toEqual(row[2]);
            count += 1;
        });
        expect(count).toBe(278);
    });

    test('rule_like matches the upstream fixtures', function () {
        var count = 0;
        ruleLikeTests.forEach(function (row) {
            if (typeof row === 'string') {
                return;
            }
            expect(jsonLogic.rule_like(row[0], row[1])).toBe(row[2]);
            count += 1;
        });
        expect(count).toBe(39);
    });

    test('reads vars, missing keys, and custom operations', function () {
        expect(jsonLogic.apply({ var: 'a.b' }, { a: { b: 2 } })).toBe(2);
        expect(jsonLogic.apply({ var: ['missing', 'fallback'] }, {})).toBe('fallback');
        expect(jsonLogic.apply({ missing: ['a', 'b'] }, { a: 1 })).toEqual(['b']);
        expect(jsonLogic.truthy([])).toBe(false);
        jsonLogic.add_operation('twice', function (n) { return n * 2; });
        expect(jsonLogic.apply({ twice: 4 })).toBe(8);
        jsonLogic.rm_operation('twice');
        expect(function () { jsonLogic.apply({ twice: 4 }); }).toThrow('Unrecognized operation twice');
    });
});
