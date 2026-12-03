/**
 * @license MIT
 * From @babel/runtime helpers (https://github.com/babel/babel).
 * Copyright (c) 2014-present Sebastian McKenzie and other contributors.
 * Vendored for the date-fns 2.30 CommonJS build. No rest, class, or default parameters.
 * Uses Super.apply instead of Reflect.construct.
 */

var assertThisInitialized = require('./assertThisInitialized');

function possibleConstructorReturn(self, call) {
    if (call && (typeof call === 'object' || typeof call === 'function')) {
        return call;
    }
    return assertThisInitialized(self);
}

function createSuper(Derived) {
    var Super = Object.getPrototypeOf(Derived);
    return function construct() {
        return possibleConstructorReturn(this, Super.apply(this, arguments));
    };
}

module.exports = createSuper;
module.exports.default = module.exports;
module.exports.__esModule = true;
