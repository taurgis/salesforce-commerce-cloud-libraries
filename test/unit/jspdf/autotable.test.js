var assert = require('assert');
var jsPDF = require('../../../cartridges/jsPDF/jsPDF');
var parseInput = require('../../../cartridges/jsPDF/autotable/parse').parseInput;
var createTable = require('../../../cartridges/jsPDF/autotable/layout').createTable;
var resizeColumns = require('../../../cartridges/jsPDF/autotable/layout').resizeColumns;
var ellipsize = require('../../../cartridges/jsPDF/autotable/layout').ellipsize;
var autoTable = require('../../../cartridges/jsPDF/autotable/index').autoTable;
var Column = require('../../../cartridges/jsPDF/autotable/models').Column;
var DocHandler = require('../../../cartridges/jsPDF/autotable/document');

require('../../../cartridges/jsPDF/plugins/standard_fonts_metrics')(jsPDF.API);
require('../../../cartridges/jsPDF/plugins/split_text_to_size')(jsPDF.API);
require('../../../cartridges/jsPDF/plugins/annotations')(jsPDF.API);
require('../../../cartridges/jsPDF/autotable/index')(jsPDF);

/**
 * Join cell text the way the port stores it after parse.
 * @param {*} text - cell text
 * @returns {string} joined text
 */
function cellText(text) {
    if (Object.prototype.toString.call(text) === '[object Array]') {
        return text.join('');
    }
    return String(text);
}

/**
 * @returns {Object} a document in millimetres
 */
function doc() {
    return new jsPDF();
}

describe('AutoTable runner', function () {
    it('draws through the document method', function () {
        var pdf = doc();
        pdf.autoTable({ body: [['cell']] });
        assert.ok(pdf.output().indexOf('cell') > 0);
    });

    it('draws through the exported function', function () {
        var pdf = doc();
        autoTable(pdf, { body: [['cell']] });
        assert.ok(pdf.output().indexOf('cell') > 0);
    });

    it('adds a page from willDrawCell', function () {
        var pdf = doc();
        autoTable(pdf, {
            body: [['test']],
            willDrawCell: function () {
                pdf.addPage();
            }
        });
        assert.equal(pdf.internal.getCurrentPageInfo().pageNumber, 2);
    });
});

describe('AutoTable input parser', function () {
    it('ignores html when there is no DOM', function () {
        var pdf = doc();
        var input = parseInput(pdf, { html: '#table' });
        var table = createTable(pdf, input);
        assert.equal(table.body.length, 0);
    });

    it('parses array input', function () {
        var pdf = doc();
        var input = parseInput(pdf, {
            head: [['test', 'test']],
            body: [
                ['test', 'test'],
                ['test', 'test']
            ]
        });
        var table = createTable(pdf, input);
        assert.ok(table);
        assert.equal(table.head.length, 1);
        assert.equal(table.body.length, 2);
        assert.equal(table.foot.length, 0);
        assert.equal(Object.keys(table.head[0].cells).length, 2);
        assert.equal(cellText(table.head[0].cells[0].text), 'test');
        assert.ok(table.head[0].cells[0].minWidth > 0);
    });

    it('computes minReadableWidth from the longest word', function () {
        var pdf = doc();
        var input = parseInput(pdf, {
            head: [['aaaa', 'aa', 'aaa']],
            body: [['a', 'a', 'a']]
        });
        var table = createTable(pdf, input);
        var cols = table.columns;
        assert.ok(table.body[0].cells[0].minReadableWidth > 0);
        assert.ok(cols[0].minReadableWidth > cols[1].minReadableWidth);
        assert.ok(cols[1].minReadableWidth < cols[2].minReadableWidth);
    });

    it('parses object head rows', function () {
        var pdf = doc();
        var input = parseInput(pdf, {
            head: [
                {
                    id: 'ID',
                    name: 'Name',
                    email: 'Email',
                    city: 'City',
                    expenses: 'Expenses'
                }
            ]
        });
        var table = createTable(pdf, input);
        assert.equal(cellText(table.head[0].cells.id.text), 'ID');
        assert.equal(cellText(table.head[0].cells[0].text), 'ID');
    });

    it('parses content objects', function () {
        var pdf = doc();
        var input = parseInput(pdf, {
            head: [[{ content: 'test' }, 'test 2']],
            body: [
                ['body', 'test'],
                ['test', 'test']
            ]
        });
        var table = createTable(pdf, input);
        assert.equal(cellText(table.head[0].cells[0].text), 'test');
        assert.equal(cellText(table.head[0].cells[1].text), 'test 2');
        assert.equal(cellText(table.body[0].cells[0].text), 'body');
    });

    it('drops the cell covered by a rowspan', function () {
        var pdf = doc();
        var input = parseInput(pdf, {
            body: [[{ content: 'test', rowSpan: 2 }, 'one'], ['two']]
        });
        var table = createTable(pdf, input);
        assert.equal(cellText(table.body[0].cells[0].text), 'test');
        assert.equal(table.body[1].cells[0], null);
        assert.equal(cellText(table.body[0].cells[1].text), 'one');
        assert.equal(cellText(table.body[1].cells[1].text), 'two');
    });

    it('drops the second-column cell covered by a rowspan', function () {
        var pdf = doc();
        var input = parseInput(pdf, {
            body: [['one', { content: 'test', rowSpan: 2 }], ['two']]
        });
        var table = createTable(pdf, input);
        assert.equal(cellText(table.body[0].cells[0].text), 'one');
        assert.equal(cellText(table.body[0].cells[1].text), 'test');
        assert.equal(cellText(table.body[1].cells[0].text), 'two');
        assert.equal(table.body[1].cells[1], null);
    });
});

