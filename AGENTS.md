# AGENTS.md

JavaScript libraries ported to run as Salesforce B2C Commerce cartridges on the Rhino engine. Each library under `cartridges/` is its own cartridge. `cartridges/plugin_testlibraries` is a normal cartridge with controllers that call them. RhinoDB (`cartridges/rhinodb`) is original code, not an upstream port.

There is no build step and no conversion script. `npm test` runs the Jest files under `test/unit`. `npm run lint` runs ESLint on `cartridges/`.

## How a library is required

On SFCC the first segment of a module id is a cartridge name, and the rest is a path from that cartridge's root. These libraries keep their files at the cartridge root, so a storefront does not put them on the cartridge path:

```javascript
var first = require('lodash/first');
var moment = require('moment/moment');
```

`require('*/cartridge/scripts/...')` is the form for a normal cartridge such as `plugin_testlibraries`. A library file is not under `cartridge/scripts/`.

## Porting an upstream update

1. Read the version in that cartridge's `package.json`, the file header, and the table in the README. That is the version the tree is based on.
2. Fetch the latest upstream that still parses on Rhino. Keep the adaptations already in the tree. Do not add a bundler or a new linter to flatten an upstream build.
3. Run `npm run lint` and the Kite smoke for that library. Keep the update only if both pass. Do not turn a lint rule off, and do not add an `eslint-disable` that the file did not already have.

Adaptations to keep:

- **Moment.** `require('moment/moment')` loads one core file with create, ISO and RFC 2822 parse, getters, setters, format, simple add and subtract, start and end of a unit, compare, diff, and English locale data. Duration and relative time live in `lib/duration.js`. Week, ISO week, era, and weekday units live in `lib/week.js`. Calendar lives in `lib/calendar.js`. Custom-format parsing lives in `lib/custom-format.js`. Other locales stay one file each under `locale/` and load when `moment.locale(name)` asks for them.
- **ramda.** The published CommonJS sources, one function per file, `require('./add.js')`.
- **lodash.** The modular files, plus the SFCC-only helpers (`getCustomAttribute`, `setCustomAttribute`, `cloneJSON`, `defaultToAny`, `eqDeep`, `everyValue`, `filterObject`, `mapKey`, `mapObject`, `mapValue`, `someValues`) and the `dw/util/HashMap` and `HashSet` fallbacks.
- **date-fns.** Flat modules (`addDays.js`, not `addDays/index.js`) and `serverOffSet.js`, which calls `dw/system/Site`. No `@babel/runtime`.
- **fast-xml-parser.** The 3.x sources, with default parameters already rewritten out.
- **chance.** One module per function. `wp8ANID2.js` calls `dw/crypto/Encoding` and `dw/util/Bytes`. There is no `chance.js`.
- **jsPDF.** The console-to-`dw/system/Logger` shim, the plugin files, and `dw/crypto/Encoding.fromBase64` in `plugins/addImage.js`. AutoTable 3.5.6 lives in `autotable/` and loads from `main.js`. The `html` option is not supported: SFCC has no DOM table. QR and 1D barcodes live in `barcodes/` and load from `main.js`. `doc.qrCode` and `doc.barcode` draw vector rectangles. The encoders are also plain functions. `new jsPDF({ compress: true })` loads `plugins/filters.js` and `libs/deflate.js` on the first stream and writes FlateDecode. `require('jsPDF/output')` converts `output()` with ISO-8859-1 into `dw.util.Bytes`, base64, a `dw.io.File`, or an HTTP response. `writeToFile` and `readFromFile` call `dw.io.FileWriter` and `FileReader`, whose storefront quota is 0, so they run only in jobs or other non-storefront contexts.
- **validator.** One module per function at the cartridge root, for example `require('validator/isEmail')`. Internals live in `lib/`.
- **semver.** One module per function at the cartridge root, for example `require('semver/valid')` and `require('semver/satisfies')`. `SemVer`, `Range`, and `Comparator` are constructor functions. Internals live in `internal/`.
- **big.js.** `require('big.js/Big')` returns the constructor. Prototype methods are one file each (`plus.js`, `div.js`, `toFixed.js`). Parse, round, and stringify live in `internal/`.
- **slugify.** `require('slugify/slugify')`. `charMap.js` and `locales.js` hold the tables. `extend.js` merges into the shared charMap.
- **json-logic-js.** `require('json-logic-js/logic')`. Public methods are one module each. Built-in operations live in `ops/`.
- **fast-json-patch.** `require('fast-json-patch/index')` loads the entry and `core.js`. Apply, validate, compare, `JsonPatchError`, and the path helpers live in `core.js`. `observe`, `unobserve`, and `generate` live in `duplex.js` and load on first use. SFCC has no timers, so `generate` is called explicitly.
- **jsonpath-plus.** `require('jsonpath-plus/index')` loads the entry and `core.js`. Path helpers live in `path.js` and load on the first evaluate. Filter and script expressions load `safe-eval.js` and `jsep.js`. The default evaluator is safe. `eval: "native"` throws on SFCC.

