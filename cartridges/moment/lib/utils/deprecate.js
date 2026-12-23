'use strict';

var deprecations;

var extend = require('./extend.js');

var hooks = require('./hooks.js').hooks;

var hasOwnProp = require('./has-own-prop.js');

/**
 * warn.
 * @param {*} msg - msg value
 */
function warn(msg) {
    if (
        hooks.suppressDeprecationWarnings === false
        && typeof console !== 'undefined'
        && console.warn
    ) {
        console.warn('Deprecation warning: ' + msg);
    }
}

/**
 * deprecate.
 * @param {*} msg - msg value
 * @param {*} fn - fn value
 * @returns {*} result
 */
function deprecate(msg, fn) {
    var firstTime = true;

    return extend(function () {
        if (hooks.deprecationHandler != null) {
            hooks.deprecationHandler(null, msg);
        }
        if (firstTime) {
            var args = [];
            var arg;
            var i;
            var key;
            var argLen = arguments.length;
            for (i = 0; i < argLen; i++) {
                arg = '';
                if (typeof arguments[i] === 'object') {
                    arg += '\n[' + i + '] ';
                    var argObject = arguments[i];
                    var argKeys = Object.keys(argObject);
                    var keyIndex;
                    for (keyIndex = 0; keyIndex < argKeys.length; keyIndex++) {
                        key = argKeys[keyIndex];
                        if (hasOwnProp(argObject, key)) {
                            arg += key + ': ' + argObject[key] + ', ';
                        }
                    }
                    arg = arg.slice(0, -2); // Remove trailing comma and space
                } else {
                    arg = arguments[i];
                }
                args.push(arg);
            }
            warn(
                msg
                    + '\nArguments: '
                    + Array.prototype.slice.call(args).join('')
                    + '\n'
                    + new Error().stack
            );
            firstTime = false;
        }
        return fn.apply(this, arguments);
    }, fn);
}

/**
 * deprecateSimple.
 * @param {*} name - name value
 * @param {*} msg - msg value
 */
function deprecateSimple(name, msg) {
    if (hooks.deprecationHandler != null) {
        hooks.deprecationHandler(name, msg);
    }
    if (!deprecations[name]) {
        warn(msg + '\n' + new Error().stack);
        deprecations[name] = true;
    }
}

deprecations = {};

hooks.suppressDeprecationWarnings = false;

hooks.deprecationHandler = null;

exports.deprecate = deprecate;
exports.deprecateSimple = deprecateSimple;
