'use strict';

var store = {
    store: {
        book: [
            {
                category: 'reference', author: 'Nigel Rees', title: 'Sayings of the Century', price: 8.95
            },
            {
                category: 'fiction', author: 'Evelyn Waugh', title: 'Sword of Honour', price: 12.99
            },
            {
                category: 'fiction', author: 'Herman Melville', title: 'Moby Dick', isbn: '0-553-21311-3', price: 8.99
            },
            {
                category: 'fiction', author: 'J. R. R. Tolkien', title: 'The Lord of the Rings', isbn: '0-395-19395-8', price: 22.99
            }
        ],
        bicycle: { color: 'red', price: 19.95 }
    }
};

var nested = {
    name: 'root',
    children: [
        { name: 'child1', children: [{ name: 'child1_1' }, { name: 'child1_2' }] },
        { name: 'child2', children: [{ name: 'child2_1' }] }
    ]
};

/**
 * Build a query case.
 * @param {string} name - case name
 * @param {string} label - description
 * @param {string} input - path
 * @param {Function} run - query runner
 * @param {*} expected - expected value
 * @param {string} [legacy] - legacy summary key
 * @returns {Object} case
 */
function queryCase(name, label, input, run, expected, legacy) {
    var item = {
        name: name,
        label: label,
        input: input,
        run: run,
        expected: function () { return expected; }
    };
    if (legacy) item.legacy = legacy;
    return item;
}

