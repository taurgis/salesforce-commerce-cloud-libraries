var assert = require('assert');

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

var jsPDF = require('../../../cartridges/jsPDF/jsPDF');
var PNG = require('../../../cartridges/jsPDF/libs/png');

require('../../../cartridges/jsPDF/plugins/addImage')(jsPDF.API);
require('../../../cartridges/jsPDF/plugins/png_support')(jsPDF.API);

var fixtures = {
    rgb: 'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAEklEQVR42mP4z8DAAMIM/4EAAB/uBfvxq7p3AAAAAElFTkSuQmCC',
    rgba: 'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRAD/AP8A/6C9p5MAAAAUSURBVAjXY/zPwNDAwMDAwMQABQAYJQGDbrW5GwAAAABJRU5ErkJggg==',
    gray: 'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAAAAABX3VL4AAAADklEQVR42mNQSGBY8AAABEYCAW8kmUUAAAAASUVORK5CYII=',
    indexed: 'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAMAAABFaP0WAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGUExURQD/AAAA/0IBkc4AAAAHdElNRQfqDAMSKzN6TDvKAAAADElEQVQI12NgYARCAAAMAAP6QNQPAAAAAElFTkSuQmCC',
    interlace: 'iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAIAAAGHzdqiAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRAD/AP8A/6C9p5MAAAAHdElNRQfqDAMSKzN6TDvKAAAAG0lEQVQI12MQVDJmEFQyZli1+wyUKahkDOEAAFLrBsdlZZhyAAAAAElFTkSuQmCC',
    indexedMask: 'iVBORw0KGgoAAAANSUhEUgAAAAMAAAADCAMAAABh9kWNAAAACVBMVEX/AAAA/wAAAP8tSs2KAAAAA3RSTlP//wDXyg1BAAAAEElEQVR42mNgYGQCIQYgCQAAQgAKGywBCwAAAABJRU5ErkJggg==',
    rgba64: 'iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRAD/AP8A/6C9p5MAAACaSURBVHja7dBBEcAgAMAwwBKe0IGNuUVGHmsU9Dr3+e74saUDtAboAK0BOkBrgA7QGqADtAboAK0BOkBrgA7QGqADtAboAK0BOkBrgA7QGqADtAboAK0BOkBrgA7QGqADtAboAK0BOkBrgA7QGqADtAboAK0BOkBrgA7QGqADtAboAK0BOkBrgA7QGqADtAboAK0BOkBrgA7QHj9JAjIlRpOBAAAAAElFTkSuQmCC'
};

function pngBytes(name) {
    return new Uint8Array(Buffer.from(fixtures[name], 'base64'));
}

function embed(name) {
    var pdf = new jsPDF({ unit: 'pt', format: 'a4' });
    pdf.addImage(pngBytes(name), 'PNG', 36, 36, 24, 24);
    return pdf.output();
}

function has(pdf, text) {
    assert.ok(pdf.indexOf(text) !== -1, 'missing ' + text);
}

describe('PNG decode', function () {
    it('decodes 8-bit RGB', function () {
        var img = new PNG(pngBytes('rgb'));
        assert.strictEqual(img.width, 2);
        assert.strictEqual(img.height, 2);
        assert.strictEqual(img.colorType, 2);
        assert.deepStrictEqual(Array.from(img.decodePixels()), [
            255, 0, 0, 0, 255, 0,
            0, 0, 255, 255, 255, 255
        ]);
    });

    it('decodes 8-bit RGBA', function () {
        var img = new PNG(pngBytes('rgba'));
        assert.strictEqual(img.colorType, 6);
        assert.strictEqual(img.hasAlphaChannel, true);
        assert.deepStrictEqual(Array.from(img.decodePixels()), [
            255, 0, 0, 128, 255, 0, 0, 128, 255, 0, 0, 128, 255, 0, 0, 128
        ]);
    });

    it('decodes 8-bit grayscale', function () {
        var img = new PNG(pngBytes('gray'));
        assert.strictEqual(img.colorType, 0);
        assert.strictEqual(img.colorSpace, 'DeviceGray');
        assert.deepStrictEqual(Array.from(img.decodePixels()), [0x20, 0x60, 0xa0, 0xe0]);
    });

    it('decodes an 8-bit palette', function () {
        var img = new PNG(pngBytes('indexed'));
        assert.strictEqual(img.colorType, 3);
        assert.strictEqual(img.palette.length % 3, 0);
        assert.deepStrictEqual(Array.from(img.decodePixels()), [0, 1, 1, 0]);
    });

    it('decodes an Adam7 interlaced RGB image', function () {
        var img = new PNG(pngBytes('interlace'));
        assert.strictEqual(img.interlaceMethod, 1);
        assert.strictEqual(img.width, 4);
        assert.strictEqual(img.height, 2);
        assert.deepStrictEqual(Array.from(img.decodePixels()), [
            0x11, 0x22, 0x33, 0xaa, 0xbb, 0xcc, 0x11, 0x22, 0x33, 0x11, 0x22, 0x33,
            0x11, 0x22, 0x33, 0x11, 0x22, 0x33, 0xaa, 0xbb, 0xcc, 0x11, 0x22, 0x33
        ]);
    });

    it('decodes a 64 by 64 RGBA image quickly', function () {
        var img = new PNG(pngBytes('rgba64'));
        var started = Date.now();
        var pixels = img.decodePixels();
        var elapsed = Date.now() - started;
        assert.strictEqual(img.width, 64);
        assert.strictEqual(img.height, 64);
        assert.strictEqual(pixels.length, 64 * 64 * 4);
        assert.ok(elapsed < 500, 'decode took ' + elapsed + 'ms');
    });
});

