# jsonpath-plus 11.3.0 for Salesforce B2C Commerce

This cartridge is jsonpath-plus 11.3.0 for the Rhino engine.

```javascript
var JSONPath = require('jsonpath-plus/index').JSONPath;

var books = {
    store: {
        book: [
            { category: 'reference', author: 'Nigel Rees', price: 8.95 },
            { category: 'fiction', author: 'Evelyn Waugh', price: 12.99 }
        ]
    }
};

JSONPath({ path: '$.store.book[*].author', json: books });
JSONPath({ path: '$.store.book[?(@.price < 10)]', json: books });
```

`require('jsonpath-plus/index')` loads the entry and `core.js`. A query without a filter then loads `path.js`. The first `?()` or `()` expression loads `safe-eval.js` and `jsep.js`.

The public API matches jsonpath-plus 11.3.0: `JSONPath({path, json, ...})`, `JSONPath.toPathArray`, `toPathString`, `toPointer`, and the `resultType` values `value`, `path`, `pointer`, `parent`, `parentProperty`, and `all`. `wrap`, `flatten`, `callback`, `otherTypeCallback`, `sandbox`, `autostart`, the `~` and `@` operators, and type selectors such as `@string()` are included.

## Eval modes on SFCC

The default is `eval: "safe"`. `eval: true` and an omitted `eval` also use the safe evaluator. The safe evaluator walks a jsep syntax tree. It does not call `eval` or `new Function`.

`eval: "native"` is unavailable on this port. SFCC has no `vm` module, and this cartridge does not fall back to `eval` or `new Function`. A native request throws. Pass a custom eval callback, or a constructor whose prototype has `runInNewContext`, when you need a different evaluator. `eval: false` rejects `?()` and `()`.

## Prototype access

Inherited reads of `constructor`, `prototype`, `__proto__`, `__defineGetter__`, `__defineSetter__`, `__lookupGetter__`, and `__lookupSetter__` throw. Own properties with those names still read. The `Function` constructor, `Function.prototype.call`, `apply`, and `bind`, and `Reflect.apply` / `Reflect.construct` are blocked as values, so a filter cannot compile code or reach `Object.prototype` through those helpers.

MIT license: see `LICENSE`.

Upstream: https://github.com/JSONPath-Plus/JSONPath