## Testing on SFCC Kite

Clone [SFCC Kite](https://github.com/taurgis/SFCC-Kite) beside this repo, then `pnpm install && pnpm run build` in that checkout. From the Kite checkout:

```bash
pnpm -s kite run \
  --cartridge-path /path/to/salesforce-commerce-cloud-libraries/test/kite:/path/to/salesforce-commerce-cloud-libraries/cartridges/<library> \
  --script cartridge/scripts/smoke.js \
  --function run \
  --param library=<suite> \
  --json
```

Suites are `lodash`, `moment`, `dateFns`, `fastXml`, `chance`, `ramda`, `jsPDF`, `validator`, `semver`, `bigJs`, `slugify`, `jsonLogic`, `fastJsonPatch`, `jsonPathPlus`, and `rhinodb`. Lodash's Jest files run through `test/kite/cartridge/scripts/lodashSuite.js`; pass `--param start=` and `--param count=`. Put one library cartridge on the path at a time, because `add.js` exists in both lodash and ramda.

## Rhino limits

Rhino 1.7.14 (the engine Kite runs, compat mode 22.7) accepts `const`, `let`, arrows, template strings, destructuring, and `for...of` in these sources. It rejects, as a syntax error:

- `class`, `async`, `import` / `export`
- optional chaining (`?.`) and nullish coalescing (`??`)
- default parameters, rest, and spread
- computed property names (`{ [key]: value }`)
- generators and numeric separators

`const` is function-scoped. A second `const` with the same name anywhere in that function is `redeclaration of const`, including across blocks. `Proxy` is not defined.

## Conventions

- Lint is ESLint (`airbnb-base/legacy`, 4-space indent, `require-jsdoc` on). `npm run lint` covers `cartridges/` only. Per-cartridge overrides live in `cartridges/<name>/.eslintrc.json`. Do not disable a rule to make a port pass.
- `npm test` is Jest. The committed tests are `test/unit/lodash`.
- Ask before adding a dependency or a tool. This repo's lint script stays ESLint.
- A commit title is a plain imperative sentence. Pull requests are in English.
- Issues and pull requests for this repo are on `taurgis/salesforce-commerce-cloud-libraries`.

## Agent skills

Public skills are declared in `skills.json` and locked in `skills-lock.json`. They were installed with `npx forward-nexus@3 add`, targeted at `claude-code`, which writes `.claude/skills/`. Reinstall from the lock with `npx forward-nexus@3 restore`.

The engineering skills are the same set as SFCC Kite, from `mattpocock/skills`. The B2C skills are the public script and cartridge ones from `SalesforceCommerceCloud/b2c-developer-tooling`: `b2c-controllers`, `b2c-custom-job-steps`, `b2c-hooks`, and `b2c-logging`. Storefront skills (ISML, Page Designer, SLAS, SCAPI, forms) are not installed.

This repo has no MCP config. SFCC Kite does not check one in either.
