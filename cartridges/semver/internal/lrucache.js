'use strict';

/**
 * Least-recently-used cache used by range parsing.
 * Implemented without Map, which this Rhino port does not assume.
 */
function LRUCache() {
    this.max = 1000;
    this.map = {};
    this.order = [];
}

/**
 * @param {string} key - cache key
 * @returns {*} the cached value, or undefined
 */
LRUCache.prototype.get = function (key) {
    var value;
    var index;
    if (!Object.prototype.hasOwnProperty.call(this.map, key)) {
        return undefined;
    }
    value = this.map[key];
    index = this.order.indexOf(key);
    if (index !== -1) {
        this.order.splice(index, 1);
    }
    this.order.push(key);
    return value;
};

/**
 * @param {string} key - cache key
 * @returns {boolean} whether the key was present
 */
LRUCache.prototype.delete = function (key) {
    var index;
    if (!Object.prototype.hasOwnProperty.call(this.map, key)) {
        return false;
    }
    delete this.map[key];
    index = this.order.indexOf(key);
    if (index !== -1) {
        this.order.splice(index, 1);
    }
    return true;
};

/**
 * @param {string} key - cache key
 * @param {*} value - value to store
 * @returns {Object} this cache
 */
LRUCache.prototype.set = function (key, value) {
    var deleted = this.delete(key);
    var firstKey;
    if (!deleted && value !== undefined) {
        if (this.order.length >= this.max) {
            firstKey = this.order[0];
            this.delete(firstKey);
        }
        this.map[key] = value;
        this.order.push(key);
    }
    return this;
};

module.exports = LRUCache;
