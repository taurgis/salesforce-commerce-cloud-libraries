'use strict';

var hookCallback;

/**
 * hooks.
 * @returns {*} result
 */
function hooks() {
    return hookCallback.apply(null, arguments);
}

// This is done to register the method called with moment()
// without creating circular dependencies.
/**
 * setHookCallback.
 * @param {*} callback - callback value
 */
function setHookCallback(callback) {
    hookCallback = callback;
}

exports.hooks = hooks;

exports.setHookCallback = setHookCallback;