describe('PNG in a PDF', function () {
    it('embeds RGB as a flate stream with predictor 15', function () {
        var pdf = embed('rgb');
        has(pdf, '%PDF');
        has(pdf, '/DeviceRGB');
        has(pdf, '/FlateDecode');
        has(pdf, '/Predictor 15');
        has(pdf, '/Width 2');
        has(pdf, '/Height 2');
        assert.strictEqual(pdf.indexOf('/SMask'), -1);
    });

    it('embeds RGBA with an uncompressed SMask', function () {
        var pdf = embed('rgba');
        has(pdf, '/DeviceRGB');
        has(pdf, '/SMask');
        has(pdf, '/Width 2');
        has(pdf, '/Height 2');
        has(pdf, '/ColorSpace /DeviceGray');
        assert.strictEqual(pdf.indexOf('/FlateDecode'), -1);
        assert.strictEqual(pdf.indexOf('/Predictor'), -1);
    });

    it('embeds grayscale as DeviceGray', function () {
        var pdf = embed('gray');
        has(pdf, '/DeviceGray');
        has(pdf, '/FlateDecode');
        has(pdf, '/Predictor 15');
        has(pdf, '/Colors 1');
        has(pdf, '/Width 2');
        has(pdf, '/Height 2');
        assert.strictEqual(pdf.indexOf('/SMask'), -1);
    });

    it('embeds a palette image as an indexed color space', function () {
        var pdf = embed('indexed');
        has(pdf, '/Indexed /DeviceRGB');
        has(pdf, '/FlateDecode');
        has(pdf, '/Width 2');
        has(pdf, '/Height 2');
        assert.strictEqual(pdf.indexOf('/SMask'), -1);
    });

    it('masks only the transparent palette index and keeps the visible indexes', function () {
        var zlib = require('zlib');
        var img = new PNG(pngBytes('indexedMask'));
        var pdf = new jsPDF({ unit: 'mm', format: 'a4' });
        var output;
        var inflated;
        pdf.addImage(pngBytes('indexedMask'), 'PNG', 20, 20, 30, 30);
        output = pdf.output();
        assert.deepStrictEqual(img.palette, [255, 0, 0, 0, 255, 0, 0, 0, 255]);
        assert.deepStrictEqual(img.transparency.indexed, [255, 255, 0]);
        assert.deepStrictEqual(Array.from(img.decodePixels()), [
            0, 1, 2,
            1, 2, 0,
            2, 0, 1
        ]);
        has(output, '/Indexed /DeviceRGB 2 ');
        has(output, '/Mask [2 2 ]');
        has(output, '85.04 0 0 85.04');
        assert.strictEqual(output.indexOf('/Mask [0 '), -1);
        assert.strictEqual(output.indexOf('/Mask [1 '), -1);
        assert.strictEqual(output.indexOf('/SMask'), -1);
        inflated = zlib.inflateSync(Buffer.from(img.imgData));
        assert.deepStrictEqual(Array.from(inflated), [
            0, 0, 1, 2,
            0, 1, 2, 0,
            0, 2, 0, 1
        ]);
        has(output, Buffer.from(img.imgData).toString('latin1'));
    });

    it('embeds an interlaced image as raw samples', function () {
        var pdf = embed('interlace');
        var samples = String.fromCharCode(
            0x11, 0x22, 0x33, 0xaa, 0xbb, 0xcc, 0x11, 0x22, 0x33, 0x11, 0x22, 0x33,
            0x11, 0x22, 0x33, 0x11, 0x22, 0x33, 0xaa, 0xbb, 0xcc, 0x11, 0x22, 0x33
        );
        has(pdf, '/DeviceRGB');
        has(pdf, '/Width 4');
        has(pdf, '/Height 2');
        has(pdf, samples);
        assert.strictEqual(pdf.indexOf('/FlateDecode'), -1);
        assert.strictEqual(pdf.indexOf('/SMask'), -1);
    });

    it('still embeds RGBA when the document asks for compression', function () {
        var pdf = new jsPDF({ unit: 'pt', format: 'a4', compress: true });
        pdf.addImage(pngBytes('rgba'), 'PNG', 36, 36, 24, 24);
        var output = pdf.output();
        has(output, '/SMask');
        has(output, 'xref');
    });
});
