var Big = require('../../../cartridges/big.js/Big');

global.Big = Big;

/**
 * Minimal upstream test harness used by the copied big.js method files.
 * @returns {Function} test collector
 */
function createTest() {
    var count;
    var passed;

    function fail(n, expected, actual) {
        throw new Error('Test number ' + n + ' failed. Expected: ' + expected + ' Actual: ' + actual);
    }

    function isBigZero(n) {
        return n && n.c && n.c.length === 1 && n.c[0] === 0 && n.e === 0 && (n.s === 1 || n.s === -1);
    }

    function test(name, func) {
        passed = 0;
        count = 0;
        func();
        test.result = [passed, count];
        test.lastName = name;
    }

    test.areEqual = function (expected, actual) {
        count += 1;
        if (expected === actual || (expected !== expected && actual !== actual)) {
            passed += 1;
        } else {
            fail(count, expected, actual);
        }
    };

    test.isException = function (func) {
        var actual;
        count += 1;
        try {
            func();
        } catch (e) {
            actual = e;
        }
        if (actual instanceof Error && /\[big\.js\]/.test(actual.message)) {
            passed += 1;
        } else {
            fail(count, 'exception', actual || 'no exception');
        }
    };

    test.isNegativeZero = function (actual) {
        count += 1;
        if (isBigZero(actual) && actual.s === -1) {
            passed += 1;
        } else {
            fail(count, 'negative zero', actual);
        }
    };

    test.isPositiveZero = function (actual) {
        count += 1;
        if (isBigZero(actual) && actual.s === 1) {
            passed += 1;
        } else {
            fail(count, 'positive zero', actual);
        }
    };

    test.isTrue = function (actual) {
        count += 1;
        if (actual === true) {
            passed += 1;
        } else {
            fail(count, 'true', actual);
        }
    };

    return test;
}

global.test = createTest();
module.exports = global.test;
