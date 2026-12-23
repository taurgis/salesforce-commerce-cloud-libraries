'use strict';

/*!
 * fast-json-patch 3.2.0 for Salesforce B2C Commerce Rhino.
 * https://github.com/Starcounter-Jack/JSON-Patch
 * MIT licensed. See LICENSE.
 *
 * require('fast-json-patch/index') loads this file and core.js.
 * observe, unobserve, and generate load duplex.js on first use.
 */

var core = require('./core.js');
var ARE_EQUALS = '_areEquals';
var duplexModule;
var api;

/**
 * Load the observe/generate bundle once.
 * @returns {Object} duplex bundle
 */
function loadDuplex() {
    if (!duplexModule) {
        duplexModule = require('./duplex.js');
    }
    return duplexModule;
}

/**
 * Observe changes made to an object. Call generate to collect patches.
 * @param {*} obj - object to observe
 * @param {Function} [callback] - called with patches when generate runs
 * @returns {Object} observer
 */
function observe(obj, callback) {
    return loadDuplex().observe(obj, callback);
}

/**
 * Detach an observer from an object.
 * @param {*} root - observed object
 * @param {Object} observer - observer returned by observe
 * @returns {void}
 */
function unobserve(root, observer) {
    loadDuplex().unobserve(root, observer);
}

/**
 * Generate patches from an observer.
 * @param {Object} observer - observer returned by observe
 * @param {boolean} [invertible] - emit test operations, default false
 * @returns {Array<Object>} patches
 */
function generate(observer, invertible) {
    return loadDuplex().generate(observer, invertible);
}

api = {
    JsonPatchError: core.JsonPatchError,
    deepClone: core.deepClone,
    getValueByPointer: core.getValueByPointer,
    applyOperation: core.applyOperation,
    applyPatch: core.applyPatch,
    applyReducer: core.applyReducer,
    validator: core.validator,
    validate: core.validate,
    observe: observe,
    unobserve: unobserve,
    generate: generate,
    compare: core.compare,
    escapePathComponent: core.escapePathComponent,
    unescapePathComponent: core.unescapePathComponent
};
api[ARE_EQUALS] = core.areEquals;

module.exports = api;
