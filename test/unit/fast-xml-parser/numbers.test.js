var assert = require('assert');

var toNumber = require('../../../cartridges/fast-xml-parser/strnum');
var parser = require('../../../cartridges/fast-xml-parser/parser');

describe('strnum', function () {
    it('leaves non-numeric text alone', function () {
        assert.strictEqual(toNumber(undefined), undefined);
        assert.strictEqual(toNumber(null), null);
        assert.strictEqual(toNumber(''), '');
        assert.strictEqual(toNumber('string'), 'string');
        assert.strictEqual(toNumber('12,12'), '12,12');
        assert.strictEqual(toNumber('12 12'), '12 12');
    });

    it('parses hex when asked', function () {
        assert.strictEqual(toNumber('0x2f'), 47);
        assert.strictEqual(toNumber('-0x2f'), -47);
        assert.strictEqual(toNumber('0x2f', { hex: false }), '0x2f');
        assert.strictEqual(toNumber('-0x2f', { hex: false }), '-0x2f');
        assert.strictEqual(toNumber('0xzz'), '0xzz');
        assert.strictEqual(toNumber('1230x55'), '1230x55');
    });

    it('parses leading zeros when asked', function () {
        assert.strictEqual(toNumber('0'), 0);
        assert.strictEqual(toNumber('00'), 0);
        assert.strictEqual(toNumber('007'), 7);
        assert.strictEqual(toNumber('007', { leadingZeros: false }), '007');
        assert.strictEqual(toNumber('00', { leadingZeros: false }), '00');
        assert.strictEqual(toNumber('-06'), -6);
        assert.strictEqual(toNumber('-06', { leadingZeros: false }), '-06');
        assert.strictEqual(toNumber('0.06', { leadingZeros: false }), 0.06);
        assert.strictEqual(toNumber('06.0', { leadingZeros: false }), '06.0');
    });

    it('parses scientific notation when asked', function () {
        assert.strictEqual(toNumber('1.2e2'), 120);
        assert.strictEqual(toNumber('1.2e2', { eNotation: false }), '1.2e2');
        assert.strictEqual(toNumber('01.0e2'), 100);
        assert.strictEqual(toNumber('01.0e2', { leadingZeros: false }), '01.0e2');
        assert.strictEqual(toNumber('-1.0E2'), -100);
        assert.strictEqual(toNumber('1e-2'), 0.01);
        assert.strictEqual(toNumber('1e+2'), 100);
        assert.strictEqual(toNumber('420926189200190257681175017717', { eNotation: false }), '420926189200190257681175017717');
    });

    it('skips text that matches skipLike', function () {
        assert.strictEqual(toNumber('+1212121212', { skipLike: /\+[0-9]{10}/ }), '+1212121212');
        assert.strictEqual(toNumber('+12', { skipLike: /\+[0-9]{10}/ }), 12);
    });
});

describe('fast-xml-parser numbers', function () {
    it('parses leading zeros, hex, and exponents from tags', function () {
        var parsed = parser.parse('<n><z>007</z><h>0x2f</h><e>1.2e2</e><p>10.90</p></n>');
        assert.strictEqual(parsed.n.z, 7);
        assert.strictEqual(parsed.n.h, 47);
        assert.strictEqual(parsed.n.e, 120);
        assert.strictEqual(parsed.n.p, 10.9);
    });

    it('keeps those strings when the options say so', function () {
        var parsed = parser.parse('<n><z>007</z><h>0x2f</h><e>1.2e2</e></n>', {
            numParseOptions: { leadingZeros: false, hex: false, eNotation: false }
        });
        assert.strictEqual(parsed.n.z, '007');
        assert.strictEqual(parsed.n.h, '0x2f');
        assert.strictEqual(parsed.n.e, '1.2e2');
    });

    it('builds XML from numeric text and parses it back', function () {
        var xml = new parser.j2xParser().parse({ row: { code: '007', hex: '0x2f', exp: '1.2e2' } });
        assert.ok(xml.indexOf('<code>007</code>') !== -1);
        assert.ok(xml.indexOf('<hex>0x2f</hex>') !== -1);
        assert.ok(xml.indexOf('<exp>1.2e2</exp>') !== -1);
        var round = parser.parse(xml);
        assert.strictEqual(round.row.code, 7);
        assert.strictEqual(round.row.hex, 47);
        assert.strictEqual(round.row.exp, 120);
    });
});
