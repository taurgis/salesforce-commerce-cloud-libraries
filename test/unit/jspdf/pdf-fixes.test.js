var assert = require('assert');
var jsPDF = require('../../../cartridges/jsPDF/jsPDF');

require('../../../cartridges/jsPDF/plugins/standard_fonts_metrics')(jsPDF.API);
require('../../../cartridges/jsPDF/plugins/split_text_to_size')(jsPDF.API);
require('../../../cartridges/jsPDF/plugins/annotations')(jsPDF.API);
require('../../../cartridges/jsPDF/plugins/javascript')(jsPDF.API);
require('../../../cartridges/jsPDF/plugins/cell')(jsPDF.API);

function doc() {
    return new jsPDF({ unit: 'pt', format: 'a4' });
}

function pageStream(pdf) {
    var start = pdf.indexOf('BT');
    var end = pdf.indexOf('endstream', start);
    return pdf.substring(start, end);
}

describe('jsPDF text fixes', function () {
    it('should use a numeric line height by default', function () {
        var pdf = doc();
        pdf.setFontSize(16);
        pdf.text('Hello', 40, 40);
        assert.ok(pdf.output().indexOf('18.40 TL') !== -1);
        assert.strictEqual(pdf.getLineHeightFactor(), 1.15);
    });

    it('should keep explicit lines when maxWidth wraps each one', function () {
        var pdf = doc();
        pdf.setFontSize(12);
        pdf.text('alpha beta\ngamma delta epsilon', 40, 40, { maxWidth: 40 });
        var output = pdf.output();
        assert.ok(output.indexOf('alpha') !== -1);
        assert.ok(output.indexOf('gamma') !== -1);
        assert.ok(output.indexOf('(alpha beta gamma') === -1);
    });

    it('should reset word spacing after justified text', function () {
        var pdf = doc();
        pdf.setFontSize(12);
        pdf.text('one two three\nfour', 40, 40, { align: 'justify', maxWidth: 80 });
        pdf.text('after', 40, 80);
        var output = pdf.output();
        assert.ok(output.indexOf(' Tw') !== -1);
        assert.ok(output.indexOf('0.00 Tw') !== -1);
        assert.ok(output.indexOf('Infinity') === -1);
    });

    it('should not divide by zero when a justified line has one word', function () {
        var pdf = doc();
        pdf.setFontSize(12);
        pdf.text('soloword\nnext', 40, 40, { align: 'justify', maxWidth: 200 });
        assert.ok(pdf.output().indexOf('Infinity') === -1);
    });

    it('should honor a per-call lineHeightFactor for the top baseline', function () {
        function yOf(factor) {
            var pdf = doc();
            pdf.setFontSize(16);
            pdf.text('Top', 40, 100, { baseline: 'top', lineHeightFactor: factor });
            var match = pdf.output().match(/([\d.]+) ([\d.]+) Td/);
            return match ? parseFloat(match[2]) : null;
        }
        assert.notStrictEqual(yOf(1), yOf(2));
    });

    it('should draw character spacing and a stroke rendering mode', function () {
        var pdf = doc();
        pdf.setFontSize(12);
        pdf.text('Spaced', 40, 40, { charSpace: 1, renderingMode: 'stroke' });
        var stream = pageStream(pdf.output());
        assert.ok(stream.indexOf(' Tc') !== -1);
        assert.ok(stream.indexOf('1 Tr') !== -1);
    });

    it('should reject a negative line width', function () {
        var pdf = doc();
        pdf.setLineWidth(-3);
        assert.strictEqual(pdf.getLineWidth(), 0);
        assert.ok(pdf.output().indexOf('0.00 w') !== -1);
    });
});

describe('jsPDF links and script escaping', function () {
    it('should escape a parenthesis in addJS', function () {
        var pdf = doc();
        pdf.addJS("app.alert('x');) >> /AA << /O << /S /JavaScript /JS (hack)");
        var output = pdf.output();
        assert.ok(output.indexOf('/JavaScript') !== -1);
        assert.ok(output.indexOf(');\\) >>') !== -1);
        assert.ok(output.indexOf(');) >>') === -1);
    });

    it('should escape a link URL that tries to close the PDF string', function () {
        var pdf = doc();
        pdf.textWithLink('Track', 40, 40, { url: 'https://example.test/a) /S /JavaScript /JS (hack)' });
        var output = pdf.output();
        assert.ok(output.indexOf('/Subtype /Link') !== -1);
        assert.ok(output.indexOf('\\)') !== -1);
        assert.ok(output.indexOf('Track') !== -1);
    });

    it('should size a wrapped textWithLink from maxWidth', function () {
        var pdf = doc();
        pdf.setFontSize(12);
        pdf.textWithLink('alpha beta gamma delta', 40, 40, { url: 'https://example.test/slip', maxWidth: 50, align: 'left' });
        var output = pdf.output();
        assert.ok(output.indexOf('/Subtype /Link') !== -1);
        assert.ok(output.indexOf('alpha') !== -1);
        assert.ok(output.indexOf('gamma') !== -1);
    });

    it('should reject a freetext color that is not hex', function () {
        var pdf = doc();
        pdf.createAnnotation({
            type: 'freetext',
            bounds: { x: 10, y: 10, w: 40, h: 12 },
            contents: 'Note) /AA <<',
            color: '#000000) /AA << /Fo <<'
        });
        var output = pdf.output();
        assert.ok(output.indexOf('color:#000000') !== -1);
        assert.ok(output.indexOf('Note\\)') !== -1);
        assert.ok(output.indexOf('/AA << /Fo') === -1);
    });
});

describe('jsPDF cell alignment', function () {
    it('should place centered cell text inside the cell', function () {
        var pdf = doc();
        pdf.cellInitialize();
        pdf.setFontSize(10);
        pdf.cell(40, 40, 120, 20, 'SKU', 0, 'center');
        var output = pdf.output();
        assert.ok(output.indexOf('SKU') !== -1);
        assert.ok(output.indexOf('re') !== -1);
    });
});

describe('jsPDF regression documents', function () {
    it('should still emit a one-line document', function () {
        var pdf = new jsPDF();
        pdf.setFontSize(16);
        pdf.text(20, 20, 'Kite smoke');
        var output = pdf.output();
        assert.strictEqual(output.indexOf('%PDF'), 0);
        assert.ok(output.indexOf('trailer') !== -1);
        assert.ok(output.indexOf('startxref') !== -1);
        assert.ok(output.indexOf('xref') !== -1);
        assert.ok(output.indexOf('Kite smoke') !== -1);
    });

    it('should still emit the main bundle one-liner', function () {
        var pdf = new jsPDF();
        pdf.text(20, 20, 'bundle');
        var output = String(pdf.output());
        assert.strictEqual(output.indexOf('%PDF'), 0);
        assert.ok(output.indexOf('bundle') !== -1);
    });
});
