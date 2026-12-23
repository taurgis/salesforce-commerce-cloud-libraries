'use strict';

/*!
 * fast-json-patch 3.2.0 observe, unobserve, and generate, ported for Salesforce B2C Commerce Rhino.
 * https://github.com/Starcounter-Jack/JSON-Patch
 * MIT licensed. See LICENSE.
 *
 * SFCC Rhino has no timers and no event loop. observe records a snapshot.
 * Call generate(observer) to collect patches. The optional callback runs
 * during that generate call, not later on a timeout.
 */

var core = require('./core.js');

var mirrors = [];
var generate;

/**
 * Find the snapshot stored for an observed object.
 * @param {*} obj - observed object
 * @returns {Object|undefined} mirror
 */
function getMirror(obj) {
    var i;
    for (i = 0; i < mirrors.length; i += 1) {
        if (mirrors[i].obj === obj) {
            return mirrors[i];
        }
    }
    return undefined;
}

/**
 * Find an observer already registered for this callback.
 * @param {Object} mirror - snapshot record
 * @param {Function} callback - observer callback
 * @returns {Object|undefined} observer info
 */
function getObserverFromMirror(mirror, callback) {
    var i;
    for (i = 0; i < mirror.observers.length; i += 1) {
        if (mirror.observers[i].callback === callback) {
            return mirror.observers[i];
        }
    }
    return undefined;
}

/**
 * Drop one observer from a mirror, and the mirror when none remain.
 * @param {Object} mirror - snapshot record
 * @param {Object} observer - observer to remove
 * @returns {void}
 */
function removeObserverFromMirror(mirror, observer) {
    var i;
    var m;
    for (i = 0; i < mirror.observers.length; i += 1) {
        if (mirror.observers[i].callback === observer.callback) {
            mirror.observers.splice(i, 1);
            break;
        }
    }
    if (mirror.observers.length === 0) {
        for (m = 0; m < mirrors.length; m += 1) {
            if (mirrors[m] === mirror) {
                mirrors.splice(m, 1);
                break;
            }
        }
    }
}

/**
 * Observe changes made to an object. Call generate to collect patches.
 * @param {*} obj - object to observe
 * @param {Function} [callback] - called with patches when generate runs
 * @returns {Object} observer
 */
function observe(obj, callback) {
    var patches = [];
    var observer;
    var mirror = getMirror(obj);
    var observerInfo;
    if (!mirror) {
        mirror = { obj: obj, observers: [], value: undefined };
        mirrors.push(mirror);
    } else {
        observerInfo = getObserverFromMirror(mirror, callback);
        observer = observerInfo && observerInfo.observer;
    }
    if (observer) {
        return observer;
    }
    observer = {};
    mirror.value = core.deepClone(obj);
    if (callback) {
        observer.callback = callback;
        observer.next = null;
    }
    observer.patches = patches;
    observer.object = obj;
    observer.unobserve = function () {
        generate(observer);
        removeObserverFromMirror(mirror, observer);
    };
    mirror.observers.push({ callback: callback, observer: observer });
    return observer;
}

/**
 * Detach an observer from an object.
 * @param {*} root - observed object
 * @param {Object} observer - observer returned by observe
 * @returns {void}
 */
function unobserve(root, observer) {
    observer.unobserve();
}

/**
 * Generate patches from an observer. Runs the callback immediately when one was given.
 * @param {Object} observer - observer returned by observe
 * @param {boolean} [invertible] - emit test operations, default false
 * @returns {Array<Object>} patches
 */
generate = function (observer, invertible) {
    var emitTests = invertible;
    var observed = observer;
    var mirror = getMirror(observed.object);
    var temp;
    if (emitTests === undefined) {
        emitTests = false;
    }
    core.generateDiff(mirror.value, observed.object, observed.patches, '', emitTests);
    if (observed.patches.length) {
        core.applyPatch(mirror.value, observed.patches);
    }
    temp = observed.patches;
    if (temp.length > 0) {
        observed.patches = [];
        if (observed.callback) {
            observed.callback(temp);
        }
    }
    return temp;
};

module.exports = {
    observe: observe,
    unobserve: unobserve,
    generate: generate
};
