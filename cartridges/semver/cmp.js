'use strict';

var eq = require('./eq.js');
var neq = require('./neq.js');
var gt = require('./gt.js');
var gte = require('./gte.js');
var lt = require('./lt.js');
var lte = require('./lte.js');

/**
 * Compare two versions with an operator.
 *
 * @param {string|SemVer} a - left version
 * @param {string} op - comparison operator
 * @param {string|SemVer} b - right version
 * @param {Object|boolean} loose - parse options, or true for loose mode
 * @returns {boolean} comparison result
 */
function cmp(a, op, b, loose) {
    var left = a;
    var right = b;
    switch (op) {
        case '===':
            if (typeof left === 'object') {
                left = left.version;
            }
            if (typeof right === 'object') {
                right = right.version;
            }
            return left === right;
        case '!==':
            if (typeof left === 'object') {
                left = left.version;
            }
            if (typeof right === 'object') {
                right = right.version;
            }
            return left !== right;
        case '':
        case '=':
        case '==':
            return eq(left, right, loose);
        case '!=':
            return neq(left, right, loose);
        case '>':
            return gt(left, right, loose);
        case '>=':
            return gte(left, right, loose);
        case '<':
            return lt(left, right, loose);
        case '<=':
            return lte(left, right, loose);
        default:
            throw new TypeError('Invalid operator: ' + op);
    }
}

module.exports = cmp;