/**
 * JSONPath checks used by catalog scripts.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        queryCase('authors', 'reads every book author', '$..author', function (JSONPath) {
            return JSONPath({ path: '$..author', json: store });
        }, ['Nigel Rees', 'Evelyn Waugh', 'Herman Melville', 'J. R. R. Tolkien'], 'authors'),
        queryCase('cheapBooks', 'filters books cheaper than 10', '$..book[?(@.price<10)]', function (JSONPath) {
            return JSONPath({ path: '$..book[?(@.price<10)].title', json: store });
        }, ['Sayings of the Century', 'Moby Dick'], 'cheapBooks'),
        queryCase('bicycleColor', 'reads the bicycle color', '$.store.bicycle.color', function (JSONPath) {
            return JSONPath({ path: '$.store.bicycle.color', json: store, wrap: false });
        }, 'red', 'bicycleColor'),
        queryCase('root', 'returns the root document', '$', function (JSONPath) {
            return JSONPath({ path: '$', json: { a: 1 }, wrap: false });
        }, { a: 1 }),
        queryCase('child', 'reads a child property', '$.store.bicycle.price', function (JSONPath) {
            return JSONPath({ path: '$.store.bicycle.price', json: store, wrap: false });
        }, 19.95),
        queryCase('index', 'reads an array index', '$.store.book[1].author', function (JSONPath) {
            return JSONPath({ path: '$.store.book[1].author', json: store, wrap: false });
        }, 'Evelyn Waugh'),
        queryCase('lastIndex', 'reads the last book with a script index', '$.store.book[(@.length-1)].title', function (JSONPath) {
            return JSONPath({ path: '$.store.book[(@.length-1)].title', json: store, wrap: false });
        }, 'The Lord of the Rings'),
        queryCase('wildcard', 'walks every book title', '$.store.book[*].title', function (JSONPath) {
            return JSONPath({ path: '$.store.book[*].title', json: store });
        }, ['Sayings of the Century', 'Sword of Honour', 'Moby Dick', 'The Lord of the Rings']),
        queryCase('descendant', 'finds every price', '$..price', function (JSONPath) {
            return JSONPath({ path: '$..price', json: store });
        }, [8.95, 12.99, 8.99, 22.99, 19.95]),
        queryCase('union', 'reads a union of indexes', '$.store.book[0,2].author', function (JSONPath) {
            return JSONPath({ path: '$.store.book[0,2].author', json: store });
        }, ['Nigel Rees', 'Herman Melville']),
        queryCase('slice', 'slices the book list', '$.store.book[1:3].author', function (JSONPath) {
            return JSONPath({ path: '$.store.book[1:3].author', json: store });
        }, ['Evelyn Waugh', 'Herman Melville']),
        queryCase('sliceStep', 'slices with a step', '$.store.book[::2].author', function (JSONPath) {
            return JSONPath({ path: '$.store.book[::2].author', json: store });
        }, ['Nigel Rees', 'Herman Melville']),
        queryCase('sliceReverse', 'slices in reverse', '$.store.book[::-1].author', function (JSONPath) {
            return JSONPath({ path: '$.store.book[::-1].author', json: store });
        }, ['J. R. R. Tolkien', 'Herman Melville', 'Evelyn Waugh', 'Nigel Rees']),
        queryCase('filterIsbn', 'keeps books that have an isbn', '$..book[?(@.isbn)].title', function (JSONPath) {
            return JSONPath({ path: '$..book[?(@.isbn)].title', json: store });
        }, ['Moby Dick', 'The Lord of the Rings']),
        queryCase('filterCompare', 'compares price and category', '$..book[?(@.price>10 && @.category=="fiction")].author', function (JSONPath) {
            return JSONPath({ path: '$..book[?(@.price>10 && @.category=="fiction")].author', json: store });
        }, ['Evelyn Waugh', 'J. R. R. Tolkien']),
        queryCase('scriptIndex', 'uses a script expression as an index', '$.store.book[(@.length-1)].title', function (JSONPath) {
            return JSONPath({ path: '$.store.book[(@.length-1)].title', json: store, wrap: false });
        }, 'The Lord of the Rings'),
        queryCase('propertyName', 'returns array indexes with ~', '$.store.book[*]~', function (JSONPath) {
            return JSONPath({ path: '$.store.book[*]~', json: store });
        }, [0, 1, 2, 3]),
        queryCase('parent', 'selects the parent of the first book', '$.store.book[0]^', function (JSONPath) {
            return JSONPath({
                path: '$.store.book[0]^', json: store, wrap: false, resultType: 'path'
            });
        }, "$['store']['book']"),
        queryCase('resultPath', 'returns a normalized path', '$.store.book[0].title', function (JSONPath) {
            return JSONPath({ path: '$.store.book[0].title', json: store, resultType: 'path' });
        }, ["$['store']['book'][0]['title']"]),
        queryCase('resultPointer', 'returns a JSON Pointer', '$.store.book[0].title', function (JSONPath) {
            return JSONPath({ path: '$.store.book[0].title', json: store, resultType: 'pointer' });
        }, ['/store/book/0/title']),
        queryCase('resultParent', 'returns the parent value', '$.store.bicycle.color', function (JSONPath) {
            return JSONPath({
                path: '$.store.bicycle.color', json: store, wrap: false, resultType: 'parent'
            });
        }, { color: 'red', price: 19.95 }),
        queryCase('resultParentProperty', 'returns the parent property', '$.store.bicycle.color', function (JSONPath) {
            return JSONPath({
                path: '$.store.bicycle.color', json: store, wrap: false, resultType: 'parentProperty'
            });
        }, 'color'),
        queryCase('resultAll', 'returns the full result object', '$.store.bicycle.color', function (JSONPath) {
            var result = JSONPath({
                path: '$.store.bicycle.color', json: store, wrap: false, resultType: 'all'
            });
            return {
                path: result.path,
                value: result.value,
                pointer: result.pointer,
                parentProperty: result.parentProperty
            };
        }, {
            path: "$['store']['bicycle']['color']",
            value: 'red',
            pointer: '/store/bicycle/color',
            parentProperty: 'color'
        }),
        queryCase('typeString', 'selects string values', '$..author@string()', function (JSONPath) {
            return JSONPath({ path: '$..author@string()', json: store });
        }, ['Nigel Rees', 'Evelyn Waugh', 'Herman Melville', 'J. R. R. Tolkien']),
        queryCase('typeNumber', 'selects number values', '$..price@number()', function (JSONPath) {
            return JSONPath({ path: '$..price@number()', json: store });
        }, [8.95, 12.99, 8.99, 22.99, 19.95]),
        queryCase('flatten', 'flattens nested arrays', '$..children', function (JSONPath) {
            return JSONPath({ path: '$.children[*].children', json: nested, flatten: true });
        }, [{ name: 'child1_1' }, { name: 'child1_2' }, { name: 'child2_1' }]),
        queryCase('sandbox', 'reads a sandbox variable', '$..book[?(@.category===category)]', function (JSONPath) {
            return JSONPath({
                path: '$..book[?(@.category===category)].author',
                json: store,
                sandbox: { category: 'reference' }
            });
        }, ['Nigel Rees']),
        queryCase('callback', 'invokes the result callback', '$..author', function (JSONPath) {
            var seen = [];
            JSONPath({
                path: '$..author',
                json: store,
                callback: function (value) { seen.push(value); }
            });
            return seen;
        }, ['Nigel Rees', 'Evelyn Waugh', 'Herman Melville', 'J. R. R. Tolkien']),
        queryCase('autostart', 'defers evaluation until evaluate()', '$.store.bicycle.color', function (JSONPath) {
            var jp = JSONPath({
                json: store, path: '$.store.bicycle.color', autostart: false, wrap: false
            });
            return jp.evaluate();
        }, 'red'),
        queryCase('toPathArray', 'parses a path string', '$.store.book[0]', function (JSONPath) {
            return JSONPath.toPathArray('$.store.book[0]');
        }, ['$', 'store', 'book', '0']),
        queryCase('toPointer', 'builds a JSON Pointer', 'store bicycle color', function (JSONPath) {
            return JSONPath.toPointer(['$', 'store', 'bicycle', 'color']);
        }, '/store/bicycle/color'),
        queryCase('quotedKey', 'reads a quoted property', "$['store']['bicycle']['color']", function (JSONPath) {
            return JSONPath({ path: "$['store']['bicycle']['color']", json: store, wrap: false });
        }, 'red'),
        queryCase('regexFilter', 'matches a title with a regex', '$..book[?(@.title.match(/Moby/))].author', function (JSONPath) {
            return JSONPath({ path: '$..book[?(@.title.match(/Moby/))].author', json: store });
        }, ['Herman Melville']),
        queryCase('atPath', 'filters by the current path', '$..book[?(@path=="$[\'store\'][\'book\'][1]")]', function (JSONPath) {
            return JSONPath({ path: '$..book[?(@path=="$[\'store\'][\'book\'][1]")]', json: store, wrap: false });
        }, [store.store.book[1]]),
        {
            name: 'evalFalse',
            label: 'rejects a filter when eval is false',
            input: 'eval false',
            throws: 'Eval [?(expr)] prevented',
            run: function (JSONPath) {
                JSONPath({ path: '$..[?(@.price)]', json: store, eval: false });
            }
        },
        {
            name: 'evalNative',
            label: 'rejects eval native on SFCC',
            input: 'eval native',
            throws: 'eval "native" is not available',
            run: function (JSONPath) {
                JSONPath({ path: '$..[?(@.price)]', json: store, eval: 'native' });
            }
        },
        {
            name: 'blockConstructor',
            label: 'blocks inherited constructor access',
            input: '@.constructor',
            throws: 'constructor',
            run: function (JSONPath) {
                JSONPath({ path: '$..[?(@.constructor)]', json: store });
            }
        },
        {
            name: 'blockProto',
            label: 'blocks __proto__ access',
            input: '@.__proto__',
            throws: '__proto__',
            run: function (JSONPath) {
                JSONPath({ path: '$..[?(@.__proto__)]', json: store });
            }
        },
        {
            name: 'blockPrototype',
            label: 'blocks prototype access',
            input: '@.prototype',
            throws: 'prototype',
            run: function (JSONPath) {
                JSONPath({ path: '$[?(@.prototype)]', json: [{ a: 1 }] });
            }
        },
        {
            name: 'blockFunction',
            label: 'blocks the Function constructor in the sandbox',
            input: 'Function',
            throws: 'Function constructor is disabled',
            run: function (JSONPath) {
                JSONPath({ path: '$[?(blocked("return 1"))]', json: [1], sandbox: { blocked: Function } });
            }
        },
        queryCase('noPollution', 'does not write Object.prototype', 'constructor escape', function (JSONPath) {
            try {
                JSONPath({
                    path: '$[?(@.constructor)]',
                    json: [{}]
                });
            } catch (error) {
                return Object.prototype.jsonpathCaseProbe === undefined;
            }
            return false;
        }, true),
        queryCase('nestedFilter', 'keeps parents whose nested filter matches', '$.children[?(@.children[?(@.name=="child2_1")])].name', function (JSONPath) {
            return JSONPath({ path: '$.children[?(@.children[?(@.name=="child2_1")])].name', json: nested });
        }, ['child2']),
        queryCase('otherType', 'uses otherTypeCallback for @other()', '$..book[0]@other()', function (JSONPath) {
            return JSONPath({
                path: '$.store.book[0]@other()',
                json: store,
                wrap: false,
                otherTypeCallback: function (value) { return value && value.category === 'reference'; }
            });
        }, store.store.book[0]),
        queryCase('inheritedToString', 'allows inherited toString in a filter', '$..book[?(@.title.toString())]', function (JSONPath) {
            return JSONPath({ path: '$..book[?(@.title.toString())].title', json: store });
        }, ['Sayings of the Century', 'Sword of Honour', 'Moby Dick', 'The Lord of the Rings']),
        queryCase('inheritedValueOf', 'allows inherited valueOf in a filter', '$..book[?(@.title.valueOf())]', function (JSONPath) {
            return JSONPath({ path: '$..book[?(@.title.valueOf())].title', json: store });
        }, ['Sayings of the Century', 'Sword of Honour', 'Moby Dick', 'The Lord of the Rings']),
        queryCase('inheritedHasOwnProperty', 'allows inherited hasOwnProperty in a filter', '$..book[?(@.hasOwnProperty("isbn"))]', function (JSONPath) {
            return JSONPath({ path: '$..book[?(@.hasOwnProperty("isbn"))].title', json: store });
        }, ['Moby Dick', 'The Lord of the Rings']),
        queryCase('inheritedToLocaleString', 'allows inherited toLocaleString in a filter', '$..book[?(@.title.toLocaleString())]', function (JSONPath) {
            return JSONPath({ path: '$..book[?(@.title.toLocaleString())].title', json: store });
        }, ['Sayings of the Century', 'Sword of Honour', 'Moby Dick', 'The Lord of the Rings']),
        queryCase('inheritedPropertyIsEnumerable', 'allows inherited propertyIsEnumerable in a filter', '$..book[?(@.propertyIsEnumerable("title"))]', function (JSONPath) {
            return JSONPath({ path: '$..book[?(@.propertyIsEnumerable("title"))].title', json: store });
        }, ['Sayings of the Century', 'Sword of Honour', 'Moby Dick', 'The Lord of the Rings']),
        queryCase('exponent', 'evaluates the exponent operator in a filter', '$..book[?(@.price ** 2 > 100)]', function (JSONPath) {
            return JSONPath({ path: '$..book[?(@.price ** 2 > 100)].title', json: store });
        }, ['Sword of Honour', 'The Lord of the Rings']),
        {
            name: 'blockDefineGetter',
            label: 'blocks inherited __defineGetter__ access',
            input: '@.__defineGetter__',
            throws: '__defineGetter__',
            run: function (JSONPath) {
                JSONPath({ path: '$..[?(@.__defineGetter__)]', json: store });
            }
        },
        {
            name: 'blockLookupGetter',
            label: 'blocks inherited __lookupGetter__ access',
            input: '@.__lookupGetter__',
            throws: '__lookupGetter__',
            run: function (JSONPath) {
                JSONPath({ path: '$..[?(@.__lookupGetter__)]', json: store });
            }
        }
    ];
}

module.exports = cases;
