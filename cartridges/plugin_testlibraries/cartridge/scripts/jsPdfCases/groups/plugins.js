'use strict';

/**
 * jsPDF plugins loaded by main: text options, PNG and JPEG images, links, and cells.
 * @returns {Array<Object>} cases
 */
function cases() {
    var PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAEklEQVR42mP4z8DAAMIM/4EAAB/uBfvxq7p3AAAAAElFTkSuQmCC';
    var JPEG = '/9j/4AAC/8AACAAAAQABAw==';

    /**
     * @returns {Object} a document with the plugins loaded
     */
    function doc() {
        var JsPDF = require('jsPDF/main');
        return new JsPDF();
    }

    return [
        {
            name: 'textOptions',
            label: 'text accepts an align option',
            input: "text('Hello', 40, 20, { align: 'center' })",
            run: function () {
                var pdf = doc();
                pdf.text('Hello', 40, 20, { align: 'center' });
                return pdf.output().indexOf('Hello') > 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'addImage',
            label: 'a PNG is embedded',
            input: "addImage(png, 'PNG', 10, 10, 10, 10)",
            run: function () {
                var pdf = doc();
                pdf.addImage(PNG, 'PNG', 10, 10, 10, 10);
                var out = pdf.output();
                return out.indexOf('%PDF') === 0 && out.indexOf('/Image') > 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'addImage',
            label: 'a JPEG data uri is embedded',
            input: "addImage(jpegDataUri, 'JPEG', 10, 30, 10, 10)",
            run: function () {
                var pdf = doc();
                pdf.addImage(JPEG, 'JPEG', 10, 30, 10, 10);
                var out = pdf.output();
                return out.indexOf('%PDF') === 0 && out.indexOf('/Image') > 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'textWithLink',
            label: 'textWithLink writes the label',
            input: "textWithLink('Docs', 10, 20, { url: 'https://example.com' })",
            run: function () {
                var pdf = doc();
                pdf.textWithLink('Docs', 10, 20, { url: 'https://example.com' });
                return pdf.output().indexOf('Docs') > 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'link',
            label: 'link adds an annotation and still returns a PDF',
            input: "link(10, 10, 20, 10, { url: 'https://example.com' })",
            run: function () {
                var pdf = doc();
                pdf.link(10, 10, 20, 10, { url: 'https://example.com' });
                return pdf.output().indexOf('%PDF') === 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'cell',
            label: 'cell writes its text',
            input: "cell(10, 10, 40, 10, 'Cell', 0, 'left')",
            run: function () {
                var pdf = doc();
                pdf.cellInitialize();
                pdf.cell(10, 10, 40, 10, 'Cell', 0, 'left');
                return pdf.output().indexOf('Cell') > 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'splitTextToSize',
            label: 'splitTextToSize returns an array of lines',
            input: "splitTextToSize('Hello world', 20)",
            run: function () {
                var lines = doc().splitTextToSize('Hello world', 20);
                return lines.length > 0 && lines.join(' ').indexOf('Hello') !== -1;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'output',
            label: 'plugin output still starts with the PDF header',
            input: 'output()',
            run: function () {
                var pdf = doc();
                pdf.text('Hello', 10, 10);
                var out = pdf.output();
                return out.indexOf('%PDF') === 0 && out.indexOf('%%EOF') > 0;
            },
            expected: function () {
                return true;
            }
        }
    ];
}

module.exports = cases;
