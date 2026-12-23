var path = require('path');
var spawnSync = require('child_process').spawnSync;
var Big = require('../../../cartridges/big.js/Big');

describe('big.js', function () {
    test('upstream method suite passes against the cartridge', function () {
        var runner = path.join(__dirname, '../../fixtures/bigjs/run.js');
        var result = spawnSync(process.execPath, [runner], { encoding: 'utf8' });
        expect(result.status).toBe(0);
        expect(result.stdout.trim()).toBe('47456 of 47456');
    });

    test('price arithmetic keeps two decimal places', function () {
        var price = new Big('19.99');
        var tax = price.times('0.21').round(2);
        expect(price.plus(tax).toFixed(2)).toBe('24.19');
    });

    test('aliases match the long method names', function () {
        var value = new Big('8');
        expect(value.add(2).toString()).toBe(value.plus(2).toString());
        expect(value.sub(2).toString()).toBe(value.minus(2).toString());
        expect(value.mul(2).toString()).toBe(value.times(2).toString());
        expect(value.toJSON()).toBe(value.toString());
    });
});
