'use strict';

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
            label: 'adds an array item',
            input: 'add /biscuits/1',
            run: function (jsonpatch) {
                var document = { biscuits: [{ name: 'Digestive' }] };
                jsonpatch.applyOperation(document, { op: 'add', path: '/biscuits/-', value: { name: 'Hobnob' } });
                return document.biscuits.length;
            },
            expected: function () { return 2; }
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
                var error = jsonpatch.validate([{ op: 'replace', path: '/missing', value: 1 }], { name: 'Albert' });
                return error && error.name;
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
            name: 'escapePathComponent',
            label: 'escapes a slash in a path component',
            input: 'a/b',
            run: function (jsonpatch) {
                return jsonpatch.unescapePathComponent(jsonpatch.escapePathComponent('a/b'));
            },
            expected: function () { return 'a/b'; }
        },
        {
            name: 'applyReducer',
            label: 'reduces a patch onto a document',
            input: 'reduce replace',
            run: function (jsonpatch) {
                return [{ op: 'add', path: '/sku', value: 'SKU-100' }].reduce(jsonpatch.applyReducer, { name: 'Bag' });
            },
            expected: function () { return { name: 'Bag', sku: 'SKU-100' }; }
        }
    ];
}

module.exports = cases;
