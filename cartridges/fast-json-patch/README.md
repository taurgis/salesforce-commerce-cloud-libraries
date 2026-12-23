# fast-json-patch 3.2.0 for Salesforce B2C Commerce

This cartridge is fast-json-patch 3.2.0 for the Rhino engine.

```javascript
var jsonpatch = require('fast-json-patch/index');

var document = { firstName: 'Albert', lastName: 'Einstein' };
jsonpatch.applyPatch(document, [
    { op: 'replace', path: '/firstName', value: 'Joachim' }
]);
jsonpatch.compare({ a: 1 }, { a: 2 });
```

`require('fast-json-patch/index')` loads the entry and `core.js`. That pair covers `applyOperation`, `applyPatch`, `applyReducer`, `getValueByPointer`, `validate`, `validator`, `JsonPatchError`, `deepClone`, `compare`, `escapePathComponent`, and `unescapePathComponent`.

`observe`, `unobserve`, and `generate` load `duplex.js` on first use.

On SFCC there is no `setTimeout` and no event loop. `observe` stores a snapshot. Call `generate(observer)` to collect patches. When `observe` was given a callback, `generate` calls it before returning. Keyboard, mouse, and timer delivery from the upstream browser build are not used.

The public API matches fast-json-patch 3.2.0. MIT license: see `LICENSE`.

Upstream: https://github.com/Starcounter-Jack/JSON-Patch
