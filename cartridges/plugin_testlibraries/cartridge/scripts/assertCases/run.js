'use strict';

var equal = require('../dateFnsCases/equal');
var seedRandom = require('./seedRandom');

/**
 * JSON drops undefined array holes and object values, so compare that form.
 * @param {*} value - a case result
 * @returns {*} the value with undefined removed the way JSON would
 */
function normalize(value) {
    var keys;
    var index;
    var described;
    if (value === undefined) return null;
    if (Array.isArray(value)) {
        described = [];
        for (index = 0; index < value.length; index += 1) described.push(normalize(value[index]));
        return described;
    }
    if (value instanceof Date) return value;
    if (value && typeof value === 'object') {
        described = {};
        keys = Object.keys(value);
        for (index = 0; index < keys.length; index += 1) {
            if (value[keys[index]] !== undefined) {
                described[keys[index]] = normalize(value[keys[index]]);
            }
        }
        return described;
    }
    return value;
}

/**
 * Load a cartridge module, with a cache so a file is compiled once.
 * @param {Object} cache - name to exports
 * @param {string} id - module id, for example lodash/add
 * @returns {*} the module exports
 */
function loadCached(cache, id) {
    var stored = cache;
    if (!Object.prototype.hasOwnProperty.call(stored, id)) {
        stored[id] = require(id);
    }
    return stored[id];
}

/**
 * Run one case.
 * @param {Object} item - case definition
 * @param {Function} load - resolves the case name to the function under test
 * @returns {Object} the pass/fail record
 */
function runOne(item, load) {
    var started = Date.now();
    var fn;
    var actual;
    var expected;
    var pass = false;
    var message = '';
    var threw = null;
    var restore = null;
    try {
        if (item.seed) restore = seedRandom.install(item.seed);
        else if (item.prepare) restore = item.prepare();
        fn = load(item.name);
        if (item.throws) {
            try {
                if (item.run) item.run(fn);
                else fn.apply(null, item.args || []);
            } catch (error) {
                threw = error;
            }
            pass = !!threw && (threw.name === item.throws || String(threw).indexOf(item.throws) !== -1);
            if (pass && item.message) {
                pass = String(threw.message || threw).indexOf(item.message) !== -1;
            }
            if (!pass) message = threw ? String(threw.message || threw) : 'did not throw';
            actual = threw ? (threw.name + ': ' + String(threw.message || threw)) : undefined;
            expected = item.throws + (item.message ? ': ' + item.message : '');
        } else {
            actual = item.run ? item.run(fn) : fn.apply(null, item.args || []);
            expected = item.expected();
            pass = equal.same(normalize(actual), normalize(expected));
            if (!pass) message = 'result did not match the expected value';
        }
    } catch (error) {
        pass = false;
        message = String(error && error.message ? error.message : error);
        if (actual === undefined) actual = message;
    } finally {
        if (restore) restore();
    }
    return {
        name: item.name,
        label: item.label,
        input: item.input,
        legacy: item.legacy,
        pass: pass,
        expected: equal.describeValue(expected),
        actual: equal.describeValue(actual),
        message: message,
        raw: actual,
        timeToExecute: (Date.now() - started) + 'ms'
    };
}

/**
 * Run every case. Summary is `{ total, passed, failed, failures, functions }`.
 * @param {Array<Object>} items - cases
 * @param {Function} load - resolves a case name
 * @param {Array<string>} legacyOrder - response keys to keep, in order
 * @returns {Object} summary, legacy entries, cases, and the JSON body
 */
function run(items, load, legacyOrder) {
    var results = [];
    var failures = [];
    var legacy = {};
    var names = {};
    var index;
    var outcome;
    var passed = 0;
    var body;
    var key;
    for (index = 0; index < items.length; index += 1) {
        outcome = runOne(items[index], load);
        results.push({
            name: outcome.name,
            label: outcome.label,
            input: outcome.input,
            expected: outcome.expected,
            actual: outcome.actual,
            pass: outcome.pass
        });
        names[outcome.name] = true;
        if (outcome.pass) passed += 1;
        else {
            failures.push({
                name: outcome.name,
                label: outcome.label,
                input: outcome.input,
                expected: outcome.expected,
                actual: outcome.actual,
                message: outcome.message
            });
        }
        if (outcome.legacy) {
            legacy[outcome.legacy] = {
                result: equal.describeValue(outcome.raw),
                timeToExecute: outcome.timeToExecute,
                expected: outcome.expected,
                pass: outcome.pass
            };
        }
    }
    body = {
        summary: {
            total: items.length,
            passed: passed,
            failed: failures.length,
            failures: failures,
            functions: Object.keys(names).length
        }
    };
    for (index = 0; index < legacyOrder.length; index += 1) {
        key = legacyOrder[index];
        if (Object.prototype.hasOwnProperty.call(legacy, key)) body[key] = legacy[key];
    }
    body.cases = results;
    return {
        summary: body.summary,
        legacy: legacy,
        cases: results,
        body: body
    };
}

module.exports = {
    loadCached: loadCached,
    runOne: runOne,
    run: run
};
