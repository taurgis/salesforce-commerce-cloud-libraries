'use strict';

var isArray = require('./internal/isArray.js');
var isLogic = require('./is_logic.js');
var getOperator = require('./get_operator.js');
var getValues = require('./get_values.js');

/**
 * Return true when a rule matches a pattern.
 *
 * @param {*} rule - rule to test
 * @param {*} pattern - pattern
 * @returns {boolean} true when the rule matches
 */
function ruleLike(rule, pattern) {
    var patternOp;
    var ruleOp;
    var i;
    if (pattern === rule) {
        return true;
    }
    if (pattern === '@') {
        return true;
    }
    if (pattern === 'number') {
        return typeof rule === 'number';
    }
    if (pattern === 'string') {
        return typeof rule === 'string';
    }
    if (pattern === 'array') {
        return isArray(rule) && !isLogic(rule);
    }
    if (isLogic(pattern)) {
        if (isLogic(rule)) {
            patternOp = getOperator(pattern);
            ruleOp = getOperator(rule);
            if (patternOp === '@' || patternOp === ruleOp) {
                return ruleLike(getValues(rule), getValues(pattern));
            }
        }
        return false;
    }
    if (isArray(pattern)) {
        if (isArray(rule)) {
            if (pattern.length !== rule.length) {
                return false;
            }
            for (i = 0; i < pattern.length; i += 1) {
                if (!ruleLike(rule[i], pattern[i])) {
                    return false;
                }
            }
            return true;
        }
        return false;
    }
    return false;
}

module.exports = ruleLike;
