var assert = require('assert');

var format = require('../../../cartridges/date-fns/format');
var parse = require('../../../cartridges/date-fns/parse');
var areIntervalsOverlapping = require('../../../cartridges/date-fns/areIntervalsOverlapping');
var eachDayOfInterval = require('../../../cartridges/date-fns/eachDayOfInterval');
var nl = require('../../../cartridges/date-fns/locale/nl/index');
var enUS = require('../../../cartridges/date-fns/locale/en-US/index');

describe('date-fns 2.30', function () {
    it('formats a date and a Dutch month name', function () {
        assert.strictEqual(format(new Date(2014, 6, 2, 15), "h 'o''clock'"), "3 o'clock");
        assert.strictEqual(format(new Date(2014, 6, 2), 'dd MMMM yyyy', { locale: nl }), '02 juli 2014');
        assert.strictEqual(format(new Date(2014, 6, 2), 'MMMM', { locale: enUS }), 'July');
    });

    it('parses a format string', function () {
        var parsed = parse('02/11/2014', 'MM/dd/yyyy', new Date(2010, 0, 1));
        assert.strictEqual(parsed.getFullYear(), 2014);
        assert.strictEqual(parsed.getMonth(), 1);
        assert.strictEqual(parsed.getDate(), 11);
    });

    it('reports overlapping intervals and walks each day', function () {
        assert.strictEqual(areIntervalsOverlapping(
            { start: new Date(2014, 0, 1), end: new Date(2014, 0, 10) },
            { start: new Date(2014, 0, 8), end: new Date(2014, 0, 15) }
        ), true);
        assert.strictEqual(areIntervalsOverlapping(
            { start: new Date(2014, 0, 1), end: new Date(2014, 0, 5) },
            { start: new Date(2014, 0, 8), end: new Date(2014, 0, 15) }
        ), false);
        var days = eachDayOfInterval({
            start: new Date(2014, 8, 1),
            end: new Date(2014, 8, 3)
        });
        assert.strictEqual(days.length, 3);
        assert.strictEqual(days[0].getDate(), 1);
        assert.strictEqual(days[2].getDate(), 3);
    });
});
