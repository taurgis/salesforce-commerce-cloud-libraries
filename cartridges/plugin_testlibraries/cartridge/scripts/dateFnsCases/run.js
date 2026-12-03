'use strict';

var equal = require('./equal');
var clock = require('./clock');

var groups = [
    require('./groups/addSub'),
    require('./groups/difference'),
    require('./groups/intervals'),
    require('./groups/startEnd'),
    require('./groups/get'),
    require('./groups/is'),
    require('./groups/set'),
    require('./groups/formatParse'),
    require('./groups/weekday'),
    require('./groups/convert'),
    require('./groups/misc'),
    require('./groups/breaking'),
    require('./groups/hand')
];

var cache = {};

/**
 * Load one date-fns entry. `name` may be `addDays`, `fp/addDays`, or `serverOffSet`.
 * @param {string} name - module id under the date-fns cartridge
 * @returns {Function} the exported function
 */
function load(name) {
    if (!cache[name]) cache[name] = require('date-fns/' + name);
    return cache[name];
}

/**
 * Clear locale and week defaults so one case cannot leak into the next.
 * @returns {void}
 */
function resetDefaults() {
    var current;
    var reset;
    var keys;
    var index;
    try {
        current = load('getDefaultOptions')();
    } catch (error) {
        return;
    }
    keys = Object.keys(current);
    if (!keys.length) return;
    reset = {};
    for (index = 0; index < keys.length; index += 1) reset[keys[index]] = undefined;
    load('setDefaultOptions')(reset);
}

/**
 * Every case from the group files.
 * @returns {Array<Object>} cases
 */
function collect() {
    var cases = [];
    var index;
    var list;
    var cursor;
    for (index = 0; index < groups.length; index += 1) {
        list = groups[index]();
        for (cursor = 0; cursor < list.length; cursor += 1) cases.push(list[cursor]);
    }
    return cases;
}

/**
 * Run one case and return its pass/fail record.
 * @param {Object} item - a case from a group file
 * @returns {Object} the record
 */
function runOne(item) {
    var restore = null;
    var started = clock.now();
    var fn;
    var actual;
    var expected;
    var pass = false;
    var message = '';
    var threw = null;
    resetDefaults();
    try {
        fn = load(item.name);
        if (item.clock) restore = clock.install(item.clock);
        if (item.throws) {
            try {
                item.run(fn);
            } catch (error) {
                threw = error;
            }
            pass = !!threw && (threw.name === item.throws || String(threw).indexOf(item.throws) !== -1);
            if (pass && item.message) {
                pass = String(threw.message || threw).indexOf(item.message) !== -1;
            }
            if (!pass) {
                message = threw ? String(threw.message || threw) : 'did not throw';
            }
            actual = threw ? (threw.name + ': ' + String(threw.message || threw)) : undefined;
            expected = item.throws + (item.message ? ': ' + item.message : '');
        } else if (item.invalid) {
            actual = item.run(fn);
            pass = actual instanceof Date && isNaN(actual.getTime());
            expected = 'Invalid Date';
            if (!pass) message = 'expected an Invalid Date';
        } else {
            actual = item.run(fn);
            expected = item.expected();
            pass = equal.same(actual, expected);
            if (!pass) message = 'result did not match the upstream assertion';
        }
    } catch (error) {
        pass = false;
        message = String(error && error.message ? error.message : error);
        if (actual === undefined) actual = message;
    } finally {
        if (restore) restore();
        resetDefaults();
    }
    return {
        name: item.name,
        label: item.label,
        source: item.source,
        input: item.input,
        legacy: item.legacy,
        pass: pass,
        expected: equal.describeValue(expected),
        actual: equal.describeValue(actual),
        message: message,
        raw: actual,
        timeToExecute: (clock.now() - started) + 'ms'
    };
}

/**
 * Run every case. The summary is `{ total, passed, failed, failures }`.
 * @returns {Object} summary, legacy entries, and per-case records
 */
function run() {
    var cases = collect();
    var results = [];
    var failures = [];
    var legacy = {};
    var names = {};
    var index;
    var outcome;
    var passed = 0;
    for (index = 0; index < cases.length; index += 1) {
        outcome = runOne(cases[index]);
        results.push({
            name: outcome.name,
            label: outcome.label,
            source: outcome.source,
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
                result: outcome.raw,
                timeToExecute: outcome.timeToExecute,
                expected: outcome.expected,
                pass: outcome.pass
            };
        }
    }
    return {
        summary: {
            total: cases.length,
            passed: passed,
            failed: failures.length,
            failures: failures,
            functions: Object.keys(names).length
        },
        currentDate: equal.describeValue(new Date(2014, 8, 1)),
        legacy: legacy,
        cases: results
    };
}

module.exports = {
    collect: collect,
    runOne: runOne,
    run: run
};
