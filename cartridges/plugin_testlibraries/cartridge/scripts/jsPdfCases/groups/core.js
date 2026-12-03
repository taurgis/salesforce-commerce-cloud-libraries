'use strict';

/**
 * jsPDF core API. `save` needs a browser `saveAs`, so the case records that throw.
 * @returns {Array<Object>} cases
 */
function cases() {
    /**
     * @returns {Object} a fresh document
     */
    function doc() {
        return new (require('jsPDF'))();
    }
    return [
        {
            name: 'text',
            label: 'text is written into the page',
            input: "text('Hello', 10, 10)",
            run: function () {
                var pdf = doc();
                pdf.text('Hello', 10, 10);
                var out = pdf.output();
                return out.indexOf('%PDF') === 0 && out.indexOf('Hello') > 0 && out.indexOf('%%EOF') > 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'setFontSize',
            label: 'font size round trip',
            input: 'setFontSize(16)',
            run: function () {
                var pdf = doc();
                pdf.setFontSize(16);
                return pdf.getFontSize();
            },
            expected: function () {
                return 16;
            }
        },
        {
            name: 'setTextColor',
            label: 'text color round trip',
            input: 'setTextColor(0, 0, 255)',
            run: function () {
                var pdf = doc();
                pdf.setTextColor(0, 0, 255);
                return pdf.getTextColor();
            },
            expected: function () {
                return '#0000ff';
            }
        },
        {
            name: 'setDrawColor',
            label: 'draw color round trip',
            input: 'setDrawColor(255, 0, 0)',
            run: function () {
                var pdf = doc();
                pdf.setDrawColor(255, 0, 0);
                return pdf.getDrawColor();
            },
            expected: function () {
                return '#ff0000';
            }
        },
        {
            name: 'setFillColor',
            label: 'fill color round trip',
            input: 'setFillColor(0, 255, 0)',
            run: function () {
                var pdf = doc();
                pdf.setFillColor(0, 255, 0);
                return pdf.getFillColor();
            },
            expected: function () {
                return '#00ff00';
            }
        },
        {
            name: 'rect',
            label: 'a rectangle still produces a PDF',
            input: 'rect(10, 10, 20, 10)',
            run: function () {
                var pdf = doc();
                pdf.rect(10, 10, 20, 10);
                pdf.line(10, 40, 30, 40);
                pdf.circle(20, 60, 5);
                pdf.ellipse(20, 80, 5, 3);
                pdf.triangle(10, 90, 20, 90, 15, 100);
                pdf.roundedRect(10, 110, 20, 10, 2, 2);
                return pdf.output().indexOf('%PDF') === 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'addPage',
            label: 'addPage increases the page count',
            input: 'addPage()',
            run: function () {
                var pdf = doc();
                pdf.addPage();
                return pdf.getNumberOfPages();
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'deletePage',
            label: 'deletePage removes the added page',
            input: 'deletePage(2)',
            run: function () {
                var pdf = doc();
                pdf.addPage();
                pdf.deletePage(2);
                return pdf.getNumberOfPages();
            },
            expected: function () {
                return 1;
            }
        },
        {
            name: 'setLineWidth',
            label: 'line width round trip',
            input: 'setLineWidth(2)',
            run: function () {
                var pdf = doc();
                pdf.setLineWidth(2);
                return pdf.getLineWidth();
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'setCharSpace',
            label: 'character spacing round trip',
            input: 'setCharSpace(0.5)',
            run: function () {
                var pdf = doc();
                pdf.setCharSpace(0.5);
                return pdf.getCharSpace();
            },
            expected: function () {
                return 0.5;
            }
        },
        {
            name: 'setFileId',
            label: 'file id round trip',
            input: "setFileId('ABC123')",
            run: function () {
                var pdf = doc();
                pdf.setFileId('ABC123');
                return pdf.getFileId();
            },
            expected: function () {
                return 'ABC123';
            }
        },
        {
            name: 'pdfEscape',
            label: 'pdfEscape escapes parentheses',
            input: "pdfEscape('A(B)')",
            run: function () {
                return doc().pdfEscape('A(B)');
            },
            expected: function () {
                return 'A\\(B\\)';
            }
        },
        {
            name: 'setProperties',
            label: 'document properties can be set',
            input: "setProperties({ title: 'Fixed' })",
            run: function () {
                var pdf = doc();
                pdf.setProperties({ title: 'Fixed' });
                pdf.setDocumentProperties({ title: 'Fixed' });
                pdf.setDisplayMode('fullwidth');
                pdf.setFont('helvetica', 'bold');
                pdf.setFontStyle('italic');
                pdf.setFontType('normal');
                pdf.setLineCap(1);
                pdf.setLineDash([1, 1], 0);
                pdf.setLineJoin(1);
                pdf.setMiterLimit(2);
                pdf.setLineHeightFactor(1.5);
                pdf.setPage(1);
                pdf.setR2L(true);
                return pdf.getR2L() === true && pdf.getLineHeightFactor() === 1.5 && pdf.output().indexOf('%PDF') === 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'lines',
            label: 'lines accepts a segment list',
            input: 'lines([[10, 10]], 10, 10)',
            run: function () {
                var pdf = doc();
                pdf.lines([[10, 10]], 10, 10);
                return pdf.output().indexOf('%PDF') === 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'output',
            label: 'data uri output, or the missing btoa error on Rhino',
            input: "output('datauristring')",
            run: function () {
                var pdf = doc();
                pdf.text('Hello', 10, 10);
                try {
                    return pdf.output('datauristring').indexOf('data:application/pdf') === 0;
                } catch (error) {
                    return String(error.message).indexOf('btoa') !== -1;
                }
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'save',
            label: 'save needs the browser saveAs global',
            input: "save('a.pdf')",
            run: function () {
                try {
                    doc().save('a.pdf');
                    return 'saved';
                } catch (error) {
                    return String(error.message).indexOf('saveAs') === -1 ? String(error.message) : 'saveAs';
                }
            },
            expected: function () {
                return 'saveAs';
            }
        },
        {
            name: 'insertPage',
            label: 'insertPage increases the page count',
            input: 'insertPage(1)',
            run: function () {
                var pdf = doc();
                pdf.insertPage(1);
                return pdf.getNumberOfPages();
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'movePage',
            label: 'movePage keeps the page count',
            input: 'movePage(2, 1)',
            run: function () {
                var pdf = doc();
                pdf.addPage();
                pdf.movePage(2, 1);
                return pdf.getNumberOfPages();
            },
            expected: function () {
                return 2;
            }
        },
        {
            name: 'getLineHeight',
            label: 'getLineHeight follows the font size',
            input: 'setFontSize(16); getLineHeight()',
            run: function () {
                var pdf = doc();
                pdf.setFontSize(16);
                return pdf.getLineHeight();
            },
            expected: function () {
                return 18.4;
            }
        },
        {
            name: 'getFontList',
            label: 'the standard helvetica styles are registered',
            input: 'getFontList().helvetica',
            run: function () {
                return doc().getFontList().helvetica.join(',');
            },
            expected: function () {
                return 'normal,bold,italic,bolditalic';
            }
        },
        {
            name: 'f2',
            label: 'f2 formats a number to two decimals',
            input: 'f2(1.2)',
            run: function () {
                return doc().f2(1.2);
            },
            expected: function () {
                return '1.20';
            }
        },
        {
            name: 'setCreationDate',
            label: 'a PDF date string round-trips',
            input: "setCreationDate('D:20140901000000+00\\'00\\'')",
            run: function () {
                var pdf = doc();
                pdf.setCreationDate("D:20140901000000+00'00'");
                return pdf.getCreationDate();
            },
            expected: function () {
                return "D:20140901000000+00'00'";
            }
        },
        {
            name: 'addFont',
            label: 'addFont records a face, or refuses it once the virtual file system is loaded',
            input: "addFont('Custom-Regular', 'Custom', 'normal')",
            run: function () {
                var pdf = doc();
                try {
                    pdf.addFont('Custom-Regular', 'Custom', 'normal');
                    var list = pdf.getFontList().Custom;
                    return !!(list && list.join(',') === 'normal');
                } catch (error) {
                    return String(error.message).indexOf('Font does not exist in vFS') !== -1;
                }
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'clip',
            label: 'clip leaves a readable PDF',
            input: 'clip()',
            run: function () {
                var pdf = doc();
                pdf.clip();
                return pdf.output().indexOf('%PDF') === 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'clip_fixed',
            label: 'clip_fixed, or the missing Logger on Node',
            input: 'clip_fixed()',
            run: function () {
                var pdf = doc();
                try {
                    pdf.clip_fixed();
                    return pdf.output().indexOf('%PDF') === 0;
                } catch (error) {
                    return String(error.message).indexOf('Logger') !== -1;
                }
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'lstext',
            label: 'lstext, or the missing Logger on Node',
            input: "lstext('Hi', 10, 10)",
            run: function () {
                var pdf = doc();
                try {
                    pdf.lstext('Hi', 10, 10);
                    return pdf.output().indexOf('%PDF') === 0;
                } catch (error) {
                    return String(error.message).indexOf('Logger') !== -1;
                }
            },
            expected: function () {
                return true;
            }
        }
    ];
}

module.exports = cases;
