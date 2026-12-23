'use strict';

var defaultLocaleWeekdaysShort;
var extendedIsoRegex;
var basicIsoRegex;
var tzRegex;
var isoDates;
var isoTimes;
var aspNetJsonRegex;
var rfc2822;
var obsOffsets;

var createUTCDate = require('./date-from-array.js').createUTCDate;

var hooks = require('../utils/hooks.js').hooks;

var deprecate = require('../utils/deprecate.js').deprecate;

var getParsingFlags = require('./parsing-flags.js');

var defaultLocaleMonthsShort;

// date from iso format
/**
 * configFromISO.
 * @param {*} config - config value
 */
function configFromISO(config) {
    var configLocal = config;
    var i;
    var l;
    var string = configLocal.uI;
    var match = extendedIsoRegex.exec(string) || basicIsoRegex.exec(string);
    var allowTime;
    var dateFormat;
    var timeFormat;
    var tzFormat;
    var isoDatesLen = isoDates.length;
    var isoTimesLen = isoTimes.length;

    if (match) {
        getParsingFlags(configLocal).iso = true;
        for (i = 0, l = isoDatesLen; i < l; i++) {
            if (isoDates[i][1].exec(match[1])) {
                dateFormat = isoDates[i][0];
                allowTime = isoDates[i][2] !== false;
                break;
            }
        }
        if (dateFormat == null) {
            configLocal.uIsValid = false;
            return;
        }
        if (match[3]) {
            for (i = 0, l = isoTimesLen; i < l; i++) {
                if (isoTimes[i][1].exec(match[3])) {
                    // match[2] should be 'T' or space
                    timeFormat = (match[2] || ' ') + isoTimes[i][0];
                    break;
                }
            }
            if (timeFormat == null) {
                configLocal.uIsValid = false;
                return;
            }
        }
        if (!allowTime && timeFormat != null) {
            configLocal.uIsValid = false;
            return;
        }
        if (match[4]) {
            if (tzRegex.exec(match[4])) {
                tzFormat = 'Z';
            } else {
                configLocal.uIsValid = false;
                return;
            }
        }
        configLocal.uF = dateFormat + (timeFormat || '') + (tzFormat || '');
        require('./from-string-and-format.js').configFromStringAndFormat(configLocal);
    } else {
        configLocal.uIsValid = false;
    }
}

/**
 * untruncateYear.
 * @param {*} yearStr - yearStr value
 * @returns {*} result
 */
function untruncateYear(yearStr) {
    var year = parseInt(yearStr, 10);
    if (year <= 49) {
        return 2000 + year;
    } if (year <= 999) {
        return 1900 + year;
    }
    return year;
}

/**
 * extractFromRFC2822Strings.
 * @param {*} yearStr - yearStr value
 * @param {*} monthStr - monthStr value
 * @param {*} dayStr - dayStr value
 * @param {*} hourStr - hourStr value
 * @param {*} minuteStr - minuteStr value
 * @param {*} secondStr - secondStr value
 * @returns {*} result
 */
function extractFromRFC2822Strings(
    yearStr,
    monthStr,
    dayStr,
    hourStr,
    minuteStr,
    secondStr
) {
    var result = [
        untruncateYear(yearStr),
        defaultLocaleMonthsShort.indexOf(monthStr),
        parseInt(dayStr, 10),
        parseInt(hourStr, 10),
        parseInt(minuteStr, 10)
    ];

    if (secondStr) {
        result.push(parseInt(secondStr, 10));
    }

    return result;
}

/**
 * preprocessRFC2822.
 * @param {*} s - s value
 * @returns {*} result
 */
function preprocessRFC2822(s) {
    // Remove comments and folding whitespace and replace multiple-spaces with a single space
    return s
        .replace(/\([^()]*\)|[\n\t]/g, ' ')
        .replace(/(\s\s+)/g, ' ')
        .replace(/^\s\s*/, '')
        .replace(/\s\s*$/, '');
}

