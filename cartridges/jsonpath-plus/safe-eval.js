'use strict';

/*!
 * jsonpath-plus 11.3.0 safe evaluator, ported for Salesforce B2C Commerce Rhino.
 * https://github.com/JSONPath-Plus/JSONPath
 * MIT licensed. See LICENSE.
 *
 * Default filter evaluator. Does not call eval or the Function constructor.
 * Loaded on the first ?() or () expression when eval is "safe".
 */

var jsep = require('./jsep.js');
var hasOwn = Object.prototype.hasOwnProperty;

var BLOCKED_PROTO_PROPERTIES = Object.create(null);
var blockedProtoNames = [
    'constructor',
    'prototype',
    '__proto__',
    '__defineGetter__',
    '__defineSetter__',
    '__lookupGetter__',
    '__lookupSetter__'
];
var blockedProtoIndex;
for (blockedProtoIndex = 0; blockedProtoIndex < blockedProtoNames.length; blockedProtoIndex += 1) {
    BLOCKED_PROTO_PROPERTIES[blockedProtoNames[blockedProtoIndex]] = true;
}

/**
 * Collect function values that must not be invoked from a filter.
 * @returns {Array<Function>} blocked functions
 */
function collectBlockedFunctions() {
    var blocked = [];
    var names = ['constructor', '__defineGetter__', '__defineSetter__', '__lookupGetter__', '__lookupSetter__'];
    var i;
    var value;
    blocked.push(Function);
    blocked.push(Function.prototype.call);
    blocked.push(Function.prototype.apply);
    blocked.push(Function.prototype.bind);
    blocked.asyncName = ['Async', 'Function'].join('');
    blocked.generatorName = ['Generator', 'Function'].join('');
    blocked.asyncGeneratorName = ['Async', 'Generator', 'Function'].join('');
    if (typeof Reflect !== 'undefined') {
        if (typeof Reflect.apply === 'function') blocked.push(Reflect.apply);
        if (typeof Reflect.construct === 'function') blocked.push(Reflect.construct);
    }
    for (i = 0; i < names.length; i += 1) {
        value = Object.prototype[names[i]];
        if (typeof value === 'function') blocked.push(value);
    }
    return blocked;
}

var BLOCKED_FUNCTIONS = collectBlockedFunctions();

/**
 * Whether value is a blocked function constructor or helper.
 * @param {*} value - candidate
 * @returns {boolean} true when blocked
 */
function isBlockedFunction(value) {
    var i;
    var name;
    if (typeof value !== 'function') return false;
    for (i = 0; i < BLOCKED_FUNCTIONS.length; i += 1) {
        if (BLOCKED_FUNCTIONS[i] === value) return true;
    }
    name = value.name;
    return name === BLOCKED_FUNCTIONS.asyncName
        || name === BLOCKED_FUNCTIONS.generatorName
        || name === BLOCKED_FUNCTIONS.asyncGeneratorName;
}

/**
 * Guarded property read used by filters and nested selectors.
 * @param {*} obj - receiver
 * @param {string} prop - property name
 * @returns {*} property value
 */
function getSafeProperty(obj, prop) {
    var result;
    if (obj === undefined || obj === null) {
        throw new TypeError(
            'Cannot read properties of ' + obj + ' (reading \'' + prop + '\')'
        );
    }
    if (!hasOwn.call(obj, prop) && hasOwn.call(BLOCKED_PROTO_PROPERTIES, prop)) {
        throw new TypeError(
            'Cannot read properties of ' + obj + ' (reading \'' + prop + '\')'
        );
    }
    result = obj[prop];
    if (isBlockedFunction(result)) {
        throw new TypeError('Function constructor is disabled');
    }
    return result;
}

/**
 * JavaScript loose equality, used by the == and != filter operators.
 * @param {*} left - left value
 * @param {*} right - right value
 * @returns {boolean} whether the values are loosely equal
 */
