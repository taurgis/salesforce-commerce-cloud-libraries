'use strict';

var isArray = require('./internal/isArray.js');
var has = require('./internal/has.js');
var operations = require('./internal/operations.js');
var control = require('./internal/control.js');
var isLogic = require('./is_logic.js');
var getOperator = require('./get_operator.js');
var getVar = require('./ops/getVar.js');
var missing = require('./ops/missing.js');
var missingSome = require('./ops/missingSome.js');
var register = require('./internal/register.js');

register();

/**
 * Evaluate a JsonLogic rule against data.
 *
 * @param {*} logic - rule, array of rules, or primitive
 * @param {*} data - data object
 * @returns {*} result
 */
function apply(logic, data) {
    var mapped;
    var i;
    var op;
    var values;
    var evaluated;
    var subOps;
    var operation;

    if (isArray(logic)) {
        mapped = [];
        for (i = 0; i < logic.length; i += 1) {
            mapped.push(apply(logic[i], data));
        }
        return mapped;
    }
    if (!isLogic(logic)) {
        return logic;
    }

    op = getOperator(logic);
    values = logic[op];
    if (!isArray(values)) {
        values = [values];
    }

    if (op === 'if' || op === '?:') {
        return control.evaluateIf(values, data, apply);
    }
    if (op === 'and') {
        return control.evaluateAnd(values, data, apply);
    }
    if (op === 'or') {
        return control.evaluateOr(values, data, apply);
    }
    if (op === 'filter') {
        return control.evaluateFilter(values, data, apply);
    }
    if (op === 'map') {
        return control.evaluateMap(values, data, apply);
    }
    if (op === 'reduce') {
        return control.evaluateReduce(values, data, apply);
    }
    if (op === 'all') {
        return control.evaluateAll(values, data, apply);
    }
    if (op === 'none') {
        return control.evaluateNone(values, data, apply);
    }
    if (op === 'some') {
        return control.evaluateSome(values, data, apply);
    }

    evaluated = [];
    for (i = 0; i < values.length; i += 1) {
        evaluated.push(apply(values[i], data));
    }

    if (op === 'var') {
        return getVar(data, evaluated[0], evaluated[1]);
    }
    if (op === 'missing') {
        return missing.apply(null, [data].concat(evaluated));
    }
    if (op === 'missing_some') {
        return missingSome(data, evaluated[0], evaluated[1]);
    }

    if (has(operations, op) && typeof operations[op] === 'function') {
        return operations[op].apply(data, evaluated);
    }
    if (op.indexOf('.') > 0) {
        subOps = String(op).split('.');
        operation = operations;
        for (i = 0; i < subOps.length; i += 1) {
            if (!has(operation, subOps[i])) {
                throw new Error('Unrecognized operation ' + op + ' (failed at ' + subOps.slice(0, i + 1).join('.') + ')');
            }
            operation = operation[subOps[i]];
        }
        return operation.apply(data, evaluated);
    }

    throw new Error('Unrecognized operation ' + op);
}

module.exports = apply;
