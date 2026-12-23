'use strict';

require('./prototype.js');

var getSetGlobalLocale = require('./locales.js').getSetGlobalLocale;

var toInt = require('../utils/to-int.js');

getSetGlobalLocale('en', {
    eras: [
        {
            since: '0001-01-01',
            until: +Infinity,
            offset: 1,
            name: 'Anno Domini',
            narrow: 'AD',
            abbr: 'AD'
        },
        {
            since: '0000-12-31',
            until: -Infinity,
            offset: 1,
            name: 'Before Christ',
            narrow: 'BC',
            abbr: 'BC'
        }
    ],
    dayOfMonthOrdinalParse: /\d{1,2}(th|st|nd|rd)/,
    ordinal: function (number) {
        var b = number % 10;
        var output = (function () {
            if (toInt((number % 100) / 10) === 1) {
                return ('th');
            }
            if (b === 1) {
                return ('st');
            }
            if (b === 2) {
                return ('nd');
            }
            if (b === 3) {
                return ('rd');
            }
            return ('th');
        }.call(this));
        return number + output;
    }
});
