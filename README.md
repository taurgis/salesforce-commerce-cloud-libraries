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
| Moment.js | https://github.com/moment/moment/ |  2.31.0 |  A lightweight JavaScript date library for parsing, validating, manipulating, and formatting dates. Updated from 2.24.0.
| lodash | https://github.com/lodash/lodash | 5.0.0 | Modular sources (lodash 5 was never published). Latest stable upstream is 4.18.1 and was not applied: it fails this repo's ESLint.
| date-fns | https://github.com/date-fns/date-fns | v2.0.0-beta.4 | date-fns provides the most comprehensive, yet simple and consistent toolset for manipulating JavaScript dates in a browser & Node.js. Latest upstream is 4.4.0 (ESM) and was not applied.
| fast-xml-parser | https://github.com/NaturalIntelligence/fast-xml-parser | 3.12.16 | Validate XML or Parse XML to JS/JSON very fast without C/C++ based libraries. 4.x and 5.x were not applied.
| chance | https://github.com/chancejs/chancejs | 1.1.0 | Utility library to generate anything random. Use `require('chance/integer')` and the other per-function modules. There is no `chance.js`.
| ramda | https://github.com/ramda/ramda | 0.32.0 | A practical functional library for JavaScript programmers. Updated from 0.26.1.
| jsPDF | https://github.com/parallax/jsPDF | 1.5.3 | A library to generate PDFs in JavaScript. `jsPDF.version` in the source is still the upstream placeholder `0.0.0`.

## Version notes

- Moment 2.24.0 → 2.31.0. Same factory wrapper as before (`module.exports = factory()`).
- ramda 0.26.1 → 0.32.0.
- lodash stays on the modular 5.0.0 sources. 4.18.1 fails this repo's ESLint (`require-jsdoc`, `no-return-assign`).
- date-fns stays on v2.0.0-beta.4. 4.4.0 is ESM. 2.30.0 needs `@babel/runtime` and `addDays/index.js`, which `require('date-fns/addDays')` does not load.
- fast-xml-parser stays on 3.12.16. 4.x and 5.x use `class`, spread, and computed property names.
- chance stays on 1.1.0, one module per function. Upstream 1.1.13 is one file and uses a default parameter.
- jsPDF stays on the 1.5.3 port. 4.x uses `class`. Smoke scripts for these libraries are in `test/kite`.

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
    var jsPDF = require('jsPDF')

    var doc = new jsPDF()

    doc.setFontSize(25)
    doc.text(35, 5, 'Forward loves jsPDF')

    response.setContentType('application/pdf; charset=iso-8859-1');
    response.writer.print(doc.output())
```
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
