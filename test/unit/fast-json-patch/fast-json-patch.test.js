var path = require('path');

var jsonpatch = require('../../../cartridges/fast-json-patch/index');
var cartridge = path.resolve(__dirname, '../../../cartridges/fast-json-patch');

/**
 * Return loaded cartridge files relative to the fast-json-patch cartridge.
 * @returns {Array<string>} loaded module paths
 */
function loadedPatchFiles() {
    return Object.keys(require.cache)
        .filter(function (filename) {
            return filename.indexOf(cartridge) === 0;
        })
        .map(function (filename) {
            return path.relative(cartridge, filename);
        })
        .sort();
}

describe('fast-json-patch', function () {
    test('applyPatch replaces, adds, and returns the new document', function () {
        var document = { firstName: 'Albert', contactDetails: { phoneNumbers: [] } };
        var result = jsonpatch.applyPatch(document, [
            { op: 'replace', path: '/firstName', value: 'Joachim' },
            { op: 'add', path: '/lastName', value: 'Wester' },
            { op: 'add', path: '/contactDetails/phoneNumbers/0', value: { number: '555-123' } }
        ]);
        expect(result.newDocument).toEqual({
            firstName: 'Joachim',
            lastName: 'Wester',
            contactDetails: { phoneNumbers: [{ number: '555-123' }] }
        });
    });

    test('applyOperation, applyReducer, and getValueByPointer follow a pointer', function () {
        var document = { biscuits: [{ name: 'Digestive' }] };
        expect(jsonpatch.getValueByPointer(document, '/biscuits/0/name')).toBe('Digestive');
        jsonpatch.applyOperation(document, { op: 'add', path: '/biscuits/1', value: { name: 'Choco Leibniz' } });
        expect(document.biscuits.length).toBe(2);
        var reduced = [{ op: 'replace', path: '/biscuits/0/name', value: 'Hobnob' }].reduce(jsonpatch.applyReducer, document);
        expect(reduced.biscuits[0].name).toBe('Hobnob');
    });

    test('validate reports a missing path and accepts a valid patch', function () {
        expect(jsonpatch.validate([{ op: 'replace', path: '/name', value: 'Ada' }], { name: 'Albert' })).toBeUndefined();
        var error = jsonpatch.validate([{ op: 'replace', path: '/missing', value: 1 }], { name: 'Albert' });
        expect(error).toBeInstanceOf(jsonpatch.JsonPatchError);
        expect(error.name).toBe('OPERATION_PATH_UNRESOLVABLE');
    });

    test('compare and generate describe object changes', function () {
        expect(jsonpatch.compare(
            { user: { firstName: 'Albert', lastName: 'Einstein' } },
            { user: { firstName: 'Albert', lastName: 'Collins' } }
        )).toEqual([{ op: 'replace', path: '/user/lastName', value: 'Collins' }]);

        var document = { firstName: 'Joachim', lastName: 'Wester' };
        var observer = jsonpatch.observe(document);
        document.firstName = 'Albert';
        expect(jsonpatch.generate(observer)).toEqual([
            { op: 'replace', path: '/firstName', value: 'Albert' }
        ]);
        jsonpatch.unobserve(document, observer);
    });

    test('escapePathComponent and unescapePathComponent round-trip a slash', function () {
        expect(jsonpatch.escapePathComponent('a/b')).toBe('a~1b');
        expect(jsonpatch.unescapePathComponent('a~1b')).toBe('a/b');
        expect(jsonpatch.deepClone({ a: [1] })).toEqual({ a: [1] });
    });

    test('blocks prototype writes and treats inherited properties as missing', function () {
        expect(function () {
            jsonpatch.applyPatch({}, [{ op: 'add', path: '/__proto__/polluted', value: true }]);
        }).toThrow(/__proto__/);
        expect({}.polluted).toBeUndefined();
        expect(jsonpatch.getValueByPointer({}, '/toString')).toBeUndefined();
    });
});

describe('fast-json-patch laziness', function () {
    beforeEach(function () {
        jest.resetModules();
        Object.keys(require.cache).forEach(function (filename) {
            if (filename.indexOf(cartridge) === 0) {
                delete require.cache[filename];
            }
        });
    });

    test('the common path loads the entry and core only', function () {
        var patch = require('../../../cartridges/fast-json-patch/index');
        patch.applyPatch({ a: 1 }, [{ op: 'replace', path: '/a', value: 2 }]);
        patch.validate([{ op: 'add', path: '/b', value: 3 }]);
        patch.compare({ a: 1 }, { a: 2 });
        expect(loadedPatchFiles()).toEqual(['core.js', 'index.js']);
    });

    test('observe loads the duplex bundle', function () {
        var patch = require('../../../cartridges/fast-json-patch/index');
        var document = { a: 1 };
        patch.observe(document);
        expect(loadedPatchFiles()).toEqual(['core.js', 'duplex.js', 'index.js']);
    });
});
