'use strict';

/**
 * fast-xml-parser parse, validate, build, numbers, CDATA, and __proto__.
 * @returns {Array<Object>} cases
 */
function cases() {
    var note = '<?xml version="1.0"?><note><to>Tove</to><body>hi</body></note>';
    var numbers = '<n><z>007</z><h>0x2f</h><e>1.2e2</e></n>';
    return [
        {
            name: 'parse',
            label: 'parses a note',
            input: note,
            legacy: 'parseTestSimple',
            run: function (parser) {
                return parser.parse(note);
            },
            expected: function () {
                return { note: { to: 'Tove', body: 'hi' } };
            }
        },
        {
            name: 'parse',
            label: 'parses repeated elements as an array',
            input: '<CATALOG><CD><TITLE>Empire Burlesque</TITLE></CD><CD><TITLE>Hide your heart</TITLE></CD></CATALOG>',
            legacy: 'parseTestArray',
            run: function (parser) {
                return parser.parse('<CATALOG><CD><TITLE>Empire Burlesque</TITLE></CD><CD><TITLE>Hide your heart</TITLE></CD></CATALOG>');
            },
            expected: function () {
                return { CATALOG: { CD: [{ TITLE: 'Empire Burlesque' }, { TITLE: 'Hide your heart' }] } };
            }
        },
        {
            name: 'parse',
            label: 'parses a soap price',
            input: '<soap:Envelope><soap:Body><m:Price>1.90</m:Price></soap:Body></soap:Envelope>',
            legacy: 'parseSoap',
            run: function (parser) {
                var parsed = parser.parse('<soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope/"><soap:Body><m:GetPriceResponse xmlns:m="https://www.w3schools.com/prices"><m:Price>1.90</m:Price></m:GetPriceResponse></soap:Body></soap:Envelope>');
                return parsed['soap:Envelope']['soap:Body']['m:GetPriceResponse']['m:Price'];
            },
            expected: function () {
                return 1.9;
            }
        },
        {
            name: 'j2xParser',
            label: 'builds xml from an object',
            input: "{ test: 'value' }",
            legacy: 'xmlFromJson',
            run: function (parser) {
                var XmlParser = parser.j2xParser;
                return new XmlParser().parse({ test: 'value' });
            },
            expected: function () {
                return '<test>value</test>';
            }
        },
        {
            name: 'parse',
            label: 'parses leading zeros, hex, and e-notation as numbers',
            input: numbers,
            legacy: 'numbers',
            run: function (parser) {
                return parser.parse(numbers);
            },
            expected: function () {
                return { n: { z: 7, h: 47, e: 120 } };
            }
        },
        {
            name: 'parse',
            label: 'numParseOptions keeps the original strings',
            input: numbers,
            legacy: 'numbersStrict',
            run: function (parser) {
                return parser.parse(numbers, {
                    numParseOptions: { leadingZeros: false, hex: false, eNotation: false }
                });
            },
            expected: function () {
                return { n: { z: '007', h: '0x2f', e: '1.2e2' } };
            }
        },
        {
            name: 'j2xParser',
            label: 'builds the number strings back into xml',
            input: "{ row: { code: '007', hex: '0x2f', exp: '1.2e2' } }",
            legacy: 'numbersBuilt',
            run: function (parser) {
                var XmlParser = parser.j2xParser;
                return new XmlParser().parse({ row: { code: '007', hex: '0x2f', exp: '1.2e2' } });
            },
            expected: function () {
                return '<row><code>007</code><hex>0x2f</hex><exp>1.2e2</exp></row>';
            }
        },
        {
            name: 'validate',
            label: 'accepts a closed tag',
            input: '<a>1</a>',
            run: function (parser) {
                return parser.validate('<a>1</a>');
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'validate',
            label: 'reports a mismatched close tag',
            input: '<a></b>',
            run: function (parser) {
                return parser.validate('<a></b>').err.code;
            },
            expected: function () {
                return 'InvalidTag';
            }
        },
        {
            name: 'parse',
            label: 'reads a CDATA section',
            input: '<a><![CDATA[hello]]></a>',
            run: function (parser) {
                return parser.parse('<a><![CDATA[hello]]></a>');
            },
            expected: function () {
                return { a: 'hello' };
            }
        },
        {
            name: 'j2xParser',
            label: 'escapes ]]> inside CDATA',
            input: "{ a: { __cdata: 'a]]>b' } }",
            run: function (parser) {
                var XmlParser = parser.j2xParser;
                return new XmlParser({ cdataTagName: '__cdata' }).parse({ a: { __cdata: 'a]]>b' } });
            },
            expected: function () {
                return '<a><![CDATA[a]]]]><![CDATA[>b]]></a>';
            }
        },
        {
            name: 'parse',
            label: 'renames a __proto__ tag',
            input: '<a><__proto__><x>1</x></__proto__></a>',
            run: function (parser) {
                return parser.parse('<a><__proto__><x>1</x></__proto__></a>');
            },
            expected: function () {
                return { a: { '#__proto__': { x: 1 } } };
            }
        },
        {
            name: 'getTraversalObj',
            label: 'traversal object converts back to json',
            input: '<a>1</a>',
            run: function (parser) {
                return parser.convertToJson(parser.getTraversalObj('<a>1</a>'), {});
            },
            expected: function () {
                return { a: 1 };
            }
        },
        {
            name: 'strnum',
            label: 'strnum parses a leading-zero integer',
            input: "toNumber('007')",
            run: function () {
                return require('fast-xml-parser/strnum')('007');
            },
            expected: function () {
                return 7;
            }
        },
        {
            name: 'strnum',
            label: 'strnum can keep a leading-zero string',
            input: "toNumber('007', { leadingZeros: false })",
            run: function () {
                return require('fast-xml-parser/strnum')('007', { leadingZeros: false });
            },
            expected: function () {
                return '007';
            }
        },
        {
            name: 'convertToJson',
            label: 'convertToJson reads a traversal object',
            input: '<a>1</a>',
            run: function (parser) {
                return parser.convertToJson(parser.getTraversalObj('<a>1</a>', {}), {});
            },
            expected: function () {
                return { a: 1 };
            }
        },
        {
            name: 'convertToJsonString',
            label: 'convertToJsonString returns a JSON string',
            input: '<a>1</a>',
            run: function (parser) {
                return parser.convertToJsonString(parser.getTraversalObj('<a>1</a>', {}), {});
            },
            expected: function () {
                return '{"a" : {"#text" : 1}}';
            }
        },
        {
            name: 'convertTonimn',
            label: 'convertTonimn encodes a number field',
            input: '<a>1</a> schema { a: "number" }',
            run: function (parser) {
                return parser.convertTonimn(parser.getTraversalObj('<a>1</a>', {}), { a: 'number' }, {});
            },
            expected: function () {
                return String.fromCharCode(198) + '1';
            }
        },
        {
            name: 'parseToNimn',
            label: 'parseToNimn encodes the same number field',
            input: '<a>1</a> schema { a: "number" }',
            run: function (parser) {
                return parser.parseToNimn('<a>1</a>', { a: 'number' }, {});
            },
            expected: function () {
                return String.fromCharCode(198) + '1';
            }
        }
    ];
}

module.exports = cases;
