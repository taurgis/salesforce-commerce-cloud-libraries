'use strict';

/**
 * Replace Math.random with a fixed xorshift sequence.
 * Chance builds a new generator from Math.random on every draw, so the
 * sequence has to be the same on Node and on Rhino.
 * @param {number} seed - any integer
 * @returns {Function} restores the previous Math.random
 */
function install(seed) {
    var x = seed >>> 0;
    var previous = Math.random;

    /**
     * @returns {number} the next value in [0, 1)
     */
    function random() {
        x ^= (x << 13);
        x ^= (x >>> 17);
        x ^= (x << 5);
        return (x >>> 0) / 4294967296;
    }

    /**
     * @returns {void}
     */
    function restore() {
        Math.random = previous;
    }

    Math.random = random;
    return restore;
}

module.exports = {
    install: install
};
