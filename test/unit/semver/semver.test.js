var valid = require('../../../cartridges/semver/valid');
var clean = require('../../../cartridges/semver/clean');
var inc = require('../../../cartridges/semver/inc');
var compare = require('../../../cartridges/semver/compare');
var eq = require('../../../cartridges/semver/eq');
var gt = require('../../../cartridges/semver/gt');
var lt = require('../../../cartridges/semver/lt');
var satisfies = require('../../../cartridges/semver/satisfies');
var validRange = require('../../../cartridges/semver/validRange');
var truncate = require('../../../cartridges/semver/truncate');
var intersects = require('../../../cartridges/semver/intersects');
var SemVer = require('../../../cartridges/semver/SemVer');
var Range = require('../../../cartridges/semver/Range');
var Comparator = require('../../../cartridges/semver/Comparator');
var LRUCache = require('../../../cartridges/semver/internal/lrucache');

var comparisons = require('./fixtures/comparisons');
var equality = require('./fixtures/equality');
var invalidVersions = require('./fixtures/invalid-versions');
var validVersions = require('./fixtures/valid-versions');
var rangeInclude = require('./fixtures/range-include');
var rangeExclude = require('./fixtures/range-exclude');
var rangeParse = require('./fixtures/range-parse');
var increments = require('./fixtures/increments');
var truncations = require('./fixtures/truncations');
var rangeIntersection = require('./fixtures/range-intersection');

describe('semver', function () {
    test('valid versions parse to the upstream fields', function () {
        validVersions.forEach(function (row) {
            var parsed = new SemVer(row[0]);
            expect(parsed.major).toBe(row[1]);
            expect(parsed.minor).toBe(row[2]);
            expect(parsed.patch).toBe(row[3]);
            expect(parsed.prerelease).toEqual(row[4]);
            expect(parsed.build).toEqual(row[5]);
            expect(valid(row[0])).toBe(parsed.version);
        });
    });

    test('invalid versions return null', function () {
        invalidVersions.forEach(function (row) {
            expect(valid(row[0], row[2])).toBeNull();
        });
    });

    test('comparisons match the upstream fixture', function () {
        comparisons.forEach(function (row) {
            expect(compare(row[0], row[1], row[2])).toBe(1);
            expect(gt(row[0], row[1], row[2])).toBe(true);
            expect(lt(row[1], row[0], row[2])).toBe(true);
        });
    });

    test('equality matches the upstream fixture', function () {
        equality.forEach(function (row) {
            expect(eq(row[0], row[1], row[2])).toBe(true);
        });
    });

    test('included ranges satisfy their versions', function () {
        rangeInclude.forEach(function (row) {
            expect(satisfies(row[1], row[0], row[2])).toBe(true);
        });
    });

    test('excluded ranges reject their versions', function () {
        rangeExclude.forEach(function (row) {
            expect(satisfies(row[1], row[0], row[2])).toBe(false);
        });
    });

    test('validRange matches the upstream fixture', function () {
        rangeParse.forEach(function (row) {
            expect(validRange(row[0], row[2])).toBe(row[1]);
        });
    });

    test('inc matches the upstream fixture', function () {
        increments.forEach(function (row) {
            expect(inc(row[0], row[1], row[3], row[4], row[5])).toBe(row[2]);
        });
    });

    test('truncate matches the upstream fixture', function () {
        truncations.forEach(function (row) {
            expect(truncate(row[0], row[1])).toBe(row[2]);
        });
    });

    test('intersects matches the upstream fixture', function () {
        rangeIntersection.forEach(function (row) {
            expect(intersects(row[0], row[1])).toBe(row[2]);
        });
    });

    test('clean strips a leading v or equals', function () {
        expect(clean('  =v1.2.3  ')).toBe('1.2.3');
    });

    test('Range and Comparator keep the public constructors', function () {
        var range = new Range('^1.2.3');
        var comparator = new Comparator('>=1.2.3');
        expect(range.test('1.2.4')).toBe(true);
        expect(comparator.test('1.2.3')).toBe(true);
        expect(Comparator.ANY).toBeTruthy();
    });

    test('the range cache drops the least recently used entry', function () {
        var cache = new LRUCache();
        var i;
        for (i = 0; i < 1000; i++) {
            cache.set(String(i), i);
        }
        cache.get('0');
        cache.set('1000', 1000);
        expect(cache.get('1')).toBeUndefined();
        expect(cache.get('0')).toBe(0);
    });
});