/**
 * checkWeekday.
 * @param {*} weekdayStr - weekdayStr value
 * @param {*} parsedInput - parsedInput value
 * @param {*} config - config value
 * @returns {*} result
 */
function checkWeekday(weekdayStr, parsedInput, config) {
    var configLocal = config;
    if (weekdayStr) {
        // TODO: Replace the vanilla JS Date object with an independent day-of-week check.
        var weekdayProvided = defaultLocaleWeekdaysShort.indexOf(weekdayStr);
        var weekdayActual = new Date(
            parsedInput[0],
            parsedInput[1],
            parsedInput[2]
        ).getDay();
        if (weekdayProvided !== weekdayActual) {
            getParsingFlags(configLocal).weekdayMismatch = true;
            configLocal.uIsValid = false;
            return false;
        }
    }
    return true;
}

/**
 * calculateOffset.
 * @param {*} obsOffset - obsOffset value
 * @param {*} militaryOffset - militaryOffset value
 * @param {*} numOffset - numOffset value
 * @returns {*} result
 */
function calculateOffset(obsOffset, militaryOffset, numOffset) {
    if (obsOffset) {
        return obsOffsets[obsOffset];
    } if (militaryOffset) {
        // the only allowed military tz is Z
        return 0;
    }
    var hm = parseInt(numOffset, 10);
    var m = hm % 100;
    var h = (hm - m) / 100;
    return h * 60 + m;
}

// date and time from ref 2822 format
/**
 * configFromRFC2822.
 * @param {*} config - config value
 */
function configFromRFC2822(config) {
    var configLocal = config;
    var match = rfc2822.exec(preprocessRFC2822(configLocal.uI));
    var parsedArray;
    if (match) {
        parsedArray = extractFromRFC2822Strings(
            match[4],
            match[3],
            match[2],
            match[5],
            match[6],
            match[7]
        );
        if (!checkWeekday(match[1], parsedArray, configLocal)) {
            return;
        }

        configLocal.uA = parsedArray;
        configLocal.uTzm = calculateOffset(match[8], match[9], match[10]);

        configLocal.uD = createUTCDate.apply(null, configLocal.uA);
        configLocal.uD.setUTCMinutes(configLocal.uD.getUTCMinutes() - configLocal.uTzm);

        getParsingFlags(configLocal).rfc2822 = true;
    } else {
        configLocal.uIsValid = false;
    }
}

// date from 1) ASP.NET, 2) ISO, 3) RFC 2822 formats, or 4) optional fallback if parsing isn't strict
/**
 * configFromString.
 * @param {*} config - config value
 */
function configFromString(config) {
    var configLocal = config;
    var matched = aspNetJsonRegex.exec(configLocal.uI);
    if (matched !== null) {
        configLocal.uD = new Date(+matched[1]);
        return;
    }

    configFromISO(configLocal);
    if (configLocal.uIsValid === false) {
        delete configLocal.uIsValid;
    } else {
        return;
    }

    configFromRFC2822(configLocal);
    if (configLocal.uIsValid === false) {
        delete configLocal.uIsValid;
    } else {
        return;
    }

    if (configLocal.uStrict) {
        configLocal.uIsValid = false;
    } else {
        // Final attempt, use Input Fallback
        hooks.createFromInputFallback(configLocal);
    }
}

defaultLocaleMonthsShort = require('../units/month.js').defaultLocaleMonthsShort;

defaultLocaleWeekdaysShort = 'Sun_Mon_Tue_Wed_Thu_Fri_Sat'.split('_');

// iso 8601 regex
// 0000-00-00 0000-W00 or 0000-W00-0 + T + 00 or 00:00 or 00:00:00 or 00:00:00.000 + +00:00 or +0000 or +00)
extendedIsoRegex = /^\s*((?:[+-]\d{6}|\d{4})-(?:\d\d-\d\d|W\d\d-\d|W\d\d|\d\d\d|\d\d))(?:(T| )(\d\d(?::\d\d(?::\d\d(?:[.,]\d+)?)?)?)([+-]\d\d(?::?\d\d)?|\s*Z)?)?$/;

