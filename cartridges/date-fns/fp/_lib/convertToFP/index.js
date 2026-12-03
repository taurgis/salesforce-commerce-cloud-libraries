'use strict';

Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.default = convertToFP;
function convertToFP(fn, arity) {
    var a = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
    if (a.length >= arity) {
        return fn.apply(null, a.slice(0, arity).reverse());
    }
    return function () {
        var args = new Array(arguments.length);
        var _key = 0;
        while (_key < arguments.length) {
            args[_key] = arguments[_key];
            _key += 1;
        }
        return convertToFP(fn, arity, a.concat(args));
    };
}
module.exports = exports.default;
