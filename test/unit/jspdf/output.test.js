var assert = require('assert');

var files = {};

jest.mock('dw/util/Bytes', function () {
    /**
     * @param {string} value - source string
     * @param {string} encoding - encoding name
     * @constructor
     */
    function Bytes(value, encoding) {
        var enc = encoding || 'UTF-8';
        this.encoding = enc;
        this.buffer = Buffer.from(String(value), enc === 'ISO-8859-1' ? 'latin1' : 'utf8');
        this.length = this.buffer.length;
    }
    Bytes.prototype.getLength = function () {
        return this.length;
    };
    Bytes.prototype.byteAt = function (index) {
        var value = this.buffer[index];
        return value > 127 ? value - 256 : value;
    };
    return Bytes;
}, { virtual: true });

jest.mock('dw/crypto/Encoding', function () {
    return {
        toBase64: function (bytes) {
            return bytes.buffer.toString('base64');
        },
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

jest.mock('dw/io/FileWriter', function () {
    /**
     * @param {Object} file - fake file
     * @param {string} encoding - encoding
     * @constructor
     */
    function FileWriter(file, encoding) {
        this.file = file;
        this.encoding = encoding || 'UTF-8';
        this.chunks = [];
    }
    FileWriter.prototype.write = function (text) {
        this.chunks.push(String(text));
    };
    FileWriter.prototype.close = function () {
        var raw = this.chunks.join('');
        files[this.file.path] = {
            encoding: this.encoding,
            text: raw
        };
    };
    return FileWriter;
}, { virtual: true });

jest.mock('dw/io/FileReader', function () {
    /**
     * @param {Object} file - fake file
     * @param {string} encoding - encoding
     * @constructor
     */
    function FileReader(file, encoding) {
        this.file = file;
        this.encoding = encoding || 'UTF-8';
    }
    FileReader.prototype.readString = function () {
        return files[this.file.path].text;
    };
    FileReader.prototype.close = function () {};
    return FileReader;
}, { virtual: true });

var jsPDF = require('../../../cartridges/jsPDF/jsPDF');
var output = require('../../../cartridges/jsPDF/output');

require('../../../cartridges/jsPDF/plugins/standard_fonts_metrics')(jsPDF.API);

/**
 * @returns {Object} a document whose binary marker is above 0x7F
 */
function sampleDoc() {
    var pdf = new jsPDF();
    pdf.text(20, 20, 'Invoice INV-1042');
    return pdf;
}

describe('jsPDF output helper', function () {
    it('builds Bytes with ISO-8859-1 so length matches the PDF string', function () {
        var pdf = sampleDoc();
        var raw = pdf.output();
        var bytes = output.toBytes(pdf);
        assert.equal(bytes.encoding, 'ISO-8859-1');
        assert.equal(bytes.getLength(), raw.length);
        assert.equal(bytes.byteAt(0) & 255, raw.charCodeAt(0));
    });

    it('round-trips base64 back to the PDF string', function () {
        var pdf = sampleDoc();
        var raw = pdf.output();
        var encoded = output.toBase64(pdf);
        var decoded = Buffer.from(encoded, 'base64').toString('latin1');
        assert.equal(decoded, raw);
        assert.equal(decoded.indexOf('%PDF'), 0);
    });

    it('writes and reads a file without changing bytes', function () {
        var pdf = sampleDoc();
        var file = { path: '/TEMP/invoice.pdf' };
        output.writeToFile(pdf, file);
        assert.equal(files[file.path].encoding, 'ISO-8859-1');
        assert.equal(output.readFromFile(file), pdf.output());
    });

    it('sets PDF response headers and writes the body', function () {
        var pdf = sampleDoc();
        var printed = '';
        var headers = {};
        var response = {
            setContentType: function (value) {
                headers.contentType = value;
            },
            setHttpHeader: function (name, value) {
                headers[name] = value;
            },
            getWriter: function () {
                return {
                    print: function (text) {
                        printed = text;
                    }
                };
            }
        };
        output.streamToResponse(pdf, response, 'invoice 1042.pdf', false);
        assert.equal(headers.contentType, 'application/pdf; charset=iso-8859-1');
        assert.equal(headers['Content-Disposition'], 'attachment; filename="invoice 1042.pdf"');
        assert.equal(printed, pdf.output());
        output.streamToResponse(pdf, response, 'ticket', true);
        assert.equal(headers['Content-Disposition'], 'inline; filename="ticket.pdf"');
    });

    it('keeps a high byte when Bytes uses ISO-8859-1', function () {
        var Bytes = require('dw/util/Bytes');
        var raw = 'PDF' + String.fromCharCode(0xe9);
        var latin = new Bytes(raw, 'ISO-8859-1');
        var utf = new Bytes(raw);
        assert.equal(latin.getLength(), raw.length);
        assert.ok(utf.getLength() > raw.length);
        assert.equal(latin.byteAt(3), -23);
    });

    it('builds an attachment object for dw.svc mail', function () {
        var pdf = sampleDoc();
        var attachment = output.toAttachment(pdf, 'gift-card.pdf');
        assert.equal(attachment.filename, 'gift-card.pdf');
        assert.equal(attachment.contentType, 'application/pdf');
        assert.equal(Buffer.from(attachment.content, 'base64').toString('latin1'), pdf.output());
    });

    it('attaches a file when Mail.addAttachment exists', function () {
        var attached = null;
        var mail = {
            addAttachment: function (file) {
                attached = file;
                return this;
            }
        };
        var file = { path: '/IMPEX/src/invoice.pdf' };
        assert.equal(output.attachFile(mail, file), mail);
        assert.equal(attached, file);
    });

    it('throws when Mail.addAttachment is missing', function () {
        assert.throws(function () {
            output.attachFile({}, { path: '/IMPEX/src/invoice.pdf' });
        }, /25\.9/);
    });
});