function looseEqual(left, right) {
    var leftType = typeof left;
    var rightType = typeof right;
    if (left === right) return true;
    if (left === null || left === undefined || right === null || right === undefined) {
        return (left === null || left === undefined) && (right === null || right === undefined);
    }
    if (leftType === rightType) return false;
    if (leftType === 'number' && rightType === 'string') return left === Number(right);
    if (leftType === 'string' && rightType === 'number') return Number(left) === right;
    if (leftType === 'boolean') return looseEqual(Number(left), right);
    if (rightType === 'boolean') return looseEqual(left, Number(right));
    if ((leftType === 'object' || leftType === 'function') && (rightType === 'string' || rightType === 'number')) {
        return looseEqual(left.valueOf(), right);
    }
    if ((rightType === 'object' || rightType === 'function') && (leftType === 'string' || leftType === 'number')) {
        return looseEqual(left, right.valueOf());
    }
    return false;
}

/**
 * Whether value is a finite integer.
 * @param {number} value - candidate
 * @returns {boolean} true when value is an integer
 */
function isIntegerValue(value) {
    return typeof value === 'number' && isFinite(value) && Math.floor(value) === value;
}

/**
 * Raise base to a non-negative integer exponent by squaring.
 * @param {number} base - base
 * @param {number} exponent - non-negative integer exponent
 * @returns {number} power
 */
function integerPower(base, exponent) {
    var result = 1;
    var factor = base;
    var exp = exponent;
    while (exp > 0) {
        if (exp % 2 === 1) result *= factor;
        factor *= factor;
        exp = Math.floor(exp / 2);
    }
    return result;
}

/**
 * Raise left to the power of right in ES5, matching the ** operator.
 * @param {*} left - base
 * @param {*} right - exponent
 * @returns {number} power
 */
function raiseToPower(left, right) {
    var base = Number(left);
    var exponent = Number(right);
    var absBase;
    var odd;
    var powered;
    if (isNaN(exponent)) return NaN;
    if (exponent === 0) return 1;
    if (isNaN(base)) return NaN;
    absBase = Math.abs(base);
    odd = isIntegerValue(exponent) && Math.abs(exponent % 2) === 1;
    if (base === Infinity) return exponent > 0 ? Infinity : 0;
    if (base === -Infinity) {
        if (exponent > 0) return odd ? -Infinity : Infinity;
        return odd ? -0 : 0;
    }
    if (base === 0) {
        if ((1 / base) === Infinity) return exponent > 0 ? 0 : Infinity;
        if (exponent > 0) return odd ? -0 : 0;
        return odd ? -Infinity : Infinity;
    }
    if (exponent === Infinity) {
        if (absBase > 1) return Infinity;
        if (absBase === 1) return NaN;
        return 0;
    }
    if (exponent === -Infinity) {
        if (absBase > 1) return 0;
        if (absBase === 1) return NaN;
        return Infinity;
    }
    if (isIntegerValue(exponent)) {
        powered = integerPower(base, Math.abs(exponent));
        if (exponent < 0) return 1 / powered;
        return powered;
    }
    if (base < 0) return NaN;
    return Math.exp(exponent * Math.log(base));
}

/**
 * Apply a binary operator. The right side is a thunk so ||, &&, and ?? can short-circuit.
 * @param {string} operator - operator
 * @param {*} left - left value
 * @param {Function} rightThunk - evaluates the right side
 * @returns {*} result
 */
function applyBinary(operator, left, rightThunk) {
    var right;
    if (operator === '||') return left || rightThunk();
    if (operator === '??') {
        return (left === null || left === undefined) ? rightThunk() : left;
    }
    if (operator === '&&') return left && rightThunk();
    right = rightThunk();
    if (operator === '|') return left | right;
    if (operator === '^') return left ^ right;
    if (operator === '&') return left & right;
    if (operator === '==') return looseEqual(left, right);
    if (operator === '!=') return !looseEqual(left, right);
    if (operator === '===') return left === right;
    if (operator === '!==') return left !== right;
    if (operator === '<') return left < right;
    if (operator === '>') return left > right;
    if (operator === '<=') return left <= right;
    if (operator === '>=') return left >= right;
    if (operator === '<<') return left << right;
    if (operator === '>>') return left >> right;
    if (operator === '>>>') return left >>> right;
    if (operator === '+') return left + right;
    if (operator === '-') return left - right;
    if (operator === '*') return left * right;
    if (operator === '/') return left / right;
    if (operator === '%') return left % right;
    if (operator === '**') return raiseToPower(left, right);
    throw new SyntaxError('Unknown binary operator: ' + operator);
}

/**
 * Evaluate an AST against a substitution map.
 * @param {Object} ast - jsep node
 * @param {Object} subs - sandbox values
 * @returns {*} result
 */
