# JS Libraries for Salesforce Commerce Cloud B2C #

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/taurgis)

This repository contains libraries converted and tested to work with the latest version of Salesforce Commerce Cloud B2C (Formerly Demandware).

The libraries converted/tested here are to enhance the developer experience in the back-end and to speed up development.

Certain libraries don't work because of functions that are available in, for example, Node.JS but don't work in Salesforce Commerce Cloud because of slight differences in syntax or the unavailability of certain Objects.

With this project I hope to convert some of these libraries to work with Salesforce Commerce Cloud B2C.

**Converted libraries**

- Moment.js
- Lodash
- date-fns
- fast-xml-parser
- chance
- ramda
- jsPDF
- validator
- semver
- big.js
- slugify
- json-logic-js
- fast-json-patch
- jsonpath-plus

## Setting up the libraries in your project ##

* Download and unpack repo content
* Copy the library folders in the "*cartridges*" to your project (this to get Intellisense since the "*require*" syntax is different from the official library in most cases.)
* Upload it to the dev boxes, demo, staging, development & production

> **Note**: You do not need to add the libraries to the cartridge path if you put them on the same level as the other cartridges.
>
> You can write code like this:
>
>```javascript
>  var first = require('lodash/first');
>
>  first([1, 2, 3]);
>````

## Converted libraries ##
First of all, I want to thank the creators of the libraries for all the work they have done. All I have done is rewrite the code to work with Salesforce Commerce Cloud B2C, in some cases new functions will be added to the repository that is not in the original. So the documentation will start to differentiate after some time.

> *I will not always be monitoring updates that happen to the original repositories, so pull requests are always happily accepted to keep this repository up to date with new features or new libraries!*
>
> **!!!** *Please note that not all scenario's have been tested and some functions may have not been converted fully. If you find any bugs, please report them with an example so we can see if it is possible to resolve.* **!!!**

_____

| Library | Repository | Version | Notes |
|-|-|-| -|
| Moment.js | https://github.com/moment/moment/ |  2.31.0 |  A lightweight JavaScript date library for parsing, validating, manipulating, and formatting dates. Use `require('moment/moment')`. The common path loads one core file. English is built in. Other locales load from `locale/` when `moment.locale(name)` needs them. Duration, relative time, calendar, week, era, weekday units, and custom-format parsing load on first use. |
| lodash | https://github.com/lodash/lodash | 5.0.0 | Modular sources (lodash 5 was never published). Security fixes through lodash 4.18.1 are ported (`template`, `unset`/`omit`, `set`/`zipObjectDeep`, `trim`/`trimEnd`/`toNumber`). Also ported: `orderBy` path arrays, `cloneWith`, `cloneDeepWith`, `bindAll`, `functionsIn`, `extend` / `extendWith`, and the `stub*` helpers. `debounce`, `throttle`, `delay`, and `defer` are left out: they need `setTimeout`, and Rhino on SFCC has no timer or event loop. The 4.18.1 sources themselves are not dropped in.
| date-fns | https://github.com/date-fns/date-fns | 2.30.0 | CommonJS build. Public calls stay `require('date-fns/addDays')` via a one-line shim next to `addDays/index.js`. The `@babel/runtime` helpers that build needs are vendored in `date-fns/_babel` (MIT, one file each). `serverOffSet.js` is the SFCC site-timezone helper. 4.4.0 is ESM and is not ported. `intlFormat` and `intlFormatDistance` call `Intl`, which this Rhino build does not provide.
| fast-xml-parser | https://github.com/NaturalIntelligence/fast-xml-parser | 3.21.1 | `strnum` 1.1.2 (MIT) is vendored as `strnum.js`. The default parameter is rewritten for Rhino. `__proto__` tag and attribute names (CVE-2023-26920) and CDATA `]]>` escaping (CVE-2026-41650) are kept. 4.x and 5.x use `class`, spread and computed property names and are not ported. `cli.js` and `read.js` need Node `http` and streams and are not included.
| chance | https://github.com/chancejs/chancejs | 1.1.0 | `natural({ exclude })` matches the 1.1.13 numeric-sort fix. The rest of 1.1.13 (emoji, music genre, birthday age bounds, country data) is not ported. Use `require('chance/integer')` and the other per-function modules. There is no `chance.js`.
| ramda | https://github.com/ramda/ramda | 0.32.0 | A practical functional library for JavaScript programmers. Updated from 0.26.1. This is the latest release.
| jsPDF | https://github.com/parallax/jsPDF | 1.5.3 | `addImage` data-URL parsing no longer uses the ReDoS regular expressions (CVE-2021-23353, GHSA-w532-jxjh-hjhj). PNG is supported via `libs/png.js` (PNG.js, Devon Govett, MIT, from jsPDF 1.5.3 `src/libs/png.js`) and `libs/zlib.js` (pdf.js inflate, Mozilla, MIT, from jsPDF 1.5.3 `src/libs/zlib.js`). Text leading defaults to 1.15, `maxWidth` keeps existing line breaks, and justified text resets word spacing. `addJS` and link/annotation strings escape parentheses (GHSA-9vjf-qc39-jprp and the 4.2.1 free-text color injection). `jsPDF.version` in the source is still the upstream placeholder `0.0.0`. 4.x uses `class`. The Node file-read issue CVE-2025-68428 does not apply: this port has no filesystem `loadFile`. Tables: `jspdf-autotable` 3.5.6 (Simon Bengtsson, MIT) is in `autotable/` and loads with `require('jsPDF/main')`. Use `doc.autoTable({ head, body, foot, columns, startY, margin, theme, styles, headStyles, bodyStyles, columnStyles, didParseCell, willDrawCell, didDrawCell, didDrawPage, showHead, pageBreak, rowPageBreak, tableWidth })`. After a table, `doc.lastAutoTable.finalY` and `doc.previousAutoTable.finalY` are the bottom of that table. Long tables break across pages and repeat the head. The `html` option is not supported: SFCC has no DOM table to read. 3.5.6 is the last AutoTable release whose peer dependency is jsPDF `^1.5.3`. QR, Code 128, EAN-13, and EAN-8 are drawn as vector rectangles by `doc.qrCode` and `doc.barcode` after `require('jsPDF/main')`. The QR encoder follows qrcode-generator 1.4.4 (Kazuhiko Arase, MIT): byte mode, UTF-8, ECC L/M/Q/H, automatic version, quiet zone, and module size. `require('jsPDF/barcodes/qr').encode`, `require('jsPDF/barcodes/code128').encode`, and `require('jsPDF/barcodes/ean').encode` return the matrix or bar pattern without a document. `new jsPDF({ compress: true })` writes FlateDecode page and font streams. The deflate module loads on the first compressed stream. `require('jsPDF/output')` turns `output()` into `dw.util.Bytes`, base64, a file, or an HTTP response. `writeToFile` and `readFromFile` use `dw.io` and run only in jobs or other non-storefront contexts. |
| validator | https://github.com/validatorjs/validator.js | 13.15.35 | One module per function. Use `require('validator/isEmail')`, `require('validator/isURL')`, and the other validators and sanitizers. Default parameters, `Set`, `Array.from`, and the regex `s` flag on the Italian identity-card check are rewritten for Rhino. The browser bundle and the AMD/window loader tests are not included. |
| semver | https://github.com/npm/node-semver | 7.8.6 | One module per function. Use `require('semver/valid')`, `require('semver/satisfies')`, and `require('semver/SemVer')`. Classes are constructor functions. Default parameters, spread, `Map`, `Set`, and `Symbol` are rewritten for Rhino. The CLI, `preload.js`, and the barrel `index.js` are not included. |
| big.js | https://github.com/MikeMcl/big.js | 7.0.1 | Exact decimal arithmetic. Use `require('big.js/Big')`. The constructor and prototype methods keep the upstream API, including `plus`/`add`, `minus`/`sub`, and `times`/`mul`. Helpers live in `internal/`. The UMD and ESM builds are not included. |
| slugify | https://github.com/simov/slugify | 1.6.9 | Use `require('slugify/slugify')`. The charMap and locale tables are separate modules. `extend` updates the shared charMap. `Object.assign` is rewritten. When `String.prototype.normalize` is missing, a Latin combining-mark composer runs first. The TypeScript declarations are not included. |
| json-logic-js | https://github.com/jwadhams/json-logic-js | 2.0.5 | Use `require('json-logic-js/logic')`. `apply`, `add_operation`, `rm_operation`, `is_logic`, `truthy`, `get_operator`, `get_values`, `uses_data`, and `rule_like` are separate modules. Each built-in operation is its own file. The `==` and `!=` operators use a local loose-equality helper. The UMD wrapper and the remote test downloader are not included. |
| fast-json-patch | https://github.com/Starcounter-Jack/JSON-Patch | 3.2.0 | Use `require('fast-json-patch/index')`. The common path loads the entry and `core.js`: apply, validate, compare, and the path helpers. `observe`, `unobserve`, and `generate` load `duplex.js` on first use. On SFCC the observe callback only runs inside `generate()`. There are no timers or DOM events. |
| jsonpath-plus | https://github.com/JSONPath-Plus/JSONPath | 11.3.0 | Use `require('jsonpath-plus/index').JSONPath`. The common path loads the entry and `core.js`. Path helpers load on the first evaluate. Filter and script expressions load the safe evaluator and jsep. `eval: "native"` is unavailable on SFCC. Inherited `constructor`, `prototype`, and `__proto__` reads are blocked. |

## Version notes

- Moment 2.24.0 → 2.31.0. The cartridge keeps `require('moment/moment')` as the public entry. English stays built in. `moment.locale('nl')` loads `locale/nl.js` and switches formatting to Dutch, matching upstream Moment. The previous single-file cartridge stayed on English because it shipped no locale files. Duration, `from` / `to` / `humanize`, calendar, week and ISO week, era, weekday parsing, and custom-format parsing load on first use.
- ramda 0.26.1 → 0.32.0.
- lodash stays on the modular 5.0.0 sources. Security fixes from 4.17.21 through 4.18.1 are applied by hand. `orderBy(collection, [['a', 'b']])` sorts by that path, matching lodash 4.17.19. Added `cloneWith`, `cloneDeepWith`, `bindAll`, `functionsIn`, `extend` (`assignIn`), `extendWith` (`assignInWith`), `stubArray`, `stubFalse`, `stubObject`, `stubString`, and `stubTrue`. `debounce`, `throttle`, `delay`, and `defer` are not included. Each one schedules work with `setTimeout` / `clearTimeout`, and a B2C Commerce script has no `setTimeout` and no event loop, so those functions cannot run on SFCC. `isDate` checks that `getDay` is a function before calling it, so a non-date returns false on Rhino instead of throwing.
- date-fns  v2.0.0-beta.4 → 2.30.0 CommonJS. Each public function is still `require('date-fns/addDays')`: that file re-exports `addDays/index.js`, which is what the library requires internally. The Babel helpers the 2.30 build calls (`interopRequireDefault`, `classCallCheck`, `createClass`, `defineProperty`, `assertThisInitialized`, `inherits`, `createSuper`, `typeof`, `createForOfIteratorHelper`) live in `date-fns/_babel`, one file each, MIT, from `@babel/runtime`. `serverOffSet.js` still shifts a date by `dw/system/Site.getTimezoneOffset()`. The daylight-saving behaviour in `addDays`, `addMonths` and `differenceInDays` is the 2.30 behaviour. 4.4.0 is ESM. `intlFormat` and `intlFormatDistance` are present and call `Intl.DateTimeFormat` / `Intl.RelativeTimeFormat`.

### date-fns changes since v2.0.0-beta.4

Callers of the beta.4 cartridge should expect the following on 2.30.0:

- `format` and `parse` treat `yyyy` / `yy` as the calendar year and `dd` / `d` as the day of the month. `YYYY` and `YY` are week-numbering years, and `D` and `DD` are the day of the year. Those four tokens throw `RangeError` unless you pass `useAdditionalWeekYearTokens: true` or `useAdditionalDayOfYearTokens: true`. The beta.4 cartridge already rejected them; 2.30.0 keeps that and the message points at the unicodeTokens document. An invalid date passed to `format` throws `RangeError` (`Invalid time value`).
- A string is not a date. `addDays('2014-09-01', 1)` returns an Invalid Date. Parse it with `parseISO` or `parse` first. That has been the rule since v2.0.0-beta.1.
- `addMonths` clamps to the last valid day when the target month is shorter: 31 December plus 2 months is 28 February 2015. `differenceInDays` counts full 24-hour spans, so 23:59 to the next midnight is 0 days.
- `setDefaultOptions` / `getDefaultOptions` (added in 2.29.0) set the default `weekStartsOn`, `firstWeekContainsDate`, and `locale` for later calls. Set a key to `undefined` to remove it. `getDefaultOptions` returns a clone.
- `differenceInHours`, `differenceInMinutes`, `differenceInQuarters`, `differenceInSeconds`, and `differenceInWeeks` take `roundingMethod` (`trunc` by default, also `ceil`, `floor`, `round`). `roundToNearestMinutes` takes the same option. `areIntervalsOverlapping` takes `{ inclusive: true }` so a shared endpoint counts as an overlap. `intervalToDuration` returns positive parts for a reversed interval.
- `fp/` functions are curried and take the date last: `require('date-fns/fp/addDays')(10)(date)`. `intlFormat` and `intlFormatDistance` need `Intl`, which this Rhino build does not provide, so those two calls throw on SFCC.
- New functions include `formatISO`, `formatISO9075`, `formatRFC3339`, `formatRFC7231`, `parseJSON`, `formatDuration`, `intervalToDuration`, `clamp`, `add` / `sub`, the `next*` / `previous*` weekday helpers, and the duration converters (`milliseconds`, `hoursToMinutes`, and the rest). `serverOffSet` is unchanged.
- fast-xml-parser 3.12.16 → 3.21.1. `strnum` 1.1.2 is `cartridges/fast-xml-parser/strnum.js` (MIT). `toNumber` takes its options argument without a default parameter. Tag and attribute names still cannot assign `__proto__`, and a `]]>` inside CDATA is still escaped. Numeric text follows strnum: leading zeros, `0x` hex, and exponent notation, each switchable with `numParseOptions`. Bindings in the parser are `let`. On this Rhino, `const` is function-scoped and keeps the first value when a loop runs again. 4.x and 5.x are not ported.
- chance stays on 1.1.0, one module per function, with the `natural` exclusion fix from 1.1.13. Upstream 1.1.13 is one file and uses a default parameter.
- jsPDF stays on the 1.5.3 port. `addImage` still uses the linear data-URL parsers. PNG support is the 1.5.3 `processPNG` path: `libs/png.js` (PNG.js, copyright 2011 Devon Govett, MIT) and `libs/zlib.js` (inflate extracted from pdf.js, copyright 2011 Mozilla Foundation, MIT). Canvas loading and APNG playback from PNG.js are not included. RGB, grayscale, and indexed images that are not interlaced keep the original IDAT flate stream with PDF predictor 15. Alpha (SMask) and Adam7 interlaced images are decoded in the script and stored uncompressed unless the document was created with `compress: true`, in which case those samples are written as FlateDecode. A 64×64 RGBA decode is well under a second. A palette with one fully transparent index uses a PDF Mask. `new jsPDF({ compress: true })` (or `compressPdf: true`) compresses page content streams and embedded font streams with FlateDecode. `libs/deflate.js` is an RFC 1951 fixed-Huffman deflate with a zlib wrapper; `plugins/filters.js` applies it. Both load on the first compressed stream, so a document that does not ask for compression does not pay for them. JPEG and PNG IDAT streams keep their own filters. `html()`, canvas, `context2d`, AcroForm, encryption, WebP, BMP, and GIF are not ported: they need a DOM, extra dependencies, or syntax Rhino rejects. `save`, `blob`, and `datauri` output still need browser globals (`document`, `Blob`, `btoa`, `URL`). Use `output()` for the PDF string. That string is binary: each character is one byte. `require('jsPDF/output')` encodes it as ISO-8859-1. `toBytes(doc)` returns `dw.util.Bytes`. `toBase64(doc)` returns base64. `writeToFile(doc, file)` writes with `FileWriter` and encoding `ISO-8859-1`. `readFromFile(file)` reads that file back. `streamToResponse(doc, response, filename, inline)` sets `Content-Type: application/pdf; charset=iso-8859-1` and `Content-Disposition`, then writes the bytes. The default `Bytes` and `FileWriter` encoding is UTF-8, which would rewrite bytes above 0x7F. There is no `dw.io.RandomAccessFileWriter`. `dw.io.FileWriter` is forbidden in a storefront request: the quota `api.dw.io.FileWriter(File,String)` has limit 0, so `writeToFile`, `readFromFile`, and any other `dw.io` file writing work only in a job or another non-storefront context. A storefront controller should stream the PDF with `streamToResponse`. `dw.net.Mail.addAttachment(File)` exists from B2C Commerce 25.9 and is restricted to job context: write the file, then `attachFile(mail, file)`. See [Class Mail](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.Mail.html). A storefront request should pass `toAttachment(doc, filename)` (`filename`, `contentType`, base64 `content`) to an email service through `dw.svc`. AutoTable 3.5.6 is ported as `cartridges/jsPDF/autotable/` (MIT, Simon Bengtsson). `require('jsPDF/main')` attaches `doc.autoTable`. Pass `head`, `body`, `foot`, and `columns` as arrays or objects. A table that does not fit continues on the next page and draws the head again when `showHead` is `everyPage` (the default). `doc.lastAutoTable.finalY` is the Y after the table. The `html` option cannot run on SFCC and is ignored. QR codes and Code 128, EAN-13, and EAN-8 barcodes are drawn as filled rectangles, with no canvas and no image. `require('jsPDF/main')` adds `doc.qrCode(text, x, y, size, options)` and `doc.barcode(type, text, x, y, options)`. QR options are `ecc` (`L`, `M`, `Q`, `H`), `moduleSize`, `quietZone`, and `color`. Barcode `type` is `CODE128`, `EAN13`, or `EAN8`. Code 128 switches among sets A, B, and C. EAN adds the check digit when it is omitted. The same encoders are plain functions on `jsPDF/barcodes/qr`, `jsPDF/barcodes/code128`, and `jsPDF/barcodes/ean`. The QR tables and algorithm follow qrcode-generator 1.4.4 (copyright 2009 Kazuhiko Arase, MIT). Later 2.x–4.x text fixes that fit a B2C script are in: default line height 1.15, `maxWidth` wrapping that keeps newlines, justified text that does not leak word spacing or divide by zero, `getLineWidth` with negative widths clamped to 0, centered `cell` text, `textWithLink` alignment and wrapping, and PDF-string escaping in `addJS`, links, and annotations. Smoke scripts for these libraries are in `test/kite`.

### Example code ###

``` javascript
var moment = require('moment/moment');

