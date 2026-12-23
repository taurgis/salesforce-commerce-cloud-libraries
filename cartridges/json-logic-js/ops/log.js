'use strict';

/**
 * Return the platform logger when the SFCC module can be loaded.
 *
 * @returns {Object|null} Logger, or null when it is unavailable
 */
function platformLogger() {
    var Logger;
    try {
        Logger = require('dw/system/Logger');
    } catch (err) {
        return null;
    }
    if (Logger && typeof Logger.debug === 'function') {
        return Logger;
    }
    return null;
}

/**
 * Log a value and return it.
 * SFCC has no console, so the value goes to dw/system/Logger when that module loads.
 * Jest and other hosts without that module use console when it exists.
 *
 * @param {*} a - value to log
 * @returns {*} the same value
 */
function log(a) {
    var Logger = platformLogger();
    var message;
    if (Logger) {
        message = typeof a === 'string' ? a : String(a);
        Logger.debug(message);
    } else if (typeof console !== 'undefined') {
        var sink = console;
        if (typeof sink.log === 'function') {
            sink.log(a);
        }
    }
    return a;
}

module.exports = log;