function evalAst(ast, subs) {
    var scope = subs;
    var i;
    var last;
    var expr;
    var prop;
    var obj;
    var result;
    var args;
    var func;
    var id;
    var value;
    var elements;
    switch (ast.type) {
        case 'BinaryExpression':
        case 'LogicalExpression':
            return applyBinary(
                ast.operator,
                evalAst(ast.left, scope),
                function () { return evalAst(ast.right, scope); }
            );
        case 'Compound':
            for (i = 0; i < ast.body.length; i += 1) {
                if (
                    ast.body[i].type === 'Identifier'
                    && (ast.body[i].name === 'var' || ast.body[i].name === ['l', 'e', 't'].join('') || ast.body[i].name === ['c', 'o', 'n', 's', 't'].join(''))
                    && hasOwn.call(ast.body, i + 1)
                    && ast.body[i + 1].type === 'AssignmentExpression'
                ) {
                    i += 1;
                }
                expr = ast.body[i];
                last = evalAst(expr, scope);
            }
            return last;
        case 'ConditionalExpression':
            return evalAst(ast.test, scope)
                ? evalAst(ast.consequent, scope)
                : evalAst(ast.alternate, scope);
        case 'Identifier':
            if (hasOwn.call(scope, ast.name)) {
                return scope[ast.name];
            }
            throw new ReferenceError(ast.name + ' is not defined');
        case 'Literal':
            return ast.value;
        case 'MemberExpression':
            prop = String(
                ast.computed
                    ? evalAst(ast.property, scope)
                    : ast.property.name
            );
            obj = evalAst(ast.object, scope);
            result = getSafeProperty(obj, prop);
            if (typeof result === 'function') {
                return result.bind(obj);
            }
            return result;
        case 'UnaryExpression':
            if (ast.operator === '-') return -evalAst(ast.argument, scope);
            if (ast.operator === '!') return !evalAst(ast.argument, scope);
            if (ast.operator === '~') return ~evalAst(ast.argument, scope);
            if (ast.operator === '+') return +evalAst(ast.argument, scope);
            if (ast.operator === 'typeof') return typeof evalAst(ast.argument, scope);
            if (ast.operator === 'void') {
                return undefined;
            }
            throw new SyntaxError('Unknown unary operator: ' + ast.operator);
        case 'ArrayExpression':
            elements = [];
            for (i = 0; i < ast.elements.length; i += 1) {
                elements.push(evalAst(ast.elements[i], scope));
            }
            return elements;
        case 'CallExpression':
            args = [];
            for (i = 0; i < ast.arguments.length; i += 1) {
                args.push(evalAst(ast.arguments[i], scope));
            }
            func = evalAst(ast.callee, scope);
            if (isBlockedFunction(func)) {
                throw new Error('Function constructor is disabled');
            }
            for (i = 0; i < args.length; i += 1) {
                if (isBlockedFunction(args[i])) {
                    throw new Error('Function constructor is disabled');
                }
            }
            return func.apply(null, args);
        case 'AssignmentExpression':
            if (ast.left.type !== 'Identifier') {
                throw new SyntaxError('Invalid left-hand side in assignment');
            }
            id = ast.left.name;
            value = evalAst(ast.right, scope);
            scope[id] = value;
            return scope[id];
        default:
            throw new SyntaxError('Unexpected expression');
    }
}

/**
 * Copy enumerable own properties onto a prototypeless object.
 * @param {Object} context - caller sandbox
 * @returns {Object} isolated map
 */
function copyContext(context) {
    var keyMap = Object.create(null);
    var keys;
    var i;
    if (!context) return keyMap;
    keys = Object.keys(context);
    for (i = 0; i < keys.length; i += 1) {
        keyMap[keys[i]] = context[keys[i]];
    }
    return keyMap;
}

/**
 * Compiled safe script, matching the VM.Script shape used by jsonpath-plus.
 * @param {string} expr - rewritten expression
 * @constructor
 */
function SafeScript(expr) {
    this.code = expr;
    this.ast = jsep(this.code);
}

/**
 * Evaluate the compiled script with the given sandbox.
 * @param {Object} context - sandbox
 * @returns {*} result
 */
SafeScript.prototype.runInNewContext = function (context) {
    return evalAst(this.ast, copyContext(context));
};

module.exports = {
    SafeScript: SafeScript,
    getSafeProperty: getSafeProperty
};