moment('2010-10-18').isAfter('2010-10-19')
```

___


``` javascript
var camelCase = require('lodash/camelCase');
var capitalize =  require('lodash/capitalize');

camelCase('__FOO_BAR__TEST');
capitalize('fRED');
```
___

``` javascript
var addDays = require('date-fns/addDays');
var startOfYear = require('date-fns/startOfYear');

addDays(new Date(), 5);
startOfYear(new Date());
```
___

``` javascript
var parser = require('fast-xml-parser/parser');

var jsonObject = parser.parse('<note><to>Tove</to></note>');
```
___
``` javascript
var parser = require('chance/chance');

chance.guid();
```
___

``` javascript
var add = require('ramda/add');

add(4)(6)
```
___

``` javascript
var isEmail = require('validator/isEmail');
var isIBAN = require('validator/isIBAN');

isEmail('name@example.com');
isIBAN('DE89370400440532013000');
```
___

``` javascript
var valid = require('semver/valid');
var satisfies = require('semver/satisfies');

valid('1.2.3');
satisfies('1.2.3', '^1.0.0');
```
___

``` javascript
var Big = require('big.js/Big');

new Big('19.99').times('1.21').round(2).toFixed(2);
```
___

``` javascript
var slugify = require('slugify/slugify');

slugify('Crème Brûlée', { locale: 'fr', lower: true });
```
___

``` javascript
var jsonLogic = require('json-logic-js/logic');

