/**
 * @license MIT
 * From @babel/runtime helpers (https://github.com/babel/babel).
 * Copyright (c) 2014-present Sebastian McKenzie and other contributors.
 * Vendored for the date-fns 2.30 CommonJS build. No rest, class, or default parameters.
 */

function typeOf(obj) {
    if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {
        return typeof obj;
    }
    if (obj && typeof Symbol === 'function' && obj.constructor === Symbol && obj !== Symbol.prototype) {
        return 'symbol';
    }
    return typeof obj;
}

module.exports = typeOf;
module.exports.default = module.exports;
module.exports.__esModule = true;