basicIsoRegex = /^\s*((?:[+-]\d{6}|\d{4})(?:\d\d\d\d|W\d\d\d|W\d\d|\d\d\d|\d\d|))(?:(T| )(\d\d(?:\d\d(?:\d\d(?:[.,]\d+)?)?)?)([+-]\d\d(?::?\d\d)?|\s*Z)?)?$/;

tzRegex = /Z|[+-]\d\d(?::?\d\d)?/;

isoDates = [
    ['YYYYYY-MM-DD', /[+-]\d{6}-\d\d-\d\d/],
    ['YYYY-MM-DD', /\d{4}-\d\d-\d\d/],
    ['GGGG-[W]WW-E', /\d{4}-W\d\d-\d/],
    ['GGGG-[W]WW', /\d{4}-W\d\d/, false],
    ['YYYY-DDD', /\d{4}-\d{3}/],
    ['YYYY-MM', /\d{4}-\d\d/, false],
    ['YYYYYYMMDD', /[+-]\d{10}/],
    ['YYYYMMDD', /\d{8}/],
    ['GGGG[W]WWE', /\d{4}W\d{3}/],
    ['GGGG[W]WW', /\d{4}W\d{2}/, false],
    ['YYYYDDD', /\d{7}/],
    ['YYYYMM', /\d{6}/, false],
    ['YYYY', /\d{4}/, false]
];

// iso time formats and regexes
isoTimes = [
    ['HH:mm:ss.SSSS', /\d\d:\d\d:\d\d\.\d+/],
    ['HH:mm:ss,SSSS', /\d\d:\d\d:\d\d,\d+/],
    ['HH:mm:ss', /\d\d:\d\d:\d\d/],
    ['HH:mm', /\d\d:\d\d/],
    ['HHmmss.SSSS', /\d\d\d\d\d\d\.\d+/],
    ['HHmmss,SSSS', /\d\d\d\d\d\d,\d+/],
    ['HHmmss', /\d\d\d\d\d\d/],
    ['HHmm', /\d\d\d\d/],
    ['HH', /\d\d/]
];

aspNetJsonRegex = /^\/?Date\((-?\d+)/i;

// RFC 2822 regex: For details see https://tools.ietf.org/html/rfc2822#section-3.3
rfc2822 = /^(?:(Mon|Tue|Wed|Thu|Fri|Sat|Sun),?\s)?(\d{1,2})\s(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s(\d{2,4})\s(\d\d):(\d\d)(?::(\d\d))?\s(?:(UT|GMT|[ECMP][SD]T)|([Zz])|([+-]\d{4}))$/;

obsOffsets = {
    UT: 0,
    GMT: 0,
    EDT: -4 * 60,
    EST: -5 * 60,
    CDT: -5 * 60,
    CST: -6 * 60,
    MDT: -6 * 60,
    MST: -7 * 60,
    PDT: -7 * 60,
    PST: -8 * 60
};

hooks.createFromInputFallback = deprecate(
    'value provided is not in a recognized RFC2822 or ISO format. moment construction falls back to js Date(), '
        + 'which is not reliable across all browsers and versions. Non RFC2822/ISO date formats are '
        + 'discouraged. Please refer to http://momentjs.com/guides/#/warnings/js-date/ for more info.',
    /**
     * helper.
     * @param {*} config - config value
     */
    function (config) {
        var configLocal = config;
        configLocal.uD = new Date(configLocal.uI + (configLocal.uUseUTC ? ' UTC' : ''));
    }
);

exports.configFromISO = configFromISO;
exports.configFromRFC2822 = configFromRFC2822;
exports.configFromString = configFromString;
