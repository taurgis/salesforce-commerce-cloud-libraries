'use strict';

/**
 * Debug logging is a no-op on SFCC. The upstream logger reads
 * process.env.NODE_DEBUG and writes to console.error.
 */
function debug() {}

module.exports = debug;
