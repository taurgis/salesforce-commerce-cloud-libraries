/**
 * @license MIT
 * From @babel/runtime helpers (https://github.com/babel/babel).
 * Copyright (c) 2014-present Sebastian McKenzie and other contributors.
 * Vendored for the date-fns 2.30 CommonJS build. No rest, class, or default parameters.
 * Arrays are walked by index. Other values use Symbol.iterator when it exists.
 */

function noop() {
    return undefined;
}

function iteratorResult(done, value) {
    if (done) {
        return { done: true };
    }
    return { done: false, value: value };
}

function arrayIterator(list) {
    var index = 0;
    return {
        s: noop,
        n: function next() {
            if (index >= list.length) {
                return iteratorResult(true);
            }
            var value = list[index];
            index += 1;
            return iteratorResult(false, value);
        },
        e: function onError(error) {
            throw error;
        },
        f: noop
    };
}

function createForOfIteratorHelper(value) {
    if (Array.isArray(value)) {
        return arrayIterator(value);
    }
    if (value !== null && value !== undefined && typeof Symbol === 'function' && typeof value[Symbol.iterator] === 'function') {
        var iterator = value[Symbol.iterator]();
        return {
            s: noop,
            n: function next() {
                return iterator.next();
            },
            e: function onError(error) {
                throw error;
            },
            f: noop
        };
    }
    throw new TypeError('Invalid attempt to iterate non-iterable instance.');
}

module.exports = createForOfIteratorHelper;
module.exports.default = module.exports;
module.exports.__esModule = true;
