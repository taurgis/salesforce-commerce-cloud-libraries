'use strict';

/**
 * Smoke tests for the cartridge libraries, run by SFCC Kite.
 *
 * Put this folder's parent (`test/kite`) on the cartridge path together with
 * one library cartridge, then call `run` with `library` set to a suite name.
 * Each suite loads the library with a star require, for example require('star/add')
 * with the star written as the usual SFCC prefix. It also tries the cartridge-name
 * form the README uses (require('lodash/add')), which is how SFCC resolves modules.
 */

function attempt(label, fn) {
    try {
        return { label: label, ok: true, value: fn() };
    } catch (e) {
        return {
            label: label,
            ok: false,
            name: e && e.name,
            message: String(e && e.message ? e.message : e)
        };
    }
}

function iso(date) {
    function pad(n) { return n < 10 ? '0' + n : String(n); }
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
}

var suites = {
    lodash: function () {
        var add = require('*/add');
        var camelCase = require('*/camelCase');
        var chunk = require('*/chunk');
        var cloneDeep = require('*/cloneDeep');
        var isEqual = require('*/isEqual');
        var get = require('*/get');
        var template = require('*/template');
        var groupBy = require('*/groupBy');
        var memoize = require('*/memoize');
        var flatten = require('*/flatten');
        var unset = require('*/unset');
        var zipObjectDeep = require('*/zipObjectDeep');
        var trim = require('*/trim');
        var orderBy = require('*/orderBy');
        var cloneWith = require('*/cloneWith');
        var functionsIn = require('*/functionsIn');
        var extend = require('*/extend');
        var stubTrue = require('*/stubTrue');
        var bindAll = require('*/bindAll');
        var calls = 0;
        var memo = memoize(function (n) {
            calls += 1;
            return n * 2;
        });
        memo(2);
        memo(2);
        return {
            add: add(6, 4),
            camel: camelCase('__FOO_BAR__'),
            chunk: chunk(['a', 'b', 'c', 'd'], 2),
            clone: cloneDeep({ a: { b: 1 } }).a.b,
            equal: isEqual({ a: 1 }, { a: 1 }),
            get: get({ a: [{ b: { c: 3 } }] }, 'a[0].b.c'),
            template: template('hello <%= user %>!')({ user: 'fred' }),
            group: groupBy([6.1, 4.2, 6.3], Math.floor),
            memoCalls: calls,
            memoValue: memo(2),
            flatten: flatten([1, [2, [3]]]),
            trim: trim('  ab  '),
            unsetBlocked: (function () {
                var marker = 'kiteUnsetProbe';
                var numberPrototype = Number.prototype;
                numberPrototype[marker] = 1;
                var blocked = unset(0, 'constructor.prototype.' + marker) === false
                    && numberPrototype[marker] === 1;
                delete numberPrototype[marker];
                return blocked;
            }()),
            zipBlocked: (function () {
                var zipped = zipObjectDeep(['__proto__.kiteZipProbe'], ['x']);
                var polluted = ({ }).kiteZipProbe;
                return zipped.kiteZipProbe === undefined && polluted === undefined;
            }()),
            templateBlocked: attempt('template variable', function () {
                template('<%= a %>', { variable: 'a=1' });
            }).ok === false,
            orderByPath: (function () {
                var ordered = orderBy([{ a: { b: 2 } }, { a: { b: 1 } }], [['a', 'b']]);
                return ordered[0].a.b === 1 && ordered[1].a.b === 2;
            }()),
            cloneCustom: cloneWith({ a: 1 }, function () { return { c: 3 }; }).c === 3,
            functionsInherited: (function () {
                function Foo() { this.own = function () { return 1; }; }
                Foo.prototype.inherited = function () { return 2; };
                var names = functionsIn(new Foo());
                return names.indexOf('own') !== -1 && names.indexOf('inherited') !== -1;
            }()),
            extendAlias: extend({ z: 1 }, { a: 2 }).a === 2,
            stub: stubTrue() === true,
            bindAll: (function () {
                var view = { label: 'docs', click: function () { return this.label; } };
                bindAll(view, 'click');
                var click = view.click;
                return click() === 'docs';
            }()),
            named: attempt('lodash/add', function () { return typeof require('lodash/add'); })
        };
    },
    moment: function () {
        var moment = require('*/moment');
        return {
            version: moment.version,
            after: moment('2010-10-18').isAfter('2010-10-19'),
            before: moment('2010-10-18').isBefore('2010-10-19'),
            format: moment('2019-12-05').format('YYYY-MM-DD'),
            utc: moment.utc('2008-09-15T15:53:00').format('HH:mm'),
            duration: moment.duration(90, 'minutes').asHours(),
            week: moment('2014-09-01').isoWeek(),
            relative: moment('2014-09-01').from(moment('2014-09-03')),
            locale: (function () {
                var previous = moment.locale();
                moment.locale('nl');
                var value = moment('2019-12-05').format('MMMM');
                moment.locale(previous);
                return value;
            }()),
            named: attempt('moment/moment', function () { return typeof require('moment/moment'); })
        };
    },
    dateFns: function () {
        var addDays = require('*/addDays');
        var format = require('*/format');
        var startOfYear = require('*/startOfYear');
        var parseISO = require('*/parseISO');
        var differenceInBusinessDays = require('*/differenceInBusinessDays');
        var locale = require('*/locale/en-US/index');
        var nl = require('*/locale/nl/index');
        var parse = require('*/parse');
        var overlapping = require('*/areIntervalsOverlapping');
        var eachDay = require('*/eachDayOfInterval');
        var parsed = parse('02/11/2014', 'MM/dd/yyyy', new Date(2010, 0, 1));
        var days = eachDay({ start: new Date(2014, 8, 1), end: new Date(2014, 8, 3) });
        return {
            addDays: iso(addDays(new Date(2014, 8, 1), 10)),
            startOfYear: iso(startOfYear(new Date(2014, 6, 2))),
            parseISO: iso(parseISO('2016-01-01')),
            business: differenceInBusinessDays(new Date(2014, 6, 20), new Date(2014, 0, 10)),
            format: format(new Date(2014, 6, 2), 'yyyy-MM-dd'),
            formatLocale: format(new Date(2014, 6, 2), 'MMMM', { locale: locale }),
            formatNl: format(new Date(2014, 6, 2), 'dd MMMM yyyy', { locale: nl }),
            parse: iso(parsed),
            overlap: overlapping(
                { start: new Date(2014, 0, 1), end: new Date(2014, 0, 10) },
                { start: new Date(2014, 0, 8), end: new Date(2014, 0, 15) }
            ),
            eachDay: days.length,
            addZero: addDays(new Date(2014, 8, 1, 12, 30), 0).getTime() === new Date(2014, 8, 1, 12, 30).getTime(),
            monthEnd: iso(require('*/addMonths')(new Date(2021, 0, 31), 1)),
            named: attempt('date-fns/addDays', function () { return typeof require('date-fns/addDays'); })
        };
    },
    dateFnsOffset: function () {
        var serverOffSet = require('*/serverOffSet');
        var shifted = serverOffSet(new Date(2014, 6, 10, 23, 0));
        return { day: iso(shifted), hours: shifted.getHours() };
    },
    fastXml: function () {
        var parser = require('*/parser');
        var parsed = parser.parse('<note><to>Tove</to><body>hi</body></note>');
        var xml = new parser.j2xParser().parse({ test: 'value' });
        var proto = parser.parse('<__proto__><polluted>hacked</polluted></__proto__>', { ignoreAttributes: false });
        var cdata = new parser.j2xParser({ cdataTagName: '__cdata' }).parse({
            note: { __cdata: 'a]]>b' }
        });
        var numbers = parser.parse('<n><z>007</z><h>0x2f</h><e>1.2e2</e></n>');
        var strict = parser.parse('<n><z>007</z><h>0x2f</h><e>1.2e2</e></n>', {
            numParseOptions: { leadingZeros: false, hex: false, eNotation: false }
        });
        var built = new parser.j2xParser().parse({ row: { code: '007', hex: '0x2f', exp: '1.2e2' } });
        var round = parser.parse(built);
        return {
            to: parsed.note.to,
            body: parsed.note.body,
            xml: xml,
            protoPolluted: ({ }).polluted !== 'hacked',
            protoKey: proto && proto['#__proto__'] && proto['#__proto__'].polluted,
            cdataSafe: cdata.indexOf(']]]]><![CDATA[>') !== -1,
            leadingZero: numbers.n.z,
            hex: numbers.n.h,
            exponent: numbers.n.e,
            strictZero: strict.n.z,
            strictHex: strict.n.h,
            strictExponent: strict.n.e,
            built: built,
            roundCode: round.row.code,
            roundHex: round.row.hex,
            roundExponent: round.row.exp,
            named: attempt('fast-xml-parser/parser', function () { return typeof require('fast-xml-parser/parser'); })
        };
    },
    chance: function () {
        var integer = require('*/integer');
        var email = require('*/email');
        var guid = require('*/guid');
        var name = require('*/name');
        var bool = require('*/bool');
        var hash = require('*/hash');
        var natural = require('*/natural');
        var n = integer({ min: 1, max: 5 });
        var excluded = natural({ min: 3, max: 20, exclude: [9, 18] });
        var numerals = natural({ numerals: 2 });
        var hashed = hash({ length: 8 });
        return {
            integer: typeof n === 'number' && n >= 1 && n <= 5,
            email: email().indexOf('@') > 0,
            guid: guid().length > 10,
            name: name().length > 1,
            bool: bool({ likelihood: 100 }) === true,
            hash: hashed.length === 8,
            naturalExcluded: excluded !== 9 && excluded !== 18 && excluded >= 3 && excluded <= 20,
            numerals: numerals >= 10 && numerals <= 99,
            named: attempt('chance/integer', function () { return typeof require('chance/integer'); })
        };
    },
    ramda: function () {
        var add = require('*/add');
        var map = require('*/map');
        var pipe = require('*/pipe');
        var assoc = require('*/assoc');
        return {
            add: add(4)(6),
            map: map(function (n) { return n * 2; }, [1, 2, 3]),
            pipe: pipe(function (n) { return n + 1; }, function (n) { return n * 2; })(3),
            assoc: assoc('c', 3, { a: 1 }),
            named: attempt('ramda/add', function () { return typeof require('ramda/add'); })
        };
    },
    ramdaIndex: function () {
        var R = require('*/index');
        return { add: R.add(1)(2), keyCount: R.keys({ a: 1, b: 2 }).length };
    },
    jsPDF: function () {
        var jsPDF = require('*/jsPDF');
        var plain = new jsPDF();
        plain.setFontSize(16);
        plain.text(20, 20, 'Kite smoke');
        var plainOutput = plain.output();

        var slip = new jsPDF();
        slip.setProperties({
            title: 'Kite invoice',
            author: 'SFCC',
            subject: 'packing slip'
        });
        slip.setFont('times', 'roman');
        slip.setFontSize(14);
        slip.text(20, 20, 'Invoice line');
        slip.setFont('courier', 'bold');
        slip.text(20, 30, 'SKU-100');
        slip.setFont('helvetica', 'normal');
        slip.setFontSize(11);
        slip.text(20, 40, 'Line one of the slip\nLine two of the slip');
        slip.setLineWidth(0.4);
        slip.setLineCap('round');
        slip.setLineJoin('round');
        slip.line(20, 50, 100, 50);
        slip.setLineDash([2, 1], 0);
        slip.line(20, 55, 100, 55);
        slip.setLineDash([], 0);
        slip.rect(20, 60, 40, 15);
        slip.roundedRect(70, 60, 40, 15, 3, 3);
        slip.setFillColor(200, 200, 200);
        slip.circle(30, 90, 5, 'F');
        slip.addPage();
        slip.text(20, 20, 'Page two');
        var slipOutput = slip.output();

        var bundled = require('*/main');
        var tableDoc = new bundled();
        var body = [];
        var row;
        for (row = 0; row < 70; row += 1) {
            body.push(['SKU-' + row, 'Line ' + row, String(row + 1), '4.50']);
        }
        tableDoc.autoTable({
            head: [['SKU', 'Name', 'Qty', 'Price']],
            body: body,
            foot: [['', '', 'Total', '315.00']],
            theme: 'striped',
            styles: { fontSize: 9 },
            headStyles: { fillColor: [41, 128, 185] },
            columnStyles: { 2: { halign: 'right' } },
            margin: { top: 18, left: 14, right: 14 },
            showHead: 'everyPage',
            pageBreak: 'auto',
            rowPageBreak: 'auto',
            tableWidth: 'auto'
        });
        var tableOutput = tableDoc.output();
        var hookHits = 0;
        var hookDoc = new bundled();
        hookDoc.autoTable({
            startY: 24,
            head: [['Col']],
            body: [['alpha'], ['beta']],
            didParseCell: function () { hookHits += 1; },
            willDrawCell: function () { hookHits += 1; },
            didDrawCell: function () { hookHits += 1; },
            didDrawPage: function () { hookHits += 1; }
        });
        var htmlDoc = new bundled();
        htmlDoc.autoTable({ html: '#no-dom', body: [['kept-html']] });
        var gridDoc = new bundled();
        gridDoc.autoTable({
            theme: 'grid',
            columns: [{ header: 'SKU', dataKey: 'sku' }, { header: 'Qty', dataKey: 'qty' }],
            body: [{ sku: 'G-1', qty: 2 }],
            bodyStyles: { textColor: 20 }
        });
        var secondDoc = new bundled();
        secondDoc.autoTable({ body: [['first-table']] });
        var firstFinalY = secondDoc.lastAutoTable.finalY;
        secondDoc.autoTable({ body: [['second-table']] });
        var label = new bundled();
        label.qrCode('INV-1042', 14, 14, 36, { ecc: 'M', quietZone: 4 });
        label.qrCode('https://example.test/ticket', 60, 14, 36, { ecc: 'H' });
        label.barcode('CODE128', 'INV-1042', 14, 60, { height: 14, displayValue: true });
        label.barcode('EAN13', '590123412345', 14, 90, { height: 14, displayValue: true });
        label.barcode('EAN8', '9638507', 110, 90, { height: 12, displayValue: true });
        var labelOutput = label.output();
        var qr = require('*/barcodes/qr').encode('INV-1042', { ecc: 'L' });
        var code128 = require('*/barcodes/code128').encode('123456');
        var ean13 = require('*/barcodes/ean').encode13('590123412345');
        var ean8 = require('*/barcodes/ean').encode8('9638507');
        /**
         * @param {boolean} compress - whether to compress streams
         * @returns {Object} document and output
         */
        function invoiceDoc(compress) {
            var doc = new jsPDF({ compress: compress });
            var line;
            doc.text(20, 20, 'Compressed invoice line');
            for (line = 0; line < 30; line += 1) {
                doc.text(20, 28 + line * 6, 'SKU-100 holiday gift card sleeve and packing insert');
            }
            doc.addPage();
            doc.text(20, 20, 'Compressed page two');
            for (line = 0; line < 30; line += 1) {
                doc.text(20, 28 + line * 6, 'SKU-200 holiday gift card sleeve and packing insert');
            }
            return { doc: doc, output: doc.output() };
        }
        var packedInvoice = invoiceDoc(true);
        var packed = packedInvoice.doc;
        var packedOutput = packedInvoice.output;
        var plainPackedOutput = invoiceDoc(false).output;
        var outputHelper = require('*/output');
        var bytes = outputHelper.toBytes(plain);
        var encoded = outputHelper.toBase64(plain);
        var File = require('dw/io/File');
        var Encoding = require('dw/crypto/Encoding');
        var Bytes = require('dw/util/Bytes');
        var outFile = new File('/' + File.TEMP + File.SEPARATOR + 'jspdf-smoke-output.pdf');
        outputHelper.writeToFile(plain, outFile);
        var roundTrip = outputHelper.readFromFile(outFile);
        var attachment = outputHelper.toAttachment(plain, 'smoke.pdf');
        var decoded = Encoding.fromBase64(encoded);
        var high = 'PDF' + String.fromCharCode(0xe9);
        var printed = '';
        var headers = {};
        outputHelper.streamToResponse(plain, {
            setContentType: function (value) { headers.contentType = value; },
            setHttpHeader: function (name, value) { headers[name] = value; },
            getWriter: function () {
                return { print: function (text) { printed = text; } };
            }
        }, 'smoke.pdf', false);

        return {
            version: jsPDF.version,
            pdf: plainOutput.indexOf('%PDF') === 0,
            length: plainOutput.length,
            plain: plainOutput,
            slip: slipOutput,
            pages: slip.internal.getNumberOfPages(),
            lineWidth: slip.getLineWidth() === 0.4,
            named: attempt('jsPDF', function () { return typeof require('jsPDF'); }),
            tablePdf: tableOutput.indexOf('%PDF') === 0,
            tablePages: tableDoc.internal.getNumberOfPages() >= 3,
            tableFinalY: tableDoc.lastAutoTable.finalY > 0,
            tablePrev: tableDoc.previousAutoTable.finalY === tableDoc.lastAutoTable.finalY,
            tableSku: tableOutput.indexOf('SKU-69') > 0,
            tableHead: tableOutput.indexOf('SKU') > 0,
            hooks: hookHits >= 7,
            hookFinalY: hookDoc.lastAutoTable.finalY > 24,
            htmlIgnored: htmlDoc.output().indexOf('kept-html') > 0,
            grid: gridDoc.output().indexOf('G-1') > 0,
            stacked: secondDoc.lastAutoTable.finalY > firstFinalY,
            parseApi: typeof require('*/autotable/index').createTable === 'function',
            labelPdf: labelOutput.indexOf('%PDF') === 0,
            labelQr: labelOutput.indexOf(' re') > 0,
            labelCode: labelOutput.indexOf('INV-1042') > 0,
            labelEan: labelOutput.indexOf('5901234123457') > 0,
            qrVersion: qr.version === 1 && qr.moduleCount === 21 && qr.modules[0][0] === true,
            code128: code128.codes[0] === 105 && code128.bits.length === 68,
            ean13: ean13.text === '5901234123457' && ean13.bits.length === 95,
            ean8: ean8.text === '96385074' && ean8.bits.length === 67,
            compressHeader: packedOutput.indexOf('%PDF') === 0,
            compressFilter: packedOutput.indexOf('/FlateDecode') > 0,
            compressHidesText: packedOutput.indexOf('Compressed invoice line') === -1,
            compressSmaller: packedOutput.length < plainPackedOutput.length,
            compressPages: packed.internal.getNumberOfPages() === 2,
            defaultUncompressed: plainOutput.indexOf('/FlateDecode') === -1,
            namedOutput: attempt('jsPDF/output', function () { return typeof require('jsPDF/output').toBytes; }),
            bytesLength: bytes.getLength() === plainOutput.length,
            bytesHeader: bytes.byteAt(0) === 0x25,
            bytesString: bytes.toString('ISO-8859-1') === plainOutput,
            base64: encoded.length > 0,
            base64RoundTrip: decoded.getLength() === plainOutput.length
                && decoded.toString('ISO-8859-1') === plainOutput,
            fileRoundTrip: roundTrip === plainOutput,
            fileExists: outFile.exists(),
            latinKeepsByte: new Bytes(high, 'ISO-8859-1').getLength() === high.length,
            utf8ExpandsByte: new Bytes(high).getLength() > high.length,
            attachmentName: attachment.filename === 'smoke.pdf',
            attachmentType: attachment.contentType === 'application/pdf',
            attachmentBody: Encoding.fromBase64(attachment.content).toString('ISO-8859-1') === plainOutput,
            streamType: headers.contentType === 'application/pdf; charset=iso-8859-1',
            streamDisposition: headers['Content-Disposition'] === 'attachment; filename="smoke.pdf"',
            streamBody: printed === plainOutput
        };
    },
    jsPDFMain: function () {
        var jsPDF = require('*/main');
        var doc = new jsPDF();
        doc.text(20, 20, 'bundle');
        var output = String(doc.output());
        var header = 'data:/' + 'charset=s'.repeat(24);
        var parsedHeader = doc.extractImageFromDataUrl(header + 'base64,QQ==');
        var goodImage = doc.extractImageFromDataUrl('data:image/png;base64,QQ==');

        var png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
        var jpeg = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAAAAAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAACAAIDAREAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAACP/EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAVAQEBAAAAAAAAAAAAAAAAAAAHCf/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/ADoDFU3/2Q==';
        var rich = new jsPDF();
        rich.setProperties({ title: 'Kite label', author: 'SFCC' });
        rich.setFontSize(12);
        rich.text('alpha beta gamma delta epsilon zeta eta\nsecond paragraph of the label', 15, 20, {
            maxWidth: 70,
            align: 'left',
            lineHeightFactor: 1.2
        });
        rich.setFont('courier', 'normal');
        rich.text('CODE-55', 15, 60, { charSpace: 0.4, renderingMode: 'fill' });
        rich.setFont('helvetica', 'bold');
        rich.text('one two three\nlast', 15, 80, { align: 'justify', maxWidth: 60 });
        rich.setFont('helvetica', 'normal');
        rich.textWithLink('Track shipment', 15, 110, { url: 'https://example.test/track', maxWidth: 40 });
        rich.setDrawColor(0);
        rich.setLineWidth(0.3);
        rich.rect(15, 130, 50, 12);
        var pngAdded = attempt('png', function () {
            rich.addImage(png, 'PNG', 15, 150, 12, 12);
            return true;
        });
        rich.addImage(jpeg, 'JPEG', 35, 150, 12, 12);
        rich.addPage('a6', 'landscape');
        rich.text(10, 15, 'Label page');
        var richOutput = String(rich.output());

        return {
            pdf: output.indexOf('%PDF') === 0,
            length: output.length,
            plain: output,
            rich: richOutput,
            pages: rich.internal.getNumberOfPages(),
            png: pngAdded,
            redosRejected: parsedHeader === null,
            imageData: goodImage && goodImage.mimeType === 'image/png' && goodImage.data === 'QQ=='
        };
    },
    jsPDFPng: function () {
        var jsPDF = require('*/main');
        var pngs = {
            rgb: 'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAEklEQVR42mP4z8DAAMIM/4EAAB/uBfvxq7p3AAAAAElFTkSuQmCC',
            rgba: 'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRAD/AP8A/6C9p5MAAAAUSURBVAjXY/zPwNDAwMDAwMQABQAYJQGDbrW5GwAAAABJRU5ErkJggg==',
            gray: 'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAAAAABX3VL4AAAADklEQVR42mNQSGBY8AAABEYCAW8kmUUAAAAASUVORK5CYII=',
            indexed: 'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAMAAABFaP0WAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGUExURQD/AAAA/0IBkc4AAAAHdElNRQfqDAMSKzN6TDvKAAAADElEQVQI12NgYARCAAAMAAP6QNQPAAAAAElFTkSuQmCC',
            interlace: 'iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAIAAAGHzdqiAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRAD/AP8A/6C9p5MAAAAHdElNRQfqDAMSKzN6TDvKAAAAG0lEQVQI12MQVDJmEFQyZli1+wyUKahkDOEAAFLrBsdlZZhyAAAAAElFTkSuQmCC',
            indexedMask: 'iVBORw0KGgoAAAANSUhEUgAAAAMAAAADCAMAAABh9kWNAAAACVBMVEX/AAAA/wAAAP8tSs2KAAAAA3RSTlP//wDXyg1BAAAAEElEQVR42mNgYGQCIQYgCQAAQgAKGywBCwAAAABJRU5ErkJggg=='
        };
        var out = {};
        Object.keys(pngs).forEach(function (name) {
            var doc = new jsPDF();
            var started = Date.now();
            doc.addImage('data:image/png;base64,' + pngs[name], 'PNG', 20, 20, 30, 30);
            doc.text(20, 60, name);
            out[name] = {
                pdf: String(doc.output()),
                ms: Date.now() - started
            };
        });
        return out;
    },
    validator: function () {
        var isEmail = require('*/isEmail');
        var isURL = require('*/isURL');
        var isIBAN = require('*/isIBAN');
        var isVAT = require('*/isVAT');
        var isPostalCode = require('*/isPostalCode');
        var isCreditCard = require('*/isCreditCard');
        var isLuhnNumber = require('*/isLuhnNumber');
        var normalizeEmail = require('*/normalizeEmail');
        return {
            email: isEmail('name@example.com') === true,
            emailBad: isEmail('not-an-email') === false,
            url: isURL('https://example.com/path') === true,
            iban: isIBAN('DE89370400440532013000') === true,
            vat: isVAT('DE123456789', 'DE') === true,
            postal: isPostalCode('10115', 'DE') === true,
            card: isCreditCard('4111111111111111') === true,
            luhn: isLuhnNumber('4111111111111111') === true,
            normalized: normalizeEmail('Foo.Bar+tag@Gmail.com'),
            named: attempt('validator/isEmail', function () { return typeof require('validator/isEmail'); })
        };
    },
    semver: function () {
        var valid = require('*/valid');
        var compare = require('*/compare');
        var satisfies = require('*/satisfies');
        var inc = require('*/inc');
        var SemVer = require('*/SemVer');
        return {
            valid: valid('1.2.3') === '1.2.3',
            invalid: valid('1.2') === null,
            compare: compare('1.2.3', '1.2.4') === -1,
            satisfies: satisfies('1.2.3', '^1.0.0') === true,
            rejects: satisfies('2.0.0', '^1.0.0') === false,
            inc: inc('1.2.3', 'patch') === '1.2.4',
            parsed: new SemVer('1.2.3').version === '1.2.3',
            named: attempt('semver/valid', function () { return typeof require('semver/valid'); })
        };
    },
    bigJs: function () {
        var Big = require('*/Big');
        var price = new Big('19.99');
        return {
            plus: new Big('0.1').plus('0.2').toString() === '0.3',
            times: price.times(3).toFixed(2) === '59.97',
            div: new Big(10).div(3).toFixed(2) === '3.33',
            round: price.times('0.21').round(2).toString() === '4.2',
            named: attempt('big.js/Big', function () { return typeof require('big.js/Big'); })
        };
    },
    slugify: function () {
        var slugify = require('*/slugify');
        return {
            basic: slugify('foo bar baz') === 'foo-bar-baz',
            accent: slugify('Crème') === 'Creme',
            locale: slugify('Äpfel', { locale: 'de' }) === 'AEpfel',
            strict: slugify('foo_bar!', { strict: true }) === 'foobar',
            named: attempt('slugify/slugify', function () { return typeof require('slugify/slugify'); })
        };
    },
    jsonLogic: function () {
        var jsonLogic = require('*/logic');
        return {
            equal: jsonLogic.apply({ '==': [1, 1] }, {}) === true,
            variable: jsonLogic.apply({ var: 'total' }, { total: 12 }) === 12,
            branch: jsonLogic.apply({ if: [true, 'yes', 'no'] }, {}) === 'yes',
            truthy: jsonLogic.truthy([]) === false,
            named: attempt('json-logic-js/logic', function () { return typeof require('json-logic-js/logic').apply; })
        };
    },
    fastJsonPatch: function () {
        var jsonpatch = require('*/index');
        var document = { firstName: 'Albert', lastName: 'Einstein' };
        var patched = jsonpatch.applyPatch(document, [
            { op: 'replace', path: '/firstName', value: 'Joachim' }
        ]).newDocument;
        var observed = { sku: 'SKU-100' };
        var observer = jsonpatch.observe(observed);
        observed.sku = 'SKU-200';
        var generated = jsonpatch.generate(observer);
        jsonpatch.unobserve(observed, observer);
        return {
            patched: patched.firstName === 'Joachim' && patched.lastName === 'Einstein',
            pointer: jsonpatch.getValueByPointer({ person: { name: 'Marilyn' } }, '/person/name') === 'Marilyn',
            valid: jsonpatch.validate([{ op: 'replace', path: '/sku', value: 'A' }], { sku: 'B' }) === undefined,
            compared: jsonpatch.compare({ a: 1 }, { a: 2 })[0].op === 'replace',
            generated: generated.length === 1 && generated[0].path === '/sku' && generated[0].value === 'SKU-200',
            protoBlocked: attempt('proto', function () {
                jsonpatch.applyPatch({}, [{ op: 'add', path: '/__proto__/kitePatchProbe', value: true }]);
            }).ok === false,
            named: attempt('fast-json-patch/index', function () { return typeof require('fast-json-patch/index').applyPatch; })
        };
    },
    jsonPathPlus: function () {
        var JSONPath = require('*/index').JSONPath;
        var store = {
            store: {
                book: [
                    { category: 'reference', author: 'Nigel Rees', price: 8.95 },
                    { category: 'fiction', author: 'Evelyn Waugh', price: 12.99 }
                ],
                bicycle: { color: 'red', price: 19.95 }
            }
        };
        return {
            authors: JSONPath({ path: '$..author', json: store }).join(',') === 'Nigel Rees,Evelyn Waugh',
            filter: JSONPath({ path: '$..book[?(@.price<10)].author', json: store }).join(',') === 'Nigel Rees',
            pointer: JSONPath({
                path: '$.store.bicycle.color',
                json: store,
                resultType: 'pointer',
                wrap: false
            }) === '/store/bicycle/color',
            protoBlocked: attempt('proto', function () {
                JSONPath({ path: '$..[?(@.constructor)]', json: store });
            }).ok === false,
            nativeBlocked: attempt('native', function () {
                JSONPath({ path: '$..[?(@.price)]', json: store, eval: 'native' });
            }).ok === false,
            named: attempt('jsonpath-plus/index', function () { return typeof require('jsonpath-plus/index').JSONPath; })
        };
    },
    rhinodb: function () {
        var RhinoDB = require('*/db');
        var db = new RhinoDB({
            dbName: 'kite-smoke-db',
            rootPath: 'TEMP',
            encryptionKey: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA='
        });
        var users = db.getCollection('users');
        return {
            constructed: true,
            collection: typeof users.insert === 'function',
            insert: attempt('insert', function () {
                return users.insert({ email: 'ada@example.com', name: 'Ada' });
            }),
            named: attempt('rhinodb/db', function () { return typeof require('rhinodb/db'); })
        };
    }
};

function run(params) {
    var name = params && params.library;
    if (!name || typeof suites[name] !== 'function') {
        return { error: 'unknown library', names: Object.keys(suites) };
    }
    return attempt(name, suites[name]);
}

module.exports = { run: run };
