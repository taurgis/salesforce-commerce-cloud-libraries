var assert = require('assert');
var zlib = require('zlib');
var jsPDF = require('../../../cartridges/jsPDF/jsPDF');
var deflate = require('../../../cartridges/jsPDF/libs/deflate');

require('../../../cartridges/jsPDF/plugins/standard_fonts_metrics')(jsPDF.API);

jest.mock('dw/crypto/Encoding', function () {
    return {
        fromBase64: function (value) {
            var buf = Buffer.from(value, 'base64');
            return {
                toString: function () {
                    return buf.toString('latin1');
                }
            };
        }
    };
}, { virtual: true });

require('../../../cartridges/jsPDF/plugins/addImage')(jsPDF.API);
require('../../../cartridges/jsPDF/plugins/png_support')(jsPDF.API);

/**
 * @param {string} pdf - PDF bytes
 * @returns {string} first content stream
 */
function firstStream(pdf) {
    var start = pdf.indexOf('stream\n');
    var end = pdf.indexOf('\nendstream', start);
    return pdf.substring(start + 7, end);
}

describe('deflate', function () {
    it('round-trips through zlib inflate', function () {
        var text = 'BT /F1 12 Tf (Invoice INV-1042) Tj ET\n';
        var packed = deflate(text);
        var plain = zlib.inflateSync(Buffer.from(packed, 'binary')).toString('binary');
        assert.equal(plain, text);
        assert.equal(packed.charCodeAt(0), 0x78);
    });

    it('shrinks repeated invoice lines', function () {
        var text = '';
        var i;
        for (i = 0; i < 80; i += 1) {
            text += 'BT 40 ' + (700 - i) + ' Td (SKU-100 holiday sleeve) Tj ET\n';
        }
        assert.ok(deflate(text).length < text.length / 2);
    });
});

describe('jsPDF compress', function () {
    it('leaves streams uncompressed by default', function () {
        var pdf = new jsPDF();
        pdf.text(20, 20, 'Hello compress');
        var out = pdf.output();
        assert.equal(out.indexOf('%PDF'), 0);
        assert.ok(out.indexOf('Hello compress') > 0);
        assert.equal(out.indexOf('/FlateDecode'), -1);
    });

    it('writes FlateDecode page streams when compress is true', function () {
        var pdf = new jsPDF({ compress: true });
        pdf.text(20, 20, 'Hello compress');
        var out = pdf.output();
        var inflated = zlib.inflateSync(Buffer.from(firstStream(out), 'binary')).toString('binary');
        assert.equal(out.indexOf('%PDF'), 0);
        assert.ok(out.indexOf('/FlateDecode') > 0);
        assert.equal(out.indexOf('Hello compress'), -1);
        assert.ok(inflated.indexOf('Hello compress') > 0);
    });

    it('makes a multi-page invoice smaller', function () {
        function build(compress) {
            var pdf = new jsPDF({ compress: compress });
            var page;
            var row;
            for (page = 0; page < 3; page += 1) {
                if (page > 0) {
                    pdf.addPage();
                }
                pdf.text(20, 20, 'Invoice page ' + (page + 1));
                for (row = 0; row < 25; row += 1) {
                    pdf.text(20, 30 + (row * 8), 'SKU-100 holiday gift card sleeve');
                }
            }
            return pdf.output();
        }
        var plain = build(false);
        var packed = build(true);
        assert.ok(packed.length < plain.length);
        assert.ok(packed.indexOf('/FlateDecode') > 0);
    });

    it('compresses a decoded RGBA PNG when asked', function () {
        var png = 'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRAD/AP8A/6C9p5MAAAAUSURBVAjXY/zPwNDAwMQABQAYJQGDbrW5GwAAAABJRU5ErkJggg==';
        var bytes = new Uint8Array(Buffer.from(png, 'base64'));
        var plain = new jsPDF();
        var packed = new jsPDF({ compress: true });
        plain.addImage(bytes, 'PNG', 10, 10, 20, 20);
        packed.addImage(bytes, 'PNG', 10, 10, 20, 20);
        var plainOut = plain.output();
        var packedOut = packed.output();
        assert.ok(plainOut.indexOf('/SMask') > 0);
        assert.ok(packedOut.indexOf('/SMask') > 0);
        assert.ok(packedOut.indexOf('/FlateDecode') > 0);
        assert.ok(packedOut.length < plainOut.length || packedOut.indexOf('/Filter /FlateDecode') > 0);
    });
});
