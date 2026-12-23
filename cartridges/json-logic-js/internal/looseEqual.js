'use strict';

/**
 * Abstract equality used by the == and != operators.
 * @param {*} a - left value
 * @param {*} b - right value
 * @returns {boolean} true when the values are loosely equal
  */
/**
 * Name the runtime type, treating null separately.
 * @param {*} value - value to classify
 * @returns {string} type name
 */
function typeOf(value) {
    if (value === null) {
        return 'null';
    }
    return typeof value;
}

/**
 * Convert an object to a primitive the way == does.
 * @param {*} value - value to convert
 * @returns {*} primitive value
 */
function toPrimitive(value) {
    var converted;
    if (value === null || (typeof value !== 'object' && typeof value !== 'function')) {
        return value;
    }
    if (typeof value.valueOf === 'function') {
        converted = value.valueOf();
        if (converted === null || (typeof converted !== 'object' && typeof converted !== 'function')) {
            return converted;
        }
    }
    return String(value);
}

/**
 * Abstract equality used by the == and != operators.
 * @param {*} a - left value
 * @param {*} b - right value
 * @returns {boolean} true when the values are loosely equal
 */
function looseEqual(a, b) {
    var leftType = typeOf(a);
    var rightType = typeOf(b);
    if (leftType === rightType) {
        return a === b;
    }
    if ((leftType === 'null' && rightType === 'undefined') || (leftType === 'undefined' && rightType === 'null')) {
        return true;
    }
    if (leftType === 'number' && rightType === 'string') {
        return looseEqual(a, Number(b));
    }
    if (leftType === 'string' && rightType === 'number') {
        return looseEqual(Number(a), b);
    }
    if (leftType === 'boolean') {
        return looseEqual(Number(a), b);
    }
    if (rightType === 'boolean') {
        return looseEqual(a, Number(b));
    }
    if ((leftType === 'string' || leftType === 'number') && (rightType === 'object' || rightType === 'function')) {
        return looseEqual(a, toPrimitive(b));
    }
    if ((rightType === 'string' || rightType === 'number') && (leftType === 'object' || leftType === 'function')) {
        return looseEqual(toPrimitive(a), b);
    }
    return false;
}

module.exports = looseEqual;
