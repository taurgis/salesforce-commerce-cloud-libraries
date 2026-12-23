var path = require('path');

var cartridge = path.resolve(__dirname, '../../../cartridges/moment');

/**
 * Return loaded cartridge files relative to the moment cartridge.
 * @returns {Array<string>} loaded module paths
 */
function loadedMomentFiles() {
    return Object.keys(require.cache)
        .filter(function (filename) {
            return filename.indexOf(cartridge) === 0;
        })
        .map(function (filename) {
            return path.relative(cartridge, filename);
        })
        .sort();
}

describe('moment laziness', function () {
    beforeEach(function () {
        jest.resetModules();
        Object.keys(require.cache).forEach(function (filename) {
            if (filename.indexOf(cartridge) === 0) {
                delete require.cache[filename];
            }
        });
    });

    test('default require loads only the core entry', function () {
        require('../../../cartridges/moment/moment');
        expect(loadedMomentFiles()).toEqual(['moment.js']);
    });

    test('the basic ISO path stays on the core entry', function () {
        var moment = require('../../../cartridges/moment/moment');
        var formatted = moment('2024-03-15T10:30:00Z').utc().add(2, 'days').format('YYYY-MM-DD HH:mm');
        expect(formatted).toBe('2024-03-17 10:30');
        expect(loadedMomentFiles()).toEqual(['moment.js']);

        moment('2024-03-15T10:30:00Z').add({ days: 2 });
        expect(loadedMomentFiles()).toEqual(['moment.js']);
    });

    test('duration, custom format, week, calendar, and locales load on first use', function () {
        var moment = require('../../../cartridges/moment/moment');

        moment.duration(1, 'hour');
        expect(loadedMomentFiles()).toContain(path.join('lib', 'duration.js'));

        moment('03/15/2024', 'MM/DD/YYYY');
        expect(loadedMomentFiles()).toContain(path.join('lib', 'custom-format.js'));

        moment('2014-09-01').isoWeek();
        expect(loadedMomentFiles()).toContain(path.join('lib', 'week.js'));

        moment('2014-09-01').calendar(moment('2014-09-01'));
        expect(loadedMomentFiles()).toContain(path.join('lib', 'calendar.js'));

        moment.locale('nl');
        expect(loadedMomentFiles()).toContain(path.join('locale', 'nl.js'));
    });
});
