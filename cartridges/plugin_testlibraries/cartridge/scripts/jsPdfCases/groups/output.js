'use strict';

/**
 * B2C output helper cases.
 * @returns {Array<Object>} cases
 */
function cases() {
    /**
     * @returns {Object} a document with a short invoice line
     */
    function doc() {
        var pdf = new (require('jsPDF'))();
        pdf.text('Invoice INV-1042', 20, 20);
        return pdf;
    }

    return [
        {
            name: 'output',
            label: 'toBytes length matches the PDF string',
            input: 'toBytes(doc)',
            run: function () {
                var pdf = doc();
                var output = require('jsPDF/output');
                var bytes = output.toBytes(pdf);
                return bytes.getLength() === pdf.output().length && bytes.byteAt(0) === 0x25;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'output',
            label: 'toBase64 decodes back to the PDF header',
            input: 'toBase64(doc)',
            run: function () {
                var Encoding = require('dw/crypto/Encoding');
                var pdf = doc();
                var encoded = require('jsPDF/output').toBase64(pdf);
                var decoded = Encoding.fromBase64(encoded).toString('ISO-8859-1');
                return decoded.indexOf('%PDF') === 0 && decoded.length === pdf.output().length;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'output',
            label: 'writeToFile and readFromFile round-trip the bytes',
            input: 'writeToFile TEMP',
            run: function () {
                var File = require('dw/io/File');
                var pdf = doc();
                var output = require('jsPDF/output');
                var file = new File('/' + File.TEMP + '/jspdf-output-case.pdf');
                output.writeToFile(pdf, file);
                return output.readFromFile(file) === pdf.output();
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'output',
            label: 'UTF-8 Bytes would change the length, ISO-8859-1 does not',
            input: 'Bytes encoding',
            run: function () {
                var Bytes = require('dw/util/Bytes');
                var pdf = doc();
                var raw = pdf.output();
                var latin = require('jsPDF/output').toBytes(pdf);
                var utf = new Bytes(raw);
                return latin.getLength() === raw.length && utf.getLength() >= raw.length;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'output',
            label: 'toAttachment carries filename, type, and base64',
            input: 'toAttachment',
            run: function () {
                var pdf = doc();
                var attachment = require('jsPDF/output').toAttachment(pdf, 'invoice.pdf');
                return attachment.filename === 'invoice.pdf'
                    && attachment.contentType === 'application/pdf'
                    && attachment.content.length > 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'output',
            label: 'streamToResponse sets PDF headers and writes the body',
            input: 'streamToResponse',
            run: function () {
                var pdf = doc();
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
                require('jsPDF/output').streamToResponse(pdf, response, 'slip.pdf', true);
                return headers.contentType === 'application/pdf; charset=iso-8859-1'
                    && headers['Content-Disposition'] === 'inline; filename="slip.pdf"'
                    && printed === pdf.output();
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'output',
            label: 'Bytes toString ISO-8859-1 restores the PDF string',
            input: 'toBytes(doc).toString',
            run: function () {
                var pdf = doc();
                var bytes = require('jsPDF/output').toBytes(pdf);
                return bytes.toString('ISO-8859-1') === pdf.output();
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'output',
            label: 'fromBase64 of toBase64 restores the PDF bytes',
            input: 'fromBase64(toBase64(doc))',
            run: function () {
                var Encoding = require('dw/crypto/Encoding');
                var pdf = doc();
                var decoded = Encoding.fromBase64(require('jsPDF/output').toBase64(pdf));
                return decoded.getLength() === pdf.output().length
                    && decoded.toString('ISO-8859-1') === pdf.output();
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'output',
            label: 'ISO-8859-1 keeps a high byte that UTF-8 expands',
            input: 'Bytes ISO-8859-1 vs UTF-8',
            run: function () {
                var Bytes = require('dw/util/Bytes');
                var raw = 'PDF' + String.fromCharCode(0xe9);
                var latin = new Bytes(raw, 'ISO-8859-1');
                var utf = new Bytes(raw);
                return latin.getLength() === raw.length && utf.getLength() > raw.length;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'output',
            label: 'attachment disposition is used when inline is false',
            input: 'streamToResponse attachment',
            run: function () {
                var pdf = doc();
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
                                headers.body = text;
                            }
                        };
                    }
                };
                require('jsPDF/output').streamToResponse(pdf, response, 'invoice', false);
                return headers['Content-Disposition'] === 'attachment; filename="invoice.pdf"';
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'output',
            label: 'require jsPDF/output loads the helper',
            input: "require('jsPDF/output')",
            run: function () {
                var output = require('jsPDF/output');
                return typeof output.toBytes === 'function'
                    && typeof output.writeToFile === 'function'
                    && typeof output.toAttachment === 'function';
            },
            expected: function () {
                return true;
            }
        }
    ];
}

module.exports = cases;