describe('AutoTable column resizer', function () {
    it('shrinks one column with no minimum to zero', function () {
        var col1 = new Column('col1', null, 0);
        var resizeWidth;
        col1.width = 700;
        col1.wrappedWidth = 700;
        resizeWidth = resizeColumns([col1], -700, function () {
            return 0;
        });
        assert.equal(col1.width, 0);
        assert.equal(resizeWidth, 0);
    });

    it('shrinks one column down to its minimum', function () {
        var col1 = new Column('col1', null, 0);
        var resizeWidth;
        col1.width = 700;
        col1.wrappedWidth = 700;
        col1.minWidth = 200;
        resizeWidth = resizeColumns([col1], -600, function (col) {
            return col.minWidth;
        });
        assert.equal(col1.width, 200);
        assert.equal(resizeWidth, -100);
    });

    it('shrinks two columns in proportion', function () {
        var w1 = 1200;
        var w2 = 400;
        var r = -500;
        var col1 = new Column('col1', null, 0);
        var col2 = new Column('col2', null, 1);
        var resizeWidth;
        col1.width = w1;
        col1.wrappedWidth = w1;
        col2.width = w2;
        col2.wrappedWidth = w2;
        resizeWidth = resizeColumns([col1, col2], r, function () {
            return 0;
        });
        assert.equal(col1.width, w1 + (r * (w1 / (w1 + w2))));
        assert.equal(col2.width, w2 + (r * (w2 / (w1 + w2))));
        assert.equal(resizeWidth, 0);
    });

    it('shrinks two columns and respects minima', function () {
        var w1 = 1200;
        var w2 = 400;
        var r = -500;
        var col1 = new Column('col1', null, 0);
        var col2 = new Column('col2', null, 1);
        var resizeWidth;
        col1.width = w1;
        col1.wrappedWidth = w1;
        col1.minWidth = 900;
        col2.width = w2;
        col2.wrappedWidth = w2;
        col2.minWidth = 100;
        resizeWidth = resizeColumns([col1, col2], r, function (col) {
            return col.minWidth;
        });
        assert.equal(col1.width, 900);
        assert.equal(col2.width, 200);
        assert.equal(resizeWidth, 0);
    });

    it('keeps equal columns equal after shrink', function () {
        var w1 = 1200;
        var w2 = 400;
        var r = -500;
        var col1 = new Column('col1', null, 0);
        var col2 = new Column('col2', null, 0);
        var col3 = new Column('col3', null, 0);
        var col4 = new Column('col4', null, 0);
        var resizeWidth;
        col1.width = w1;
        col1.wrappedWidth = w1;
        col1.minWidth = 350;
        col2.width = w2;
        col2.wrappedWidth = w2;
        col2.minWidth = 350;
        col3.width = w1;
        col3.wrappedWidth = w1;
        col3.minWidth = 350;
        col4.width = w2;
        col4.wrappedWidth = w2;
        col4.minWidth = 350;
        resizeWidth = resizeColumns([col1, col2, col3, col4], r, function (col) {
            return col.minWidth;
        });
        assert.equal(resizeWidth, 0);
        assert.equal(col1.width, col3.width);
        assert.equal(col2.width, col4.width);
        resizeWidth = resizeColumns([col1, col2, col4, col3], r, function (col) {
            return col.minWidth;
        });
        assert.equal(resizeWidth, 0);
        assert.equal(col1.width, col3.width);
        assert.equal(col2.width, col4.width);
    });

    it('grows two columns in proportion', function () {
        var w1 = 50;
        var w2 = 60;
        var r = 1000;
        var col1 = new Column('col1', null, 0);
        var col2 = new Column('col2', null, 1);
        var resizeWidth;
        col1.width = w1;
        col1.wrappedWidth = w1;
        col2.width = w2;
        col2.wrappedWidth = w2;
        resizeWidth = resizeColumns([col1, col2], r, function () {
            return 0;
        });
        assert.equal(Math.round(col1.width), Math.round(w1 + (r * (w1 / (w1 + w2)))));
        assert.equal(Math.round(col2.width), Math.round(w2 + (r * (w2 / (w1 + w2)))));
        assert.equal(resizeWidth, 0);
    });

    it('grows three columns and honours a minimum', function () {
        var w1 = 50;
        var w2 = 60;
        var w3 = 70;
        var r = 1000;
        var col1 = new Column('col1', null, 0);
        var col2 = new Column('col2', null, 1);
        var col3 = new Column('col3', null, 1);
        var resizeWidth;
        col1.width = w1;
        col1.wrappedWidth = w1;
        col1.minWidth = 500;
        col2.width = w2;
        col2.wrappedWidth = w2;
        col3.width = w3;
        col3.wrappedWidth = w3;
        resizeWidth = resizeColumns([col1, col2, col3], r, function (col) {
            return col.minWidth;
        });
        assert.equal(col1.width, 500);
        assert.equal(
            Math.round(col2.width),
            Math.round(w2 + ((r - col1.minWidth + w1) * (w2 / (w2 + w3))))
        );
        assert.equal(
            Math.round(col3.width),
            Math.round(w3 + ((r - col1.minWidth + w1) * (w3 / (w2 + w3))))
        );
        assert.equal(resizeWidth, 0);
    });
});

