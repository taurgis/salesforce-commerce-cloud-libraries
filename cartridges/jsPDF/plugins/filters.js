'use strict';

/**
 * PDF stream filters. FlateEncode loads the deflate module on first use.
 * ASCII filters follow jsPDF 1.5.3 src/modules/filters.js (Aras Abbasi, MIT).
 */

var deflate;

/**
 * @returns {Function} deflate implementation
 */
function loadDeflate() {
    if (!deflate) {
        deflate = require('../libs/deflate');
    }
    return deflate;
}

/**
 * @param {string} data - binary string
 * @returns {string} zlib stream
 */
function flateEncode(data) {
    return loadDeflate()(data);
}

/**
 * Attach processDataByFilters to the jsPDF API.
 * @param {Object} api - jsPDF API
 * @returns {Object} the same API
 */
function filters(api) {
    var target = api;
    /**
     * Apply a PDF filter chain.
     * @param {string} origData - stream bytes
     * @param {Array|string} filterChain - filter names
     * @returns {Object} data and reverseChain
     */
    target.processDataByFilters = function (origData, filterChain) {
        var i;
        var data = origData || '';
        var reverseChain = [];
        var chain = filterChain || [];
        var name;
        if (typeof chain === 'string') {
            chain = [chain];
        }
        for (i = 0; i < chain.length; i += 1) {
            name = chain[i];
            if (name === 'FlateEncode' || name === '/FlateEncode') {
                data = flateEncode(data);
                reverseChain.push('/FlateDecode');
            } else {
                throw new Error('The filter "' + name + '" is not implemented');
            }
        }
        reverseChain.reverse();
        return {
            data: data,
            reverseChain: reverseChain.join(' ')
        };
    };

    /**
     * Compress a binary string with FlateDecode.
     * @param {string} data - raw bytes
     * @returns {string} zlib stream
     */
    target.flateEncode = flateEncode;
    return target;
}

module.exports = filters;
