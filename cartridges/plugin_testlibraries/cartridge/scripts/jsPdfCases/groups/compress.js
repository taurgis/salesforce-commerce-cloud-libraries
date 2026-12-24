'use strict';

/**
 * PDF stream compression cases.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'compress',
            label: 'default output leaves page text uncompressed',
            input: 'new jsPDF() text',
            run: function () {
                var pdf = new (require('jsPDF'))();
                pdf.text('Hello compress', 20, 20);
                var out = pdf.output();
                return out.indexOf('Hello compress') > 0 && out.indexOf('/FlateDecode') === -1;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'compress',
            label: 'compress true writes FlateDecode and hides raw page text',
            input: 'new jsPDF({ compress: true })',
            run: function () {
                var pdf = new (require('jsPDF'))({ compress: true });
                pdf.text('Hello compress', 20, 20);
                var out = pdf.output();
                return out.indexOf('%PDF') === 0
                    && out.indexOf('/FlateDecode') > 0
                    && out.indexOf('Hello compress') === -1
                    && out.indexOf('%%EOF') > 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'compress',
            label: 'a compressed multi-page invoice is smaller',
            input: 'compress three pages',
            run: function () {
                /**
                 * @param {boolean} compress - whether to compress
                 * @returns {string} PDF
                 */
                function build(compress) {
                    var pdf = new (require('jsPDF'))({ compress: compress });
                    var page;
                    var row;
                    for (page = 0; page < 3; page += 1) {
                        if (page > 0) {
                            pdf.addPage();
                        }
                        pdf.text('Invoice page', 20, 20);
                        for (row = 0; row < 20; row += 1) {
                            pdf.text('SKU-100 holiday gift card sleeve', 20, 30 + (row * 8));
                        }
                    }
                    return pdf.output();
                }
                return build(true).length < build(false).length;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'compress',
            label: 'compressPdf is accepted as an alias',
            input: 'compressPdf true',
            run: function () {
                var pdf = new (require('jsPDF'))({ compressPdf: true });
                pdf.text('Alias compress', 20, 20);
                return pdf.output().indexOf('/FlateDecode') > 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'compress',
            label: 'compressed output still ends with EOF',
            input: 'compress EOF',
            run: function () {
                var pdf = new (require('jsPDF'))({ compress: true });
                pdf.rect(10, 10, 40, 20);
                pdf.addPage();
                pdf.text('Page two', 20, 20);
                var out = pdf.output();
                return out.indexOf('%PDF') === 0 && out.indexOf('%%EOF') > 0 && pdf.internal.getNumberOfPages() === 2;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'compress',
            label: 'uncompressed documents do not load a FlateDecode page filter',
            input: 'compress false',
            run: function () {
                var pdf = new (require('jsPDF'))({ compress: false });
                pdf.text('Plain page', 20, 20);
                return pdf.output().indexOf('/FlateDecode') === -1;
            },
            expected: function () {
                return true;
            }
        }
    ];
}

module.exports = cases;
