/**
 * @license MIT
 * From @babel/runtime helpers (https://github.com/babel/babel).
 * Copyright (c) 2014-present Sebastian McKenzie and other contributors.
 * Vendored for the date-fns 2.30 CommonJS build. No rest, class, or default parameters.
 */

function assertThisInitialized(self) {
    if (self === undefined) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return self;
}

module.exports = assertThisInitialized;
module.exports.default = module.exports;
module.exports.__esModule = true;