jsonLogic.apply({ '>': [{ var: 'cart.total' }, 50] }, { cart: { total: 75 } });
```
___

``` javascript
var jsonpatch = require('fast-json-patch/index');

jsonpatch.applyPatch({ firstName: 'Albert' }, [
    { op: 'replace', path: '/firstName', value: 'Joachim' }
]);
```
___

``` javascript
var JSONPath = require('jsonpath-plus/index').JSONPath;

JSONPath({ path: '$.store.book[*].author', json: store });
```
___

``` javascript
    var jsPDF = require('jsPDF')

    var doc = new jsPDF()

    doc.setFontSize(25)
    doc.text(35, 5, 'Forward loves jsPDF')

    response.setContentType('application/pdf; charset=iso-8859-1');
    response.writer.print(doc.output())
```
___

``` javascript
var jsPDF = require('jsPDF/main');

var doc = new jsPDF();
doc.autoTable({
    head: [['SKU', 'Qty', 'Price']],
    body: [
        ['SKU-100', '2', '19.99'],
        ['SKU-200', '1', '8.50']
    ],
    theme: 'striped',
    styles: { fontSize: 9 }
});
doc.text(14, doc.lastAutoTable.finalY + 10, 'Thank you');
```
___

``` javascript
var jsPDF = require('jsPDF/main');