describe('AutoTable ellipsize', function () {
    it('shortens a string that does not fit', function () {
        var handler = new DocHandler(doc());
        var text = ['lorem ipsum'];
        var str = ellipsize(text, 0, {}, handler, '...')[0];
        assert.ok(str.length < 5);
        assert.equal(str.substring(str.length - 3), '...');
        str = ellipsize(text, 100, {}, handler, '...')[0];
        assert.equal(str.length, 11);
    });

    it('shortens every line of a string array', function () {
        var handler = new DocHandler(doc());
        var text = ['lorem ipsum', 'lorem ipsum ipsum'];
        var str = ellipsize(text, 0, {}, handler, '...');
        assert.ok(str[0].length < 5);
        assert.ok(str[1].length < 5);
        assert.equal(str[0].substring(str[0].length - 3), '...');
        assert.equal(str[1].substring(str[1].length - 3), '...');
        str = ellipsize(text, 100, {}, handler, '...');
        assert.equal(str[0].length, 11);
        assert.equal(str[1].length, 17);
    });
});

describe('AutoTable page breaks', function () {
    it('repeats the head on later pages and records finalY', function () {
        var pdf = doc();
        var body = [];
        var index;
        for (index = 0; index < 80; index += 1) {
            body.push(['SKU-' + index, 'Item ' + index, '1', '9.99']);
        }
        pdf.autoTable({
            head: [['SKU', 'Name', 'Qty', 'Price']],
            body: body,
            foot: [['', '', 'Total', '799.20']]
        });
        assert.ok(pdf.internal.getNumberOfPages() >= 3);
        assert.ok(pdf.lastAutoTable.pageNumber >= 3);
        assert.ok(pdf.lastAutoTable.finalY > 0);
        assert.equal(pdf.previousAutoTable.finalY, pdf.lastAutoTable.finalY);
        assert.ok(pdf.output().indexOf('SKU-79') > 0);
    });
});
