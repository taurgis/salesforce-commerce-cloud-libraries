'use strict';

/**
 * Read a validate() error name, or null when the patch is valid.
 * @param {Error|undefined} error - validate result
 * @returns {string|null} error name
 */
function errorName(error) {
    return error ? error.name : null;
}

/**
 * Apply a prototype write with the ban off and report whether the library blocked it.
 * A sealed Object.prototype can still reject the write after the library allows the path.
 * @param {Object} jsonpatch - fast-json-patch module
 * @param {string} path - JSON pointer to write
 * @param {string} probe - property name used for the write
 * @returns {Object} libraryBan and allowed
 */
function probeBanOff(jsonpatch, path, probe) {
    var libraryBan = false;
    var allowed = false;
    try {
        jsonpatch.applyPatch({}, [{ op: 'add', path: path, value: 'yes' }], false, true, false);
        allowed = Object.prototype[probe] === 'yes';
    } catch (error) {
        libraryBan = String(error.message || error).indexOf('JSON-Patch:') !== -1;
        allowed = !libraryBan;
    }
    try {
        delete Object.prototype[probe];
    } catch (cleanupError) {
        allowed = allowed && Object.prototype[probe] !== 'yes';
    }
    return { libraryBan: libraryBan, allowed: allowed };
}

/**
 * JSON Patch checks used by catalog and order scripts.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'applyPatch',
            legacy: 'applyPatch',
            label: 'replaces a first name',
            input: 'replace /firstName',
            run: function (jsonpatch) {
                var document = { firstName: 'Albert', lastName: 'Einstein' };
                return jsonpatch.applyPatch(document, [
                    { op: 'replace', path: '/firstName', value: 'Joachim' }
                ]).newDocument;
            },
            expected: function () {
                return { firstName: 'Joachim', lastName: 'Einstein' };
            }
        },
        {
            name: 'applyOperation',
            label: 'adds a property',
            input: 'add /sku',
            run: function (jsonpatch) {
                var document = { name: 'Bag' };
                jsonpatch.applyOperation(document, { op: 'add', path: '/sku', value: 'SKU-100' });
                return document;
            },
            expected: function () { return { name: 'Bag', sku: 'SKU-100' }; }
        },
        {
            name: 'applyOperation',
            label: 'adds an array item at the dash index',
            input: 'add /biscuits/-',
            run: function (jsonpatch) {
                var document = { biscuits: [{ name: 'Digestive' }] };
                jsonpatch.applyOperation(document, { op: 'add', path: '/biscuits/-', value: { name: 'Hobnob' } });
                return document.biscuits.length;
            },
            expected: function () { return 2; }
        },
        {
            name: 'applyOperation',
            label: 'throws when add walks through a missing parent',
            input: 'add /missing/child',
            throws: 'TypeError',
            run: function (jsonpatch) {
                return jsonpatch.applyOperation({}, { op: 'add', path: '/missing/child', value: 1 });
            }
        },
        {
            name: 'applyOperation',
            label: 'removes a property',
            input: 'remove /sku',
            run: function (jsonpatch) {
                var document = { name: 'Bag', sku: 'SKU-100' };
                jsonpatch.applyOperation(document, { op: 'remove', path: '/sku' });
                return document;
            },
            expected: function () { return { name: 'Bag' }; }
        },
        {
            name: 'applyOperation',
            label: 'leaves a missing remove path unchanged',
            input: 'remove /missing',
            run: function (jsonpatch) {
                return jsonpatch.applyPatch({ a: 1 }, [{ op: 'remove', path: '/missing' }]).newDocument;
            },
            expected: function () { return { a: 1 }; }
        },
        {
            name: 'applyOperation',
            label: 'replaces a property',
            input: 'replace /sku',
            run: function (jsonpatch) {
                var document = { sku: 'SKU-100' };
                jsonpatch.applyOperation(document, { op: 'replace', path: '/sku', value: 'SKU-200' });
                return document;
            },
            expected: function () { return { sku: 'SKU-200' }; }
        },
        {
            name: 'applyOperation',
            label: 'moves a property',
            input: 'move /a to /c',
            run: function (jsonpatch) {
                var document = { a: 1, b: 2 };
                jsonpatch.applyOperation(document, { op: 'move', from: '/a', path: '/c' });
                return document;
            },
            expected: function () { return { b: 2, c: 1 }; }
        },
        {
            name: 'applyOperation',
            label: 'copies a nested object',
            input: 'copy /a to /b',
            run: function (jsonpatch) {
                var document = { a: { n: 1 } };
                jsonpatch.applyOperation(document, { op: 'copy', from: '/a', path: '/b' });
                document.b.n = 9;
                return document;
            },
            expected: function () { return { a: { n: 1 }, b: { n: 9 } }; }
        },
        {
            name: 'applyOperation',
            label: 'accepts a matching test',
            input: 'test /a 1',
            run: function (jsonpatch) {
                return jsonpatch.applyOperation({ a: 1 }, { op: 'test', path: '/a', value: 1 }).newDocument;
            },
            expected: function () { return { a: 1 }; }
        },
        {
            name: 'applyOperation',
            label: 'throws when a test value does not match',
            input: 'test /a 2',
            throws: 'TEST_OPERATION_FAILED',
            run: function (jsonpatch) {
                return jsonpatch.applyOperation({ a: 1 }, { op: 'test', path: '/a', value: 2 });
            }
        },
        {
            name: 'applyPatch',
            label: 'leaves the original document unchanged when mutate is false',
            input: 'mutateDocument false',
            run: function (jsonpatch) {
                var document = { a: 1 };
                var result = jsonpatch.applyPatch(document, [{ op: 'replace', path: '/a', value: 2 }], false, false);
                return { original: document, patched: result.newDocument };
            },
            expected: function () {
                return { original: { a: 1 }, patched: { a: 2 } };
            }
        },
        {
            name: 'applyPatch',
            label: 'throws on a missing replace path when validation is on',
            input: 'validateOperation true',
            throws: 'OPERATION_PATH_UNRESOLVABLE',
            run: function (jsonpatch) {
                return jsonpatch.applyPatch({ a: 1 }, [{ op: 'replace', path: '/missing', value: 2 }], true);
            }
        },
        {
            name: 'applyPatch',
            label: 'throws when the patch is not an array and validation is on',
            input: 'validateOperation true, patch object',
            throws: 'SEQUENCE_NOT_AN_ARRAY',
            run: function (jsonpatch) {
                return jsonpatch.applyPatch({}, {}, true);
            }
        },
        {
            name: 'applyPatch',
            label: 'throws on an out-of-bounds array add when validation is on',
            input: 'add /a/9',
            throws: 'OPERATION_VALUE_OUT_OF_BOUNDS',
            run: function (jsonpatch) {
                return jsonpatch.applyPatch({ a: [1] }, [{ op: 'add', path: '/a/9', value: 2 }], true);
            }
        },
        {
            name: 'applyPatch',
            label: 'throws on a non-integer array index when validation is on',
            input: 'add /a/foo',
            throws: 'OPERATION_PATH_ILLEGAL_ARRAY_INDEX',
            run: function (jsonpatch) {
                return jsonpatch.applyPatch({ a: [1] }, [{ op: 'add', path: '/a/foo', value: 2 }], true);
            }
        },
        {
            name: 'applyPatch',
            label: 'throws when move from is missing and validation is on',
            input: 'move from /missing',
            throws: 'OPERATION_FROM_UNRESOLVABLE',
            run: function (jsonpatch) {
                return jsonpatch.applyPatch({ a: 1 }, [{ op: 'move', from: '/missing', path: '/b' }], true);
            }
        },
        {
            name: 'applyPatch',
            label: 'throws when copy from is missing and validation is on',
            input: 'copy from /missing',
            throws: 'OPERATION_FROM_UNRESOLVABLE',
            run: function (jsonpatch) {
                return jsonpatch.applyPatch({ a: 1 }, [{ op: 'copy', from: '/missing', path: '/b' }], true);
            }
        },
        {
            name: 'applyPatch',
            label: 'writes escaped slash and tilde paths',
            input: '/a~1b and /c~0d',
            run: function (jsonpatch) {
                var document = { 'a/b': 1, 'c~d': 2 };
                jsonpatch.applyPatch(document, [
                    { op: 'replace', path: '/a~1b', value: 3 },
                    { op: 'replace', path: '/c~0d', value: 4 }
                ]);
                return document;
            },
            expected: function () { return { 'a/b': 3, 'c~d': 4 }; }
        },
        {
            name: 'getValueByPointer',
            label: 'reads a nested pointer',
            input: '/person/name',
            run: function (jsonpatch) {
                return jsonpatch.getValueByPointer({ person: { name: 'Marilyn' } }, '/person/name');
            },
            expected: function () { return 'Marilyn'; }
        },
        {
            name: 'getValueByPointer',
            label: 'reads an escaped slash path',
            input: '/a~1b',
            run: function (jsonpatch) {
                return jsonpatch.getValueByPointer({ 'a/b': 7 }, '/a~1b');
            },
            expected: function () { return 7; }
        },
        {
            name: 'getValueByPointer',
            label: 'treats an inherited property as missing',
            input: '/toString',
            run: function (jsonpatch) {
                return jsonpatch.getValueByPointer({}, '/toString') === undefined;
            },
            expected: function () { return true; }
        },
        {
            name: 'validate',
            legacy: 'validate',
            label: 'accepts a valid replace',
            input: 'replace /name',
            run: function (jsonpatch) {
                return jsonpatch.validate([{ op: 'replace', path: '/name', value: 'Ada' }], { name: 'Albert' }) === undefined;
            },
            expected: function () { return true; }
        },
        {
            name: 'validate',
            label: 'reports a missing path',
            input: 'replace /missing',
            run: function (jsonpatch) {
                return errorName(jsonpatch.validate([{ op: 'replace', path: '/missing', value: 1 }], { name: 'Albert' }));
            },
            expected: function () { return 'OPERATION_PATH_UNRESOLVABLE'; }
        },
        {
            name: 'validate',
            label: 'reports a sequence that is not an array',
            input: 'validate object',
            run: function (jsonpatch) {
                return errorName(jsonpatch.validate({}));
            },
            expected: function () { return 'SEQUENCE_NOT_AN_ARRAY'; }
        },
        {
            name: 'validate',
            label: 'reports an operation that is not an object',
            input: 'validate [null]',
            run: function (jsonpatch) {
                return errorName(jsonpatch.validate([null]));
            },
            expected: function () { return 'OPERATION_NOT_AN_OBJECT'; }
        },
        {
            name: 'validate',
            label: 'reports an unknown operation name',
            input: 'op foo',
            run: function (jsonpatch) {
                return errorName(jsonpatch.validate([{ op: 'foo', path: '/a' }]));
            },
            expected: function () { return 'OPERATION_OP_INVALID'; }
        },
        {
            name: 'validate',
            label: 'reports a path that does not start with a slash',
            input: 'path a',
            run: function (jsonpatch) {
                return errorName(jsonpatch.validate([{ op: 'add', path: 'a', value: 1 }]));
            },
            expected: function () { return 'OPERATION_PATH_INVALID'; }
        },
        {
            name: 'validate',
            label: 'reports a missing from field',
            input: 'move without from',
            run: function (jsonpatch) {
                return errorName(jsonpatch.validate([{ op: 'move', path: '/a' }]));
            },
            expected: function () { return 'OPERATION_FROM_REQUIRED'; }
        },
        {
            name: 'validate',
            label: 'reports a missing value field',
            input: 'add without value',
            run: function (jsonpatch) {
                return errorName(jsonpatch.validate([{ op: 'add', path: '/a' }]));
            },
            expected: function () { return 'OPERATION_VALUE_REQUIRED'; }
        },
        {
            name: 'validate',
            label: 'reports a value that contains undefined',
            input: 'add value.x undefined',
            run: function (jsonpatch) {
                return errorName(jsonpatch.validate([{ op: 'add', path: '/a', value: { x: undefined } }]));
            },
            expected: function () { return 'OPERATION_VALUE_CANNOT_CONTAIN_UNDEFINED'; }
        },
        {
            name: 'validate',
            label: 'reports an add that skips a missing parent',
            input: 'add /a/b/c',
            run: function (jsonpatch) {
                return errorName(jsonpatch.validate([{ op: 'add', path: '/a/b/c', value: 1 }], { x: 1 }));
            },
            expected: function () { return 'OPERATION_PATH_CANNOT_ADD'; }
        },
        {
            name: 'validate',
            label: 'reports a missing copy source',
            input: 'copy from /missing',
            run: function (jsonpatch) {
                return errorName(jsonpatch.validate([{ op: 'copy', from: '/missing', path: '/b' }], { a: 1 }));
            },
            expected: function () { return 'OPERATION_FROM_UNRESOLVABLE'; }
        },
        {
            name: 'validate',
            label: 'reports a missing move source',
            input: 'move from /missing',
            run: function (jsonpatch) {
                return errorName(jsonpatch.validate([{ op: 'move', from: '/missing', path: '/b' }], { a: 1 }));
            },
            expected: function () { return 'OPERATION_FROM_UNRESOLVABLE'; }
        },
        {
            name: 'validate',
            label: 'reports a non-integer array index',
            input: 'add /a/foo',
            run: function (jsonpatch) {
                return errorName(jsonpatch.validate([{ op: 'add', path: '/a/foo', value: 1 }], { a: [1] }));
            },
            expected: function () { return 'OPERATION_PATH_ILLEGAL_ARRAY_INDEX'; }
        },
        {
            name: 'validate',
            label: 'reports an out-of-bounds array add',
            input: 'add /a/5',
            run: function (jsonpatch) {
                return errorName(jsonpatch.validate([{ op: 'add', path: '/a/5', value: 1 }], { a: [1] }));
            },
            expected: function () { return 'OPERATION_VALUE_OUT_OF_BOUNDS'; }
        },
        {
            name: 'validate',
            label: 'reports a failed test operation',
            input: 'test /a 2',
            run: function (jsonpatch) {
                return errorName(jsonpatch.validate([{ op: 'test', path: '/a', value: 2 }], { a: 1 }));
            },
            expected: function () { return 'TEST_OPERATION_FAILED'; }
        },
        {
            name: 'validate',
            label: 'reports a remove of a missing path',
            input: 'remove /missing',
            run: function (jsonpatch) {
                return errorName(jsonpatch.validate([{ op: 'remove', path: '/missing' }], { a: 1 }));
            },
            expected: function () { return 'OPERATION_PATH_UNRESOLVABLE'; }
        },
        {
            name: 'compare',
            legacy: 'compare',
            label: 'diffs a last name',
            input: 'Einstein to Collins',
            run: function (jsonpatch) {
                return jsonpatch.compare(
                    { user: { firstName: 'Albert', lastName: 'Einstein' } },
                    { user: { firstName: 'Albert', lastName: 'Collins' } }
                );
            },
            expected: function () {
                return [{ op: 'replace', path: '/user/lastName', value: 'Collins' }];
            }
        },
        {
            name: 'compare',
            label: 'round-trips a compare patch onto the original document',
            input: 'compare then applyPatch',
            run: function (jsonpatch) {
                var before = { sku: 'SKU-100', qty: 1 };
                var after = { sku: 'SKU-100', qty: 3 };
                var patch = jsonpatch.compare(before, after);
                return jsonpatch.applyPatch({ sku: 'SKU-100', qty: 1 }, patch).newDocument;
            },
            expected: function () { return { sku: 'SKU-100', qty: 3 }; }
        },
        {
            name: 'generate',
            label: 'observes a change and generates a patch',
            input: 'firstName Joachim to Albert',
            run: function (jsonpatch) {
                var document = { firstName: 'Joachim', lastName: 'Wester' };
                var observer = jsonpatch.observe(document);
                document.firstName = 'Albert';
                var patch = jsonpatch.generate(observer);
                jsonpatch.unobserve(document, observer);
                return patch;
            },
            expected: function () {
                return [{ op: 'replace', path: '/firstName', value: 'Albert' }];
            }
        },
        {
            name: 'generate',
            label: 'round-trips a generated patch onto a copy of the original',
            input: 'observe generate applyPatch',
            run: function (jsonpatch) {
                var document = { firstName: 'Joachim', lastName: 'Wester' };
                var observer = jsonpatch.observe(document);
                var copy = { firstName: 'Joachim', lastName: 'Wester' };
                var patch;
                document.firstName = 'Albert';
                patch = jsonpatch.generate(observer);
                jsonpatch.unobserve(document, observer);
                return jsonpatch.applyPatch(copy, patch).newDocument;
            },
            expected: function () {
                return { firstName: 'Albert', lastName: 'Wester' };
            }
        },
        {
            name: 'observe',
            label: 'runs the callback only inside generate',
            input: 'observe callback',
            run: function (jsonpatch) {
                var document = { a: 1 };
                var called = 0;
                var observer = jsonpatch.observe(document, function () {
                    called += 1;
                });
                var before;
                document.a = 2;
                before = called;
                jsonpatch.generate(observer);
                jsonpatch.unobserve(document, observer);
                return { before: before, after: called };
            },
            expected: function () { return { before: 0, after: 1 }; }
        },
        {
            name: 'applyPatch',
            label: 'rejects a prototype write',
            input: '/__proto__/polluted',
            throws: 'TypeError',
            message: '__proto__',
            run: function (jsonpatch) {
                return jsonpatch.applyPatch({}, [{ op: 'add', path: '/__proto__/polluted', value: true }]);
            }
        },
        {
            name: 'applyPatch',
            label: 'rejects a constructor prototype path while the ban is on',
            input: '/constructor/prototype/polluted',
            throws: 'TypeError',
            message: 'constructor',
            run: function (jsonpatch) {
                return jsonpatch.applyPatch({}, [{ op: 'add', path: '/constructor/prototype/polluted', value: true }]);
            }
        },
        {
            name: 'applyPatch',
            label: 'does not raise the library prototype ban when the ban is off',
            input: 'banPrototypeModifications false, __proto__',
            run: function (jsonpatch) {
                return probeBanOff(jsonpatch, '/__proto__/__fjpCaseProto', '__fjpCaseProto');
            },
            expected: function () { return { libraryBan: false, allowed: true }; }
        },
        {
            name: 'applyPatch',
            label: 'does not raise the library constructor ban when the ban is off',
            input: 'banPrototypeModifications false, constructor/prototype',
            run: function (jsonpatch) {
                return probeBanOff(jsonpatch, '/constructor/prototype/__fjpCaseCtor', '__fjpCaseCtor');
            },
            expected: function () { return { libraryBan: false, allowed: true }; }
        },
        {
            name: 'escapePathComponent',
            label: 'escapes a slash in a path component',
            input: 'a/b',
            run: function (jsonpatch) {
                return jsonpatch.unescapePathComponent(jsonpatch.escapePathComponent('a/b'));
            },
            expected: function () { return 'a/b'; }
        },
        {
            name: 'escapePathComponent',
            label: 'escapes a tilde in a path component',
            input: 'c~d',
            run: function (jsonpatch) {
                return {
                    escaped: jsonpatch.escapePathComponent('c~d'),
                    roundTrip: jsonpatch.unescapePathComponent(jsonpatch.escapePathComponent('c~d'))
                };
            },
            expected: function () { return { escaped: 'c~0d', roundTrip: 'c~d' }; }
        },
        {
            name: 'applyReducer',
            label: 'reduces a patch onto a document',
            input: 'reduce replace',
            run: function (jsonpatch) {
                return [{ op: 'add', path: '/sku', value: 'SKU-100' }].reduce(jsonpatch.applyReducer, { name: 'Bag' });
            },
            expected: function () { return { name: 'Bag', sku: 'SKU-100' }; }
        },
        {
            name: 'deepClone',
            label: 'turns undefined into null',
            input: 'undefined',
            run: function (jsonpatch) {
                return jsonpatch.deepClone(undefined);
            },
            expected: function () { return null; }
        },
        {
            name: 'deepClone',
            label: 'keeps null',
            input: 'null',
            run: function (jsonpatch) {
                return jsonpatch.deepClone(null);
            },
            expected: function () { return null; }
        },
        {
            name: 'deepClone',
            label: 'returns a primitive unchanged',
            input: '3',
            run: function (jsonpatch) {
                return jsonpatch.deepClone(3);
            },
            expected: function () { return 3; }
        },
        {
            name: 'deepClone',
            label: 'turns undefined array items into null',
            input: '[1, undefined, 2]',
            run: function (jsonpatch) {
                return jsonpatch.deepClone([1, undefined, 2]);
            },
            expected: function () { return [1, null, 2]; }
        },
        {
            name: 'deepClone',
            label: 'drops undefined object properties',
            input: '{ a: 1, b: undefined }',
            run: function (jsonpatch) {
                return jsonpatch.deepClone({ a: 1, b: undefined });
            },
            expected: function () { return { a: 1 }; }
        },
        {
            name: 'deepClone',
            label: 'clones nested arrays independently',
            input: '{ a: [1] }',
            run: function (jsonpatch) {
                var source = { a: [1] };
                var cloned = jsonpatch.deepClone(source);
                cloned.a[0] = 9;
                return { source: source.a[0], cloned: cloned.a[0] };
            },
            expected: function () { return { source: 1, cloned: 9 }; }
        }
    ];
}

module.exports = cases;
