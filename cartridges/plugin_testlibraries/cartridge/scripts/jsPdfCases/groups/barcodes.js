'use strict';

/**
 * QR and 1D barcode cases drawn as vector rectangles.
 * @returns {Array<Object>} cases
 */
function cases() {
    /**
     * @returns {Object} a document with the barcode plugin
     */
    function doc() {
        var JsPDF = require('jsPDF/main');
        return new JsPDF();
    }

    return [
        {
            name: 'qrCode',
            label: 'qrCode draws modules and returns a PDF',
            input: "qrCode('INV-1042', 14, 14, 40)",
            run: function () {
                var pdf = doc();
                pdf.qrCode('INV-1042', 14, 14, 40, { ecc: 'M' });
                var out = pdf.output();
                return out.indexOf('%PDF') === 0 && out.indexOf(' re') > 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'qrCode',
            label: 'QR versions grow with the payload and ECC level',
            input: 'encodeQr long text at H',
            run: function () {
                var encode = require('jsPDF/barcodes/qr').encode;
                var small = encode('A', { ecc: 'L' });
                var large = encode('Gift card 50 EUR for the holiday order 1042', { ecc: 'H' });
                return small.version === 1
                    && small.moduleCount === 21
                    && large.version > small.version
                    && large.modules[0][0] === true;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'qrCode',
            label: 'UTF-8 byte mode accepts non-ASCII text',
            input: 'encodeQr accented URL',
            run: function () {
                var encode = require('jsPDF/barcodes/qr').encode;
                var encoded = encode('https://example.test/ąż', { ecc: 'M' });
                return encoded.moduleCount >= 21 && encoded.ecc === 'M';
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'barcode',
            label: 'Code 128 draws bars and human-readable text',
            input: "barcode('CODE128', 'INV-1042', 14, 70)",
            run: function () {
                var pdf = doc();
                pdf.barcode('CODE128', 'INV-1042', 14, 70, { height: 14, displayValue: true });
                var out = pdf.output();
                return out.indexOf('INV-1042') > 0 && out.indexOf(' re') > 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'barcode',
            label: 'Code 128 switches into set C for digit runs',
            input: 'encodeCode128 123456',
            run: function () {
                var encode = require('jsPDF/barcodes/code128').encode;
                var encoded = encode('123456');
                return encoded.codes[0] === 105
                    && encoded.codes[1] === 12
                    && encoded.checksum === 44
                    && encoded.bits.length === 68;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'barcode',
            label: 'EAN-13 adds the check digit and draws the bars',
            input: "barcode('EAN13', '590123412345', 14, 100)",
            run: function () {
                var pdf = doc();
                var encode = require('jsPDF/barcodes/ean').encode13;
                pdf.barcode('EAN13', '590123412345', 14, 100, { displayValue: true });
                return encode('590123412345').text === '5901234123457'
                    && pdf.output().indexOf('5901234123457') > 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'barcode',
            label: 'EAN-8 check digit matches the reference code',
            input: 'encode8 9638507',
            run: function () {
                var encode = require('jsPDF/barcodes/ean').encode8;
                var encoded = encode('9638507');
                return encoded.text === '96385074' && encoded.bits.length === 67;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'barcode',
            label: 'displayValue false omits the caption',
            input: 'barcode without caption',
            run: function () {
                var pdf = doc();
                pdf.barcode('CODE128', 'NOPRINT', 14, 40, { displayValue: false });
                return pdf.output().indexOf('NOPRINT') === -1;
            },
            expected: function () {
                return true;
            }
        }
    ];
}

module.exports = cases;
