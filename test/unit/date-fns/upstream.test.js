jest.mock('dw/system/Site', function () {
    return {
        getCurrent: function () {
            return {
                getTimezoneOffset: function () {
                    return -5 * 3600000;
                }
            };
        }
    };
}, { virtual: true });

var assert = require('assert');
var Module = require('module');
var path = require('path');

var cartridge = path.resolve(__dirname, '../../../cartridges/date-fns');
var siteMock = path.resolve(__dirname, 'siteMock.js');
var original = Module._resolveFilename;

Module._resolveFilename = function resolveDateFns(request, parent, isMain, options) {
    var rest;
    if (request === 'date-fns' || request.indexOf('date-fns/') === 0) {
        rest = request === 'date-fns' ? 'index.js' : request.slice('date-fns/'.length);
        return original.call(this, path.join(cartridge, rest), parent, isMain, options);
    }
    if (request === 'dw/system/Site') {
        return siteMock;
    }
    return original.call(this, request, parent, isMain, options);
};

var runner = require('../../../cartridges/plugin_testlibraries/cartridge/scripts/dateFnsCases/run');
var cases = runner.collect();

describe('date-fns 2.30.0 upstream cases', function () {
    cases.forEach(function (item) {
        it(item.name + ': ' + item.label, function () {
            var outcome = runner.runOne(item);
            assert.strictEqual(outcome.pass, true, JSON.stringify({
                name: outcome.name,
                label: outcome.label,
                input: outcome.input,
                expected: outcome.expected,
                actual: outcome.actual,
                message: outcome.message
            }));
        });
    });

    it('covers every public function exported by the cartridge', function () {
        var report = runner.run();
        assert.strictEqual(report.summary.failed, 0);
        assert.ok(report.summary.functions >= 245);
        assert.strictEqual(typeof report.legacy.formatBE, 'object');
        assert.strictEqual(report.legacy.formatBE.pass, true);
        assert.strictEqual(report.legacy.addDays.pass, true);
    });
});
