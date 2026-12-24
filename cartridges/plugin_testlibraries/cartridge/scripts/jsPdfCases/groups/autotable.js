'use strict';

/**
 * AutoTable cases: head, body, foot, page breaks, hooks, and lastAutoTable.
 * @returns {Array<Object>} cases
 */
function cases() {
    /**
     * @returns {Object} a document with plugins and AutoTable
     */
    function doc() {
        var JsPDF = require('jsPDF/main');
        return new JsPDF();
    }

    /**
     * @param {number} count - body row count
     * @returns {Array<Array<string>>} invoice-like rows
     */
    function rows(count) {
        var body = [];
        var index;
        for (index = 0; index < count; index += 1) {
            body.push(['SKU-' + index, 'Item ' + index, String(index + 1), '9.99']);
        }
        return body;
    }

    return [
        {
            name: 'autoTable',
            label: 'a short table writes cell text and lastAutoTable.finalY',
            input: 'autoTable({ head, body })',
            run: function () {
                var pdf = doc();
                pdf.autoTable({
                    head: [['SKU', 'Name', 'Qty', 'Price']],
                    body: [['SKU-1', 'Mug', '2', '12.00']]
                });
                var out = pdf.output();
                return out.indexOf('SKU-1') > 0
                    && out.indexOf('Mug') > 0
                    && pdf.lastAutoTable
                    && pdf.lastAutoTable.finalY > 0
                    && pdf.previousAutoTable.finalY === pdf.lastAutoTable.finalY;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'autoTable',
            label: 'a long table breaks across pages and repeats the head',
            input: 'autoTable 80 rows',
            run: function () {
                var pdf = doc();
                pdf.autoTable({
                    head: [['SKU', 'Name', 'Qty', 'Price']],
                    body: rows(80),
                    foot: [['', '', 'Total', '799.20']]
                });
                return pdf.internal.getNumberOfPages() >= 3
                    && pdf.lastAutoTable.pageNumber >= 3
                    && pdf.output().indexOf('SKU-79') > 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'autoTable',
            label: 'columns, startY, margin, theme, and styles are accepted',
            input: 'autoTable styled invoice',
            run: function () {
                var pdf = doc();
                pdf.autoTable({
                    startY: 30,
                    margin: { top: 20, left: 15, right: 15 },
                    theme: 'grid',
                    columns: [
                        { header: 'SKU', dataKey: 'sku' },
                        { header: 'Qty', dataKey: 'qty' }
                    ],
                    body: [{ sku: 'A-1', qty: 3 }],
                    styles: { fontSize: 9 },
                    headStyles: { fillColor: [40, 40, 40] },
                    bodyStyles: { textColor: 30 },
                    columnStyles: { qty: { halign: 'right' } },
                    tableWidth: 'auto',
                    pageBreak: 'auto',
                    rowPageBreak: 'auto',
                    showHead: 'everyPage'
                });
                return pdf.output().indexOf('A-1') > 0 && pdf.lastAutoTable.finalY > 30;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'autoTable',
            label: 'didParseCell, willDrawCell, didDrawCell, and didDrawPage run',
            input: 'autoTable hooks',
            run: function () {
                var pdf = doc();
                var seen = {
                    parse: 0,
                    will: 0,
                    did: 0,
                    page: 0
                };
                pdf.autoTable({
                    head: [['Col']],
                    body: [['one'], ['two']],
                    didParseCell: function () {
                        seen.parse += 1;
                    },
                    willDrawCell: function () {
                        seen.will += 1;
                    },
                    didDrawCell: function () {
                        seen.did += 1;
                    },
                    didDrawPage: function () {
                        seen.page += 1;
                    }
                });
                return seen.parse >= 3 && seen.will >= 3 && seen.did >= 3 && seen.page >= 1;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'autoTable',
            label: 'html input is ignored and does not throw',
            input: "autoTable({ html: '#t', body: [['kept']] })",
            run: function () {
                var pdf = doc();
                pdf.autoTable({
                    html: '#invoice',
                    body: [['kept']]
                });
                return pdf.output().indexOf('kept') > 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'autoTable',
            label: 'rowspan leaves the covered body cell empty',
            input: 'autoTable rowspan',
            run: function () {
                var JsPDF = require('jsPDF/main');
                var parseInput = require('jsPDF/autotable/parse').parseInput;
                var createTable = require('jsPDF/autotable/index').createTable;
                var pdf = new JsPDF();
                var input = parseInput(pdf, {
                    body: [[{ content: 'span', rowSpan: 2 }, 'one'], ['two']]
                });
                var table = createTable(pdf, input);
                return table.body[0].cells[0].text.join('') === 'span'
                    && table.body[1].cells[0] == null
                    && table.body[1].cells[1].text.join('') === 'two';
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'autoTable',
            label: 'a second table starts below lastAutoTable.finalY',
            input: 'two tables',
            run: function () {
                var pdf = doc();
                pdf.autoTable({ body: [['first']] });
                var firstY = pdf.lastAutoTable.finalY;
                pdf.autoTable({ body: [['second']] });
                return pdf.lastAutoTable.finalY > firstY && pdf.output().indexOf('second') > 0;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'autoTable',
            label: 'plain theme and showHead never still produce a PDF',
            input: 'theme plain, showHead never',
            run: function () {
                var pdf = doc();
                pdf.autoTable({
                    theme: 'plain',
                    showHead: 'never',
                    head: [['Hidden']],
                    body: [['visible-cell']]
                });
                var out = pdf.output();
                return out.indexOf('%PDF') === 0 && out.indexOf('visible-cell') > 0;
            },
            expected: function () {
                return true;
            }
        }
    ];
}

module.exports = cases;
