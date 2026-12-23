var moment = require('../../../cartridges/moment/moment');

describe('moment compatibility', function () {
    test('Object.keys matches the previous build for a moment and a duration', function () {
        expect(Object.keys(moment('2014-09-01T12:30:45.000')).sort()).toEqual([
            '_d',
            '_f',
            '_i',
            '_isAMomentObject',
            '_isUTC',
            '_isValid',
            '_locale',
            '_pf'
        ]);
        expect(Object.keys(moment()).sort()).toEqual([
            '_d',
            '_isAMomentObject',
            '_isUTC',
            '_isValid',
            '_locale',
            '_pf'
        ]);
        expect(Object.keys(moment.utc()).sort()).toEqual([
            '_d',
            '_isAMomentObject',
            '_isUTC',
            '_isValid',
            '_locale',
            '_offset',
            '_pf'
        ]);
        expect(Object.keys(moment.duration({ months: 1, days: 2, milliseconds: 3 })).sort()).toEqual([
            '_data',
            '_days',
            '_isValid',
            '_locale',
            '_milliseconds',
            '_months'
        ]);
    });

    test('underscore fields stay readable', function () {
        var value = moment('2024-03-15T10:30:00Z');
        expect(value._d instanceof Date).toBe(true);
        expect(value._i).toBe('2024-03-15T10:30:00Z');
        expect(value._isAMomentObject).toBe(true);
        expect(value._isUTC).toBe(false);
        expect(moment.duration({ months: 2 })._months).toBe(2);
    });

    test('isMoment accepts a plain object marked as a moment', function () {
        expect(moment.isMoment({ _isAMomentObject: true })).toBe(true);
        expect(moment.isMoment({})).toBe(false);
        expect(moment.isMoment(moment())).toBe(true);
    });

    test('moment.lang(null) does not throw', function () {
        var previous = moment.locale();
        expect(function () {
            moment.lang(null);
        }).not.toThrow();
        moment.locale(previous);
    });

    test('locale switching loads Dutch', function () {
        var previous = moment.locale();
        moment.locale('nl');
        expect(moment('2019-12-05').format('MMMM')).toBe('december');
        moment.locale(previous);
    });
});