var doc = new jsPDF();
doc.qrCode('INV-1042', 14, 14, 32, { ecc: 'M' });
doc.barcode('CODE128', 'INV-1042', 14, 52, { height: 12, displayValue: true });
doc.barcode('EAN13', '590123412345', 14, 74, { height: 12 });
```
___

``` javascript
var jsPDF = require('jsPDF');

var doc = new jsPDF({ compress: true });
doc.text(20, 20, 'Invoice INV-1042');
```
___

``` javascript
var jsPDF = require('jsPDF');
var output = require('jsPDF/output');
var File = require('dw/io/File');

var doc = new jsPDF();
doc.text(20, 20, 'Invoice INV-1042');

var bytes = output.toBytes(doc);
// writeToFile uses dw.io.FileWriter. Call it from a job, not a storefront controller.
var file = new File(File.IMPEX + '/src/invoice-INV-1042.pdf');
output.writeToFile(doc, file);
output.streamToResponse(doc, response, 'invoice-INV-1042.pdf', false);

// Storefront email: dw.net.Mail.addAttachment is job-only and needs 25.9+.
var attachment = output.toAttachment(doc, 'invoice-INV-1042.pdf');
```

The test cartridge streams a tiny PDF at `jsPDF-Download`. Job step `custom.TestLibraries.JsPdfMail` writes a PDF under `IMPEX/src/jspdf-test/` and, unless `writeOnly` is true, mails it to `to` with `Mail.addAttachment`. Configure that step in Business Manager under Administration → Operations → Jobs: create a job, add a custom step of type `custom.TestLibraries.JsPdfMail`, set `to` to the recipient, and leave `writeOnly` false to send the mail. `writeToFile` and `Mail.addAttachment` both run only in job context. `Mail.addAttachment` needs B2C Commerce 25.9 or later.

# Linting
Currently the same setup is used as SFRA. You can run a linting test with:

```
 npm run lint
```

# Contributing
I am always looking for more interesting libraries that we could use in Commerce Cloud but require testing or need migration.

If you yourself are unable to convert a library and want met to have a look, feel free to mail me at thomas.theunen@forward.eu.

If you want to contribute code feel free to read the
[contributing](./CONTRIBUTING.md) readme.

# Support

If these libraries help you out, you can buy me a coffee.

[![Buy Me a Coffee](https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png)](https://buymeacoffee.com/taurgis)
