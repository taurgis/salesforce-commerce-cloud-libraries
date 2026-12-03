/**
 * @license MIT
 * From @babel/runtime helpers (https://github.com/babel/babel).
 * Copyright (c) 2014-present Sebastian McKenzie and other contributors.
 * Vendored for the date-fns 2.30 CommonJS build. No rest, class, or default parameters.
 */

function inherits(subClass, superClass) {
    if (typeof superClass !== 'function' && superClass !== null) {
        throw new TypeError('Super expression must either be null or a function');
    }
    subClass.prototype = Object.create(superClass && superClass.prototype, {
        constructor: {
            value: subClass,
            writable: true,
            configurable: true
        }
    });
    if (superClass) {
        Object.setPrototypeOf(subClass, superClass);
    }
}

module.exports = inherits;
module.exports.default = module.exports;
module.exports.__esModule = true;
