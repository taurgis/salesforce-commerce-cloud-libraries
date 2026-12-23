# Moment.js 2.31.0 for Salesforce B2C Commerce

This cartridge is Moment.js 2.31.0 for the Rhino engine.

```javascript
var moment = require('moment/moment');

moment('2019-12-05').format('YYYY-MM-DD');
moment.locale('nl');
```

`require('moment/moment')` loads the core and the English locale. Other locales live in `locale/` and load when `moment.locale(name)` or a locale option needs them. `moment.locale('nl')` switches later formatting to Dutch, which is the upstream Moment behaviour.

Duration, relative time, calendar, week, era, weekday units, and custom-format parsing load on first use.

The public API matches Moment 2.31.0. MIT license: see `LICENSE`.

Upstream: https://github.com/moment/moment/
