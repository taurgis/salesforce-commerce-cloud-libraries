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
        return {
            addDays: iso(addDays(new Date(2014, 8, 1), 10)),
            startOfYear: iso(startOfYear(new Date(2014, 6, 2))),
            parseISO: iso(parseISO('2016-01-01')),
            business: differenceInBusinessDays(new Date(2014, 6, 20), new Date(2014, 0, 10)),
            format: format(new Date(2014, 6, 2), 'yyyy-MM-dd'),
            formatLocale: format(new Date(2014, 6, 2), 'MMMM', { locale: locale }),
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
        return {
            to: parsed.note.to,
            body: parsed.note.body,
            xml: xml,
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
        var n = integer({ min: 1, max: 5 });
        var hashed = hash({ length: 8 });
        return {
            integer: typeof n === 'number' && n >= 1 && n <= 5,
            email: email().indexOf('@') > 0,
            guid: guid().length > 10,
            name: name().length > 1,
            bool: bool({ likelihood: 100 }) === true,
            hash: hashed.length === 8,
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
        var doc = new jsPDF();
        doc.setFontSize(16);
        doc.text(20, 20, 'Kite smoke');
        var output = doc.output();
        return {
            version: jsPDF.version,
            pdf: output.indexOf('%PDF') === 0,
            length: output.length,
            named: attempt('jsPDF', function () { return typeof require('jsPDF'); })
        };
    },
    jsPDFMain: function () {
        var jsPDF = require('*/main');
        var doc = new jsPDF();
        doc.text(20, 20, 'bundle');
        var output = String(doc.output());
        return { pdf: output.indexOf('%PDF') === 0, length: output.length };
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
