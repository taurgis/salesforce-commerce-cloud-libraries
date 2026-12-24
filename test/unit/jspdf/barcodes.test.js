var assert = require('assert');
var jsPDF = require('../../../cartridges/jsPDF/jsPDF');
var qr = require('../../../cartridges/jsPDF/barcodes/qr');
var code128 = require('../../../cartridges/jsPDF/barcodes/code128');
var ean = require('../../../cartridges/jsPDF/barcodes/ean');

require('../../../cartridges/jsPDF/plugins/standard_fonts_metrics')(jsPDF.API);
require('../../../cartridges/jsPDF/barcodes/index')(jsPDF);

describe('QR encoder', function () {
    it('builds a version 1 matrix with a dark finder corner', function () {
        var encoded = qr.encode('INV-1042', { ecc: 'M' });
        assert.equal(encoded.version, 1);
        assert.equal(encoded.moduleCount, 21);
        assert.equal(encoded.modules[0][0], true);
        assert.equal(encoded.modules[1][1], false);
    });

    it('selects a larger version for a longer payload', function () {
        var encoded = qr.encode('Gift card 50 EUR for the holiday order 1042', { ecc: 'H' });
        assert.ok(encoded.version > 1);
    });

    it('encodes UTF-8 bytes', function () {
        var bytes = qr.utf8Bytes('ąż');
        assert.deepEqual(bytes, [0xc4, 0x85, 0xc5, 0xbc]);
    });
});

describe('Code 128', function () {
    it('encodes HI in set B with the known checksum', function () {
        var encoded = code128.encode('HI');
        assert.deepEqual(encoded.codes, [104, 40, 41, 20, 106]);
        assert.equal(encoded.bits.length, 57);
    });

    it('starts in set C for an even digit string', function () {
        var encoded = code128.encode('123456');
        assert.equal(encoded.codes[0], 105);
        assert.equal(encoded.checksum, 44);
        assert.equal(encoded.bits.length, 68);
    });

    it('switches to set C for a digit run', function () {
        var encoded = code128.encode('ABC12345678');
        assert.ok(encoded.codes.indexOf(99) > 0);
    });
});

describe('EAN', function () {
    it('adds the EAN-13 check digit', function () {
        var encoded = ean.encode13('590123412345');
        assert.equal(encoded.text, '5901234123457');
        assert.equal(encoded.bits.length, 95);
        assert.equal(encoded.bits.substring(0, 3), '101');
    });

    it('adds the EAN-8 check digit', function () {
        var encoded = ean.encode8('9638507');
        assert.equal(encoded.text, '96385074');
        assert.equal(encoded.bits.length, 67);
    });
});

describe('barcode drawing', function () {
    it('writes rectangle operators into the PDF', function () {
        var pdf = new jsPDF();
        pdf.qrCode('INV-1042', 14, 14, 30, { ecc: 'Q' });
        pdf.barcode('CODE128', 'INV-1042', 14, 50, { displayValue: true });
        pdf.barcode('EAN13', '590123412345', 14, 74, { displayValue: true });
        var out = pdf.output();
        assert.equal(out.indexOf('%PDF'), 0);
        assert.ok(out.indexOf(' re') > 0);
        assert.ok(out.indexOf('INV-1042') > 0);
        assert.ok(out.indexOf('5901234123457') > 0);
    });
});
