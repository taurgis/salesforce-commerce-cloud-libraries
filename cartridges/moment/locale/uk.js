'use strict';

//! moment.js locale configuration
//! locale : Ukrainian [uk]
//! author : zemlanin : https://github.com/zemlanin
//! Author : Menelion Elensúle : https://github.com/Oire
//! Author : Oleksandr Trukhnii : https://github.com/JohnJunior

var moment = require('../moment.js');

/**
 * plural.
 * @param {*} word - word value
 * @param {*} num - num value
 * @returns {*} result
 */
function plural(word, num) {
    var forms = word.split('_');
    return (function () {
        if (num % 10 === 1 && num % 100 !== 11) {
            return (forms[0]);
        }
        if (num % 10 >= 2 && num % 10 <= 4 && (num % 100 < 10 || num % 100 >= 20)) {
            return (forms[1]);
        }
        return (forms[2]);
    }.call(this));
}
/**
 * relativeTimeWithPlural.
 * @param {*} number - number value
 * @param {*} withoutSuffix - withoutSuffix value
 * @param {*} key - key value
 * @returns {*} result
 */
function relativeTimeWithPlural(number, withoutSuffix, key) {
    var format = {
        ss: withoutSuffix ? 'секунда_секунди_секунд' : 'секунду_секунди_секунд',
        mm: withoutSuffix ? 'хвилина_хвилини_хвилин' : 'хвилину_хвилини_хвилин',
        hh: withoutSuffix ? 'година_години_годин' : 'годину_години_годин',
        dd: 'день_дні_днів',
        MM: 'місяць_місяці_місяців',
        yy: 'рік_роки_років'
    };
    if (key === 'm') {
        return withoutSuffix ? 'хвилина' : 'хвилину';
    } if (key === 'h') {
        return withoutSuffix ? 'година' : 'годину';
    }
    return number + ' ' + plural(format[key], +number);
}
/**
 * weekdaysCaseReplace.
 * @param {*} m - m value
 * @param {*} format - format value
 * @returns {*} result
 */
function weekdaysCaseReplace(m, format) {
    var weekdays = {
        nominative:
                'неділя_понеділок_вівторок_середа_четвер_пʼятниця_субота'.split(
                    '_'
                ),
        accusative:
                'неділю_понеділок_вівторок_середу_четвер_пʼятницю_суботу'.split(
                    '_'
                ),
        genitive:
                'неділі_понеділка_вівторка_середи_четверга_пʼятниці_суботи'.split(
                    '_'
                )
    };
    var nounCase;

    if (m === true) {
        return weekdays.nominative
            .slice(1, 7)
            .concat(weekdays.nominative.slice(0, 1));
    }
    if (!m) {
        return weekdays.nominative;
    }

    nounCase = (function () {
        if (/(\[[ВвУу]\]) ?dddd/.test(format)) {
            return ('accusative');
        }
        if (/\[?(?:минулої|наступної)? ?\] ?dddd/.test(format)) {
            return ('genitive');
        }
        return ('nominative');
    }.call(this));
    return weekdays[nounCase][m.day()];
}
/**
 * processHoursFunction.
 * @param {*} str - str value
 * @returns {*} result
 */
function processHoursFunction(str) {
    return function () {
        return str + 'о' + (this.hours() === 11 ? 'б' : '') + '] LT';
    };
}

module.exports = moment.defineLocale('uk', {
    months: {
        format: 'січня_лютого_березня_квітня_травня_червня_липня_серпня_вересня_жовтня_листопада_грудня'.split(
            '_'
        ),
        standalone:
            'січень_лютий_березень_квітень_травень_червень_липень_серпень_вересень_жовтень_листопад_грудень'.split(
                '_'
            )
    },
    monthsShort: 'січ_лют_бер_квіт_трав_черв_лип_серп_вер_жовт_лист_груд'.split(
        '_'
    ),
    weekdays: weekdaysCaseReplace,
    weekdaysShort: 'нд_пн_вт_ср_чт_пт_сб'.split('_'),
    weekdaysMin: 'нд_пн_вт_ср_чт_пт_сб'.split('_'),
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'DD.MM.YYYY',
        LL: 'D MMMM YYYY р.',
        LLL: 'D MMMM YYYY р., HH:mm',
        LLLL: 'dddd, D MMMM YYYY р., HH:mm'
    },
    calendar: {
        sameDay: processHoursFunction('[Сьогодні '),
        nextDay: processHoursFunction('[Завтра '),
        lastDay: processHoursFunction('[Вчора '),
        nextWeek: processHoursFunction('[У] dddd ['),
        lastWeek: function () {
            switch (this.day()) {
                case 0:
                case 3:
                case 5:
                case 6:
                    return processHoursFunction('[Минулої] dddd [').call(this);
                case 1:
                case 2:
                case 4:
                    return processHoursFunction('[Минулого] dddd [').call(this);
                default:
                    break;
            }
            return undefined;
        },
        sameElse: 'L'
    },
    relativeTime: {
        future: 'за %s',
        past: '%s тому',
        s: 'декілька секунд',
        ss: relativeTimeWithPlural,
        m: relativeTimeWithPlural,
        mm: relativeTimeWithPlural,
        h: 'годину',
        hh: relativeTimeWithPlural,
        d: 'день',
        dd: relativeTimeWithPlural,
        M: 'місяць',
        MM: relativeTimeWithPlural,
        y: 'рік',
        yy: relativeTimeWithPlural
    },
    // M. E.: those two are virtually unused but a user might want to implement them for his/her website for some reason
    meridiemParse: /ночі|ранку|дня|вечора/,
    isPM: function (input) {
        return /^(дня|вечора)$/.test(input);
    },
    meridiem: function (hour, minute, isLower) {
        if (minute || isLower) {
            // Callback keeps the upstream argument list.
        }
        if (hour < 4) {
            return 'ночі';
        } if (hour < 12) {
            return 'ранку';
        } if (hour < 17) {
            return 'дня';
        }
        return 'вечора';
    },
    dayOfMonthOrdinalParse: /\d{1,2}-(й|го)/,
    ordinal: function (number, period) {
        switch (period) {
            case 'M':
            case 'd':
            case 'DDD':
            case 'w':
            case 'W':
                return number + '-й';
            case 'D':
                return number + '-го';
            default:
                return number;
        }
    },
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 4 // The week that contains Jan 4th is the first week of the year.
    }
});
