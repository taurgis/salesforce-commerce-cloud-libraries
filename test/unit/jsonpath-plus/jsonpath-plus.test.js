var path = require('path');

var JSONPath = require('../../../cartridges/jsonpath-plus/index').JSONPath;
var cartridge = path.resolve(__dirname, '../../../cartridges/jsonpath-plus');

var store = {
    store: {
        book: [
            { category: 'reference', author: 'Nigel Rees', title: 'Sayings of the Century', price: 8.95 },
            { category: 'fiction', author: 'Evelyn Waugh', title: 'Sword of Honour', price: 12.99 },
            { category: 'fiction', author: 'Herman Melville', title: 'Moby Dick', isbn: '0-553-21311-3', price: 8.99 }
        ],
        bicycle: { color: 'red', price: 19.95 }
    }
};

/**
 * Return loaded cartridge files relative to the jsonpath-plus cartridge.
 * @returns {Array<string>} loaded module paths
 */
function loadedFiles() {
    return Object.keys(require.cache)
        .filter(function (filename) {
            return filename.indexOf(cartridge) === 0;
        })
        .map(function (filename) {
            return path.relative(cartridge, filename);
        })
        .sort();
}

describe('jsonpath-plus', function () {
    test('reads authors and prices from the store document', function () {
        expect(JSONPath({ path: '$.store.book[*].author', json: store })).toEqual([
            'Nigel Rees',
            'Evelyn Waugh',
            'Herman Melville'
        ]);
        expect(JSONPath({ path: '$..book[?(@.price < 10)].title', json: store })).toEqual([
            'Sayings of the Century',
            'Moby Dick'
        ]);
    });

    test('supports resultType, wrap, flatten, and path helpers', function () {
        expect(JSONPath({ path: '$.store.bicycle.color', json: store, wrap: false })).toBe('red');
        expect(JSONPath({ path: '$.store.book[0].title', json: store, resultType: 'path' })).toEqual([
            "$['store']['book'][0]['title']"
        ]);
        expect(JSONPath({ path: '$.store.book[0].title', json: store, resultType: 'pointer' })).toEqual([
            '/store/book/0/title'
        ]);
        expect(JSONPath.toPathArray("$.store.book[0]")).toEqual(['$', 'store', 'book', '0']);
        expect(JSONPath.toPathString(['$', 'store', 'bicycle', 'color'])).toBe("$['store']['bicycle']['color']");
        expect(JSONPath.toPointer(['$', 'store', 'bicycle', 'color'])).toBe('/store/bicycle/color');
    });

    test('safe eval blocks prototype and Function access', function () {
        expect(function () {
            JSONPath({ path: '$..[?(@.constructor)]', json: store });
        }).toThrow(/constructor/);
        expect(function () {
            JSONPath({ path: '$..[?(@.__proto__)]', json: store });
        }).toThrow(/__proto__/);
        expect(function () {
            JSONPath({ path: '$[?(@.prototype)]', json: [{ a: 1 }] });
        }).toThrow(/prototype/);
        expect(function () {
            JSONPath({ path: '$..[?(@.__defineGetter__)]', json: store });
        }).toThrow(/__defineGetter__/);
        expect(function () {
            JSONPath({ path: '$..[?(@.__lookupGetter__)]', json: store });
        }).toThrow(/__lookupGetter__/);
        expect(function () {
            JSONPath({
                path: '$[?(blocked("return 1"))]',
                json: [1],
                sandbox: { blocked: Function }
            });
        }).toThrow(/Function constructor is disabled/);
        expect(Object.prototype.jsonpathPolluted).toBeUndefined();
    });

    test('safe eval allows inherited Object.prototype methods', function () {
        expect(JSONPath({ path: '$..book[?(@.title.toString())].title', json: store })).toEqual([
            'Sayings of the Century',
            'Sword of Honour',
            'Moby Dick'
        ]);
        expect(JSONPath({ path: '$..book[?(@.title.valueOf())].title', json: store })).toEqual([
            'Sayings of the Century',
            'Sword of Honour',
            'Moby Dick'
        ]);
        expect(JSONPath({ path: '$..book[?(@.hasOwnProperty("isbn"))].title', json: store })).toEqual([
            'Moby Dick'
        ]);
        expect(JSONPath({ path: '$..book[?(@.title.toLocaleString())].title', json: store })).toEqual([
            'Sayings of the Century',
            'Sword of Honour',
            'Moby Dick'
        ]);
        expect(JSONPath({
            path: '$..book[?(@.propertyIsEnumerable("title"))].title',
            json: store
        })).toEqual([
            'Sayings of the Century',
            'Sword of Honour',
            'Moby Dick'
        ]);
        expect(JSONPath({
            path: '$[?(@.isPrototypeOf(child))]',
            json: [Object.prototype],
            sandbox: { child: {} }
        })).toEqual([Object.prototype]);
    });

    test('safe eval evaluates exponentiation', function () {
        expect(JSONPath({ path: '$..book[?(@.price ** 2 > 100)].title', json: store })).toEqual([
            'Sword of Honour'
        ]);
    });

    test('eval native throws and does not fall back', function () {
        expect(function () {
            JSONPath({ path: '$..[?(@.price)]', json: store, eval: 'native' });
        }).toThrow(/eval "native" is not available/);
    });
});

describe('jsonpath-plus laziness', function () {
    beforeEach(function () {
        jest.resetModules();
        Object.keys(require.cache).forEach(function (filename) {
            if (filename.indexOf(cartridge) === 0) {
                delete require.cache[filename];
            }
        });
    });

    test('require loads the entry and core only', function () {
        require('../../../cartridges/jsonpath-plus/index');
        expect(loadedFiles()).toEqual(['core.js', 'index.js']);
    });

    test('a plain query loads path helpers and leaves the evaluator unloaded', function () {
        var query = require('../../../cartridges/jsonpath-plus/index').JSONPath;
        query({ path: '$.store.bicycle.color', json: store });
        expect(loadedFiles()).toEqual(['core.js', 'index.js', 'path.js']);
    });

    test('a filter loads the safe evaluator and jsep', function () {
        var query = require('../../../cartridges/jsonpath-plus/index').JSONPath;
        query({ path: '$..book[?(@.price < 10)]', json: store });
        expect(loadedFiles()).toEqual(['core.js', 'index.js', 'jsep.js', 'path.js', 'safe-eval.js']);
    });
});
