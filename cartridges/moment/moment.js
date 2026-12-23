'use strict';

var fieldIsAMomentObject;
var fieldMilliseconds;
var fieldDays;
var fieldMonths;
var localFormattingTokens;
var hasOwnProp;
var normalizeUnits;
var isObject;
var isObjectEmpty;
var isArray;
var isNumber;
var isString;
var fieldI;
var fieldF;
var fieldLocale;
var fieldL;
var isMoment;
var Moment;
var checkOverflow;
var isDate;
var fieldD;
var loadCustom;
var hooks;
var isUndefined;
var fieldA;
var map;
var getParsingFlags;
var some;
var fieldStrict;
var fieldIsValid;
var createUTC;
var extend;
var YEAR;
var MONTH;
var DATE;
var currentDateNow;
var currentDateArray;
var fieldW;
var fieldDayOfYear;
var fieldOverflowDayOfYear;
var createUTCDate;
var HOUR;
var MINUTE;
var SECOND;
var MILLISECOND;
var fieldNextDay;
var fieldUseUTC;
var createDate;
var fieldTzm;
var defaults;
var weekOfYearFromDate;
var fieldWeek;
var weeksInYear;
var fieldOverflowWeeks;
var fieldOverflowWeekday;
var dayOfYearFromWeeks;
var extendedIsoRegex;
var basicIsoRegex;
var isoDates;
var isoTimes;
var tzRegex;
var rfc2822;
var preprocessRFC2822;
var extractFromRFC2822Strings;
var checkWeekday;
var calculateOffset;
var aspNetJsonRegex;
var locales;
var normalizeLocale;
var isLocaleNameSane;
var globalLocale;
var fieldAbbr;
var warnAvailable;
var warnSink;
var deprecateSimple;
var fieldConfig;
var localeFamilies;
var Locale;
var chooseLocale;
var clearWeekdaysParseCache;
var isFunction;
var fieldDayOfMonthOrdinalParseLenient;
var fieldDayOfMonthOrdinalParse;
var fieldOrdinalParse;
var absRound;
var chunkOffset;
var toInt;
var fieldIsUTC;
var isLeapYear;
var mod;
var monthsParseProperties;
var MONTHS_IN_FORMAT;
var fieldMonthsShort;
var fieldMonthsParseExact;
var handleStrictParse;
var fieldMonthsParse;
var fieldLongMonthsParse;
var fieldShortMonthsParse;
var fieldMonthsShortStrictRegex;
var fieldMonthsShortRegex;
var defaultMonthsShortRegex;
var fieldMonthsStrictRegex;
var fieldMonthsRegex;
var defaultMonthsRegex;
var loadWeek;
var matchShortOffset;
var fieldMeridiem;

var isDurationLike;

var isDurationString;

var isFromTo;

var normalizeObjectUnits;

var bubbleAddParts;

var absCeil;

var absFloor;

var expandFormat;

var unescapeFormat;

var regexEscape;

var isNumberOrStringArray;

var isMomentInputObject;

var daysInMonth;

var prepareConfig;

var getLocale;

var createInvalid;

var configFromISO;

var configFromRFC2822;

var configFromInput;

var isValid;

var configFromString;

var configFromArray;

var configFromObject;

var dayOfYearFromWeekInfo;

var daysInYear;

var applyIsoConfig;

var untruncateYear;

var defaultLocaleMonthsShort;

var getSetGlobalLocale;

var loadLocale;

var defineLocale;

var baseConfig;

var mergeConfigs;

var setLocaleConfig;

var localeMonths;

var localeMonthsShort;

var localeMonthsParse;

var monthsRegex;

var monthsShortRegex;

var localeIsPM;

var localeMeridiem;

var clearMonthsParseCache;

var addSubtract;

var setMonth;

var get;

var set;

var offsetFromString;

var monthDiff;

var computeMonthsParse;

/**
 * isDurationLike.
 * @param {*} val - value
 * @returns {*} result
 */
isDurationLike = function (val) {
    return !!(val && typeof val === 'object' && val[fieldIsAMomentObject] == null && typeof val.asMilliseconds === 'function');
};

/**
 * isDurationString.
 * @param {*} val - value
 * @returns {*} result
 */
isDurationString = function (val) {
    return typeof val === 'string' && (/^([+-])?P/.test(val) || /^(-|\+)?(?:(\d*)[. ])?(\d+):(\d+)(?::(\d+)(\.\d*)?)?$/.test(val));
};

/**
 * isFromTo.
 * @param {*} val - value
 * @returns {*} result
 */
isFromTo = function (val) {
    return !!(val && typeof val === 'object' && ('from' in val || 'to' in val));
};

/**
 * bubbleAddParts.
 * @param {*} normalized - value
 * @returns {*} result
 */
bubbleAddParts = function (normalized) {
    var years = normalized.year || 0;
    var quarters = normalized.quarter || 0;
    var months = normalized.month || 0;
    var weeks = normalized.week || normalized.isoWeek || 0;
    var days = normalized.day || 0;
    var hours = normalized.hour || 0;
    var minutes = normalized.minute || 0;
    var seconds = normalized.second || 0;
    var milliseconds = normalized.millisecond || 0;
    // addSubtract applies these raw parts. Do not roll hours into days or
    // days into months: a 24-hour add must stay 24 hours across a DST shift,
    // and adding 100 days must stay 100 days.
    return {
        _milliseconds: (+milliseconds) + (seconds * 1e3) + (minutes * 6e4) + (hours * 1000 * 60 * 60),
        _days: (+days) + (weeks * 7),
        _months: (+months) + (quarters * 3) + (years * 12)
    };
};

/**
 * absCeil.
 * @param {*} number - value
 * @returns {*} result
 */
absCeil = function (number) {
    if (number < 0) {
        return Math.floor(number);
    }
    return Math.ceil(number);
};

/**
 * absFloor.
 * @param {*} number - value
 * @returns {*} result
 */
absFloor = function (number) {
    if (number < 0) {
        // -0 -> 0
        return Math.ceil(number) || 0;
    }
    return Math.floor(number);
};

/**
 * expandFormat.
 * @param {*} formatInner - value
 * @param {*} localeInner - value
 * @returns {*} result
 */
expandFormat = function (formatInner, localeInner) {
    var formatLocal = formatInner;
    var i = 5;

    /**
     * replaceLongDateFormatTokens.
     * @param {*} input - value
     * @returns {*} result
     */
    function replaceLongDateFormatTokens(input) {
        return localeInner.longDateFormat(input) || input;
    }

    localFormattingTokens.lastIndex = 0;
    while (i >= 0 && localFormattingTokens.test(formatLocal)) {
        formatLocal = formatLocal.replace(
            localFormattingTokens,
            replaceLongDateFormatTokens
        );
        localFormattingTokens.lastIndex = 0;
        i -= 1;
    }

    return formatLocal;
};

/**
 * unescapeFormat.
 * @param {*} s - value
 * @returns {*} result
 */
unescapeFormat = function (s) {
    return regexEscape(
        s
            .replace('\\', '')
            .replace(
                /\\([)|\\(])|\[([^\][]*)]|\\(.)/g,
                function (matched, p1, p2, p3, p4) {
                    return p1 || p2 || p3 || p4;
                }
            )
    );
};

/**
 * regexEscape.
 * @param {*} s - value
 * @returns {*} result
 */
regexEscape = function (s) {
    return s.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
};

/**
 * normalizeObjectUnits.
 * @param {*} inputObject - value
 * @returns {*} result
 */
normalizeObjectUnits = function (inputObject) {
    var normalizedInput = {};
    var normalizedProp;
    var prop;

    var ownKeys3 = Object.keys(inputObject);
    var ownIndex3;
    for (ownIndex3 = 0; ownIndex3 < ownKeys3.length; ownIndex3++) {
        prop = ownKeys3[ownIndex3];
        if (hasOwnProp(inputObject, prop)) {
            normalizedProp = normalizeUnits(prop);
            if (normalizedProp) {
                normalizedInput[normalizedProp] = inputObject[prop];
            }
        }
    }

    return normalizedInput;
};

/**
 * isMomentInputObject.
 * @param {*} input - value
 * @returns {*} result
 */
isMomentInputObject = function (input) {
    var objectTest = isObject(input) && !isObjectEmpty(input);
    var propertyTest = false;
    var properties = [
        'years',
        'year',
        'y',
        'months',
        'month',
        'M',
        'days',
        'day',
        'd',
        'dates',
        'date',
        'D',
        'hours',
        'hour',
        'h',
        'minutes',
        'minute',
        'm',
        'seconds',
        'second',
        's',
        'milliseconds',
        'millisecond',
        'ms'
    ];
    var i;
    var property;
    var propertyLen = properties.length;

    for (i = 0; i < propertyLen; i += 1) {
        property = properties[i];
        propertyTest = propertyTest || hasOwnProp(input, property);
    }

    return objectTest && propertyTest;
};

/**
 * isNumberOrStringArray.
 * @param {*} input - value
 * @returns {*} result
 */
isNumberOrStringArray = function (input) {
    var arrayTest = isArray(input);
    var dataTypeTest = false;
    if (arrayTest) {
        dataTypeTest = input.filter(function (item) {
            return !isNumber(item) && isString(input);
        }).length === 0;
    }
    return arrayTest && dataTypeTest;
};

/**
 * prepareConfig.
 * @param {*} config - value
 * @returns {*} result
 */
prepareConfig = function (config) {
    var configLocal = config;
    var input = configLocal[fieldI];
    var formatInner = configLocal[fieldF];

    configLocal[fieldLocale] = configLocal[fieldLocale] || getLocale(configLocal[fieldL]);

    if (input === null || (formatInner === undefined && input === '')) {
        return createInvalid({ nullInput: true });
    }

    if (typeof input === 'string') {
        configLocal[fieldI] = input = configLocal[fieldLocale].preparse(input);
    }

    if (isMoment(input)) {
        return new Moment(checkOverflow(input));
    } if (isDate(input)) {
        configLocal[fieldD] = input;
    } else if (isArray(formatInner)) {
        loadCustom().configFromStringAndArray(configLocal);
    } else if (formatInner === hooks.ISO_8601) {
        configFromISO(configLocal);
    } else if (formatInner === hooks.RFC_2822) {
        configFromRFC2822(configLocal);
    } else if (formatInner) {
        loadCustom().configFromStringAndFormat(configLocal);
    } else {
        configFromInput(configLocal);
    }

    if (!isValid(configLocal)) {
        configLocal[fieldD] = null;
    }

    return configLocal;
};

/**
 * configFromInput.
 * @param {*} config - value
 */
configFromInput = function (config) {
    var configLocal = config;
    var input = configLocal[fieldI];
    if (isUndefined(input)) {
        configLocal[fieldD] = new Date(hooks.now());
    } else if (isDate(input)) {
        configLocal[fieldD] = new Date(input.valueOf());
    } else if (typeof input === 'string') {
        configFromString(configLocal);
    } else if (isArray(input)) {
        configLocal[fieldA] = map(input.slice(0), function (obj) {
            return parseInt(obj, 10);
        });
        configFromArray(configLocal);
    } else if (isObject(input)) {
        configFromObject(configLocal);
    } else if (isNumber(input)) {
        // from milliseconds
        configLocal[fieldD] = new Date(input);
    } else {
        hooks.createFromInputFallback(configLocal);
    }
};

/**
 * isValid.
 * @param {*} m - value
 * @returns {*} result
 */
isValid = function (m) {
    var mLocal = m;
    var flags = null;
    var parsedParts = false;
    var isNowValid = mLocal[fieldD] && !isNaN(mLocal[fieldD].getTime());
    if (isNowValid) {
        flags = getParsingFlags(mLocal);
        parsedParts = some.call(flags.parsedDateParts, function (i) {
            return i != null;
        });
        isNowValid = flags.overflow < 0
            && !flags.empty
            && !flags.invalidEra
            && !flags.invalidMonth
            && !flags.invalidOffset
            && !flags.invalidWeekday
            && !flags.weekdayMismatch
            && !flags.nullInput
            && !flags.invalidFormat
            && !flags.userInvalidated
            && (!flags.meridiem || (flags.meridiem && parsedParts));
        if (mLocal[fieldStrict]) {
            isNowValid = isNowValid
                && flags.charsLeftOver === 0
                && flags.unusedTokens.length === 0
                && flags.bigHour === undefined;
        }
    }
    if (Object.isFrozen == null || !Object.isFrozen(mLocal)) {
        mLocal[fieldIsValid] = isNowValid;
    } else {
        return isNowValid;
    }
    return mLocal[fieldIsValid];
};

/**
 * createInvalid.
 * @param {*} flags - value
 * @returns {*} result
 */
createInvalid = function (flags) {
    var m = createUTC(NaN);
    if (flags != null) {
        extend(getParsingFlags(m), flags);
    } else {
        getParsingFlags(m).userInvalidated = true;
    }

    return m;
};

/**
 * configFromArray.
 * @param {*} config - value
 */
configFromArray = function (config) {
    var configLocal = config;
    var i;
    var date;
    var input = [];
    var nowInner;
    var currentDate;
    var expectedWeekday;
    var yearToUse;
    var dateIsDefaulted;

    if (configLocal[fieldD]) {
        return;
    }

    if (
        configLocal[fieldA][YEAR] == null
        || configLocal[fieldA][MONTH] == null
        || configLocal[fieldA][DATE] == null
    ) {
        nowInner = currentDateNow(configLocal);
        currentDate = currentDateArray(configLocal, nowInner);
    }

    // compute day of the year from weeks and weekdays
    if (configLocal[fieldW] && configLocal[fieldA][DATE] == null && configLocal[fieldA][MONTH] == null) {
        dayOfYearFromWeekInfo(configLocal, currentDateArray(configLocal, nowInner, true));
    }

    // if the day of the year is set, figure out what it is
    if (configLocal[fieldDayOfYear] != null) {
        yearToUse = configLocal[fieldA][YEAR] != null ? configLocal[fieldA][YEAR] : currentDate[YEAR];

        if (
            configLocal[fieldDayOfYear] > daysInYear(yearToUse)
            || configLocal[fieldDayOfYear] === 0
        ) {
            getParsingFlags(configLocal)[fieldOverflowDayOfYear] = true;
        }

        date = createUTCDate(yearToUse, 0, configLocal[fieldDayOfYear]);
        configLocal[fieldA][MONTH] = date.getUTCMonth();
        configLocal[fieldA][DATE] = date.getUTCDate();
    }

    dateIsDefaulted = configLocal[fieldA][YEAR] == null
        || configLocal[fieldA][MONTH] == null
        || configLocal[fieldA][DATE] == null;

    // Default to current date.
    // * if no year, month, day of month are given, default to today
    // * if day of month is given, default month and year
    // * if month is given, default only year
    // * if year is given, don't default anything
    for (i = 0; i < 3 && configLocal[fieldA][i] == null; ++i) {
        configLocal[fieldA][i] = input[i] = currentDate[i];
    }

    // Zero out whatever was not defaulted, including time
    for (; i < 7; i++) {
        if (configLocal[fieldA][i] == null) {
            configLocal[fieldA][i] = input[i] = i === 2 ? 1 : 0;
        } else {
            configLocal[fieldA][i] = input[i] = configLocal[fieldA][i];
        }
    }

    // Check for 24:00:00.000
    if (
        configLocal[fieldA][HOUR] === 24
        && configLocal[fieldA][MINUTE] === 0
        && configLocal[fieldA][SECOND] === 0
        && configLocal[fieldA][MILLISECOND] === 0
    ) {
        configLocal[fieldNextDay] = true;
        configLocal[fieldA][HOUR] = 0;
    }

    configLocal[fieldD] = (configLocal[fieldUseUTC] ? createUTCDate : createDate).apply(
        null,
        input
    );
    expectedWeekday = configLocal[fieldUseUTC]
        ? configLocal[fieldD].getUTCDay()
        : configLocal[fieldD].getDay();

    // Apply timezone offset from input. The actual utcOffset can be changed
    // with parseZone.
    if (configLocal[fieldTzm] != null) {
        configLocal[fieldD].setUTCMinutes(configLocal[fieldD].getUTCMinutes() - configLocal[fieldTzm]);
    }

    if (configLocal[fieldNextDay]) {
        configLocal[fieldA][HOUR] = 24;
    }

    // check for mismatching day of week
    if (
        configLocal[fieldW]
        && typeof configLocal[fieldW].d !== 'undefined'
        && !dateIsDefaulted
        && configLocal[fieldW].d !== expectedWeekday
    ) {
        getParsingFlags(configLocal).weekdayMismatch = true;
    }
};

/**
 * dayOfYearFromWeekInfo.
 * @param {*} config - value
 * @param {*} currentDate - value
 */
dayOfYearFromWeekInfo = function (config, currentDate) {
    var configLocal = config;
    var w; var weekYear; var week; var weekday; var dow; var doy; var temp; var weekdayOverflow; var
        curWeek;

    w = configLocal[fieldW];
    if (w.GG != null || w.W != null || w.E != null) {
        dow = 1;
        doy = 4;

        // TODO: We need to take the current isoWeekYear, but that depends on
        // how we interpret now (local, utc, fixed offset). So create
        // a now version of current config (take local/utc/offset flags, and
        // create now).
        weekYear = defaults(
            w.GG,
            configLocal[fieldA][YEAR],
            weekOfYearFromDate(
                currentDate[YEAR],
                currentDate[MONTH],
                currentDate[DATE],
                1,
                4
            ).year
        );
        week = defaults(w.W, 1);
        weekday = defaults(w.E, 1);
        if (weekday < 1 || weekday > 7) {
            weekdayOverflow = true;
        }
    } else {
        dow = configLocal[fieldLocale][fieldWeek].dow;
        doy = configLocal[fieldLocale][fieldWeek].doy;

        curWeek = weekOfYearFromDate(
            currentDate[YEAR],
            currentDate[MONTH],
            currentDate[DATE],
            dow,
            doy
        );

        weekYear = defaults(w.gg, configLocal[fieldA][YEAR], curWeek.year);

        // Default to current week.
        week = defaults(w.w, curWeek.week);

        if (w.d != null) {
            // weekday -- low day numbers are considered next week
            weekday = w.d;
            if (weekday < 0 || weekday > 6) {
                weekdayOverflow = true;
            }
        } else if (w.e != null) {
            // local weekday -- counting starts from beginning of week
            weekday = w.e + dow;
            if (w.e < 0 || w.e > 6) {
                weekdayOverflow = true;
            }
        } else {
            // default to beginning of week
            weekday = dow;
        }
    }
    if (week < 1 || week > weeksInYear(weekYear, dow, doy)) {
        getParsingFlags(configLocal)[fieldOverflowWeeks] = true;
    } else if (weekdayOverflow != null) {
        getParsingFlags(configLocal)[fieldOverflowWeekday] = true;
    } else {
        temp = dayOfYearFromWeeks(weekYear, week, weekday, dow, doy);
        configLocal[fieldA][YEAR] = temp.year;
        configLocal[fieldDayOfYear] = temp.dayOfYear;
    }
};

/**
 * configFromObject.
 * @param {*} config - value
 */
configFromObject = function (config) {
    var configLocal = config;
    if (configLocal[fieldD]) {
        return;
    }

    var i = normalizeObjectUnits(configLocal[fieldI]);
    var dayOrDate = i.day === undefined ? i.date : i.day;
    configLocal[fieldA] = map(
        [i.year, i.month, dayOrDate, i.hour, i.minute, i.second, i.millisecond],
        function (obj) {
            return obj && parseInt(obj, 10);
        }
    );

    configFromArray(configLocal);
};

/**
 * configFromISO.
 * @param {*} config - value
 */
configFromISO = function (config) {
    var configLocal = config;
    var i;
    var l;
    var string = configLocal[fieldI];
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
            configLocal[fieldIsValid] = false;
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
                configLocal[fieldIsValid] = false;
                return;
            }
        }
        if (!allowTime && timeFormat != null) {
            configLocal[fieldIsValid] = false;
            return;
        }
        if (match[4]) {
            if (tzRegex.exec(match[4])) {
                tzFormat = 'Z';
            } else {
                configLocal[fieldIsValid] = false;
                return;
            }
        }
        configLocal[fieldF] = dateFormat + (timeFormat || '') + (tzFormat || '');
        applyIsoConfig(configLocal);
    } else {
        configLocal[fieldIsValid] = false;
    }
};

/**
 * untruncateYear.
 * @param {*} yearStr - value
 * @returns {*} result
 */
untruncateYear = function (yearStr) {
    var year = parseInt(yearStr, 10);
    if (year <= 49) {
        return 2000 + year;
    } if (year <= 999) {
        return 1900 + year;
    }
    return year;
};

/**
 * configFromRFC2822.
 * @param {*} config - value
 */
configFromRFC2822 = function (config) {
    var configLocal = config;
    var match = rfc2822.exec(preprocessRFC2822(configLocal[fieldI]));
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

        configLocal[fieldA] = parsedArray;
        configLocal[fieldTzm] = calculateOffset(match[8], match[9], match[10]);

        configLocal[fieldD] = createUTCDate.apply(null, configLocal[fieldA]);
        configLocal[fieldD].setUTCMinutes(configLocal[fieldD].getUTCMinutes() - configLocal[fieldTzm]);

        getParsingFlags(configLocal).rfc2822 = true;
    } else {
        configLocal[fieldIsValid] = false;
    }
};

/**
 * configFromString.
 * @param {*} config - value
 */
configFromString = function (config) {
    var configLocal = config;
    var matched = aspNetJsonRegex.exec(configLocal[fieldI]);
    if (matched !== null) {
        configLocal[fieldD] = new Date(+matched[1]);
        return;
    }

    configFromISO(configLocal);
    if (configLocal[fieldIsValid] === false) {
        delete configLocal[fieldIsValid];
    } else {
        return;
    }

    configFromRFC2822(configLocal);
    if (configLocal[fieldIsValid] === false) {
        delete configLocal[fieldIsValid];
    } else {
        return;
    }

    if (configLocal[fieldStrict]) {
        configLocal[fieldIsValid] = false;
    } else {
        // Final attempt, use Input Fallback
        hooks.createFromInputFallback(configLocal);
    }
};

/**
 * loadLocale.
 * @param {*} name - value
 * @returns {*} result
 */
loadLocale = function (name) {
    var oldLocale = null;
    var aliasedRequire;
    var normalizedName;

    // Preserve exact custom locale names before trying the canonical built-in name.
    // Use hasOwnProp rather than a plain lookup so that names like "__proto__",
    // "constructor", or "prototype" can't resolve to an inherited Object.prototype
    // property instead of a real (or missing) locale entry.
    if (hasOwnProp(locales, name)) {
        return locales[name];
    }

    normalizedName = normalizeLocale(name);
    if (hasOwnProp(locales, normalizedName)) {
        return locales[normalizedName];
    }

    // TODO: Find a better way to register and load all the locales in Node
    if (
        typeof module !== 'undefined'
        && module
        && module.exports
        && isLocaleNameSane(normalizedName)
    ) {
        try {
            oldLocale = globalLocale[fieldAbbr];
            aliasedRequire = require;
            aliasedRequire('./locale/' + normalizedName);
            getSetGlobalLocale(oldLocale);
        } catch (e) {
            // mark as not found to avoid repeating expensive file require call causing high CPU
            // when trying to find en-US, en_US, en-us for every format call
            locales[normalizedName] = null; // null means not found
        }
    }
    if (hasOwnProp(locales, normalizedName)) {
        return locales[normalizedName];
    }
    return null;
};

/**
 * getSetGlobalLocale.
 * @param {*} key - value
 * @param {*} values - value
 * @returns {*} result
 */
getSetGlobalLocale = function (key, values) {
    var data;
    if (key) {
        if (isUndefined(values)) {
            data = getLocale(key);
        } else {
            data = defineLocale(key, values);
        }

        if (data) {
            // moment.duration._locale = moment._locale = data;
            globalLocale = data;
        } else if (warnAvailable()) {
            // warn user if arguments are passed but the locale could not be set
            warnSink(
                'Locale ' + key + ' not found. Did you forget to load it?'
            );
        }
    }

    return globalLocale[fieldAbbr];
};

/**
 * defineLocale.
 * @param {*} name - value
 * @param {*} config - value
 * @returns {*} result
 */
defineLocale = function (name, config) {
    var configLocal = config;
    if (configLocal !== null) {
        var localeInner;
        var parentConfig = baseConfig;
        configLocal.abbr = name;
        if (locales[name] != null) {
            deprecateSimple(
                'defineLocaleOverride',
                'use moment.updateLocale(localeName, config) to change '
                    + 'an existing locale. moment.defineLocale(localeName, '
                    + 'config) should only be used for creating a new locale '
                    + 'See http://momentjs.com/guides/#/warnings/define-locale/ for more info.'
            );
            parentConfig = locales[name][fieldConfig];
        } else if (configLocal.parentLocale != null) {
            if (locales[configLocal.parentLocale] != null) {
                parentConfig = locales[configLocal.parentLocale][fieldConfig];
            } else {
                localeInner = loadLocale(configLocal.parentLocale);
                if (localeInner != null) {
                    parentConfig = localeInner[fieldConfig];
                } else {
                    if (!localeFamilies[configLocal.parentLocale]) {
                        localeFamilies[configLocal.parentLocale] = [];
                    }
                    localeFamilies[configLocal.parentLocale].push({
                        name: name,
                        config: configLocal
                    });
                    return null;
                }
            }
        }
        locales[name] = new Locale(mergeConfigs(parentConfig, configLocal));

        if (localeFamilies[name]) {
            localeFamilies[name].forEach(function (x) {
                defineLocale(x.name, x.config);
            });
        }

        // backwards compat for now: also set the locale
        // make sure we set the locale AFTER all child locales have been
        // created, so we won't end up with the child locale set.
        getSetGlobalLocale(name);

        return locales[name];
    }
    // useful for testing
    delete locales[name];
    return null;
};

/**
 * getLocale.
 * @param {*} key - value
 * @returns {*} result
 */
getLocale = function (key) {
    var keyLocal = key;
    var localeInner;

    if (keyLocal && keyLocal[fieldLocale] && keyLocal[fieldLocale][fieldAbbr]) {
        keyLocal = keyLocal[fieldLocale][fieldAbbr];
    }

    if (!keyLocal) {
        return globalLocale;
    }

    if (!isArray(keyLocal)) {
        // short-circuit everything else
        localeInner = loadLocale(keyLocal);
        if (localeInner) {
            return localeInner;
        }
        keyLocal = [keyLocal];
    }

    return chooseLocale(keyLocal);
};

/**
 * setLocaleConfig.
 * @param {*} config - value
 */
setLocaleConfig = function (config) {
    var prop; var
        i;
    clearMonthsParseCache(this, config);
    clearWeekdaysParseCache(this, config);
    var ownKeys7 = Object.keys(config);
    var ownIndex7;
    for (ownIndex7 = 0; ownIndex7 < ownKeys7.length; ownIndex7++) {
        i = ownKeys7[ownIndex7];
        if (hasOwnProp(config, i)) {
            prop = config[i];
            if (isFunction(prop)) {
                this[i] = prop;
            } else {
                this['_' + i] = prop;
            }
        }
    }
    this[fieldConfig] = config;
    // Lenient ordinal parsing accepts just a number in addition to
    // number + (possibly) stuff coming from _dayOfMonthOrdinalParse.
    // TODO: Remove "ordinalParse" fallback in next major release.
    this[fieldDayOfMonthOrdinalParseLenient] = new RegExp(
        (this[fieldDayOfMonthOrdinalParse].source || this[fieldOrdinalParse].source)
            + '|'
            + /\d{1,2}/.source
    );
};

/**
 * mergeConfigs.
 * @param {*} parentConfig - value
 * @param {*} childConfig - value
 * @returns {*} result
 */
mergeConfigs = function (parentConfig, childConfig) {
    var res = extend({}, parentConfig);
    var prop;
    var ownKeys8 = Object.keys(childConfig);
    var ownIndex8;
    for (ownIndex8 = 0; ownIndex8 < ownKeys8.length; ownIndex8++) {
        prop = ownKeys8[ownIndex8];
        if (hasOwnProp(childConfig, prop)) {
            if (isObject(parentConfig[prop]) && isObject(childConfig[prop])) {
                res[prop] = {};
                extend(res[prop], parentConfig[prop]);
                extend(res[prop], childConfig[prop]);
            } else if (childConfig[prop] != null) {
                res[prop] = childConfig[prop];
            } else {
                delete res[prop];
            }
        }
    }
    var ownKeys9 = Object.keys(parentConfig);
    var ownIndex9;
    for (ownIndex9 = 0; ownIndex9 < ownKeys9.length; ownIndex9++) {
        prop = ownKeys9[ownIndex9];
        if (
            hasOwnProp(parentConfig, prop)
            && !hasOwnProp(childConfig, prop)
            && isObject(parentConfig[prop])
        ) {
            // make sure changes to properties don't modify parent config
            res[prop] = extend({}, res[prop]);
        }
    }
    return res;
};

/**
 * addSubtract.
 * @param {*} mom - value
 * @param {*} durationInner - value
 * @param {*} isAdding - value
 * @param {*} updateOffset - value
 */
addSubtract = function (mom, durationInner, isAdding, updateOffset) {
    var updateOffsetLocal = updateOffset;
    var milliseconds = durationInner[fieldMilliseconds];
    var days = absRound(durationInner[fieldDays]);
    var months = absRound(durationInner[fieldMonths]);
    if (!mom.isValid()) {
        return;
    }
    updateOffsetLocal = updateOffsetLocal == null ? true : updateOffsetLocal;
    if (months) {
        setMonth(mom, get(mom, 'Month') + months * isAdding);
    }
    if (days) {
        set(mom, 'Date', get(mom, 'Date') + days * isAdding);
    }
    if (milliseconds) {
        mom[fieldD].setTime(mom[fieldD].valueOf() + milliseconds * isAdding);
    }
    if (updateOffsetLocal) {
        hooks.updateOffset(mom, days || months);
    }
};

/**
 * offsetFromString.
 * @param {*} matcher - value
 * @param {*} string - value
 * @returns {*} result
 */
offsetFromString = function (matcher, string) {
    var matches = (string || '').match(matcher);
    var chunk;
    var parts;
    var minutes;

    if (matches === null) {
        return null;
    }

    chunk = matches[matches.length - 1] || [];
    parts = (chunk + '').match(chunkOffset) || ['-', 0, 0];
    minutes = +(parts[1] * 60) + toInt(parts[2]);

    if (
        toInt(parts[2]) > 59
        || (parts[0] === '+' ? minutes > 14 * 60 : minutes > 12 * 60)
    ) {
        return null;
    }

    return (function () {
        if (minutes === 0) {
            return (0);
        }
        return (parts[0] === '+' ? minutes : -minutes);
    }.call(this));
};

/**
 * monthDiff.
 * @param {*} a - value
 * @param {*} b - value
 * @returns {*} result
 */
monthDiff = function (a, b) {
    if (a.date() < b.date()) {
        // end-of-month calculations work correct when the start month has more
        // days than the end month.
        return -monthDiff(b, a);
    }
    // difference in months
    var wholeMonthDiff = (b.year() - a.year()) * 12 + (b.month() - a.month());
    // b is in (anchor - 1 month, anchor + 1 month)
    var anchor = a.clone().add(wholeMonthDiff, 'months');
    var anchor2;
    var adjust;

    if (b - anchor < 0) {
        anchor2 = a.clone().add(wholeMonthDiff - 1, 'months');
        // linear across the month
        adjust = (b - anchor) / (anchor - anchor2);
    } else {
        anchor2 = a.clone().add(wholeMonthDiff + 1, 'months');
        // linear across the month
        adjust = (b - anchor) / (anchor2 - anchor);
    }

    // check for negative zero, return zero if negative zero
    return -(wholeMonthDiff + adjust) || 0;
};

/**
 * get.
 * @param {*} mom - value
 * @param {*} unit - value
 * @returns {*} result
 */
get = function (mom, unit) {
    if (!mom.isValid()) {
        return NaN;
    }

    var d = mom[fieldD];
    var isUTC = mom[fieldIsUTC];

    switch (unit) {
        case 'Milliseconds':
            return isUTC ? d.getUTCMilliseconds() : d.getMilliseconds();
        case 'Seconds':
            return isUTC ? d.getUTCSeconds() : d.getSeconds();
        case 'Minutes':
            return isUTC ? d.getUTCMinutes() : d.getMinutes();
        case 'Hours':
            return isUTC ? d.getUTCHours() : d.getHours();
        case 'Date':
            return isUTC ? d.getUTCDate() : d.getDate();
        case 'Day':
            return isUTC ? d.getUTCDay() : d.getDay();
        case 'Month':
            return isUTC ? d.getUTCMonth() : d.getMonth();
        case 'FullYear':
            return isUTC ? d.getUTCFullYear() : d.getFullYear();
        default:
            return NaN; // Just in case
    }
};

/**
 * set.
 * @param {*} mom - value
 * @param {*} unit - value
 * @param {*} value - value
 */
set = function (mom, unit, value) {
    var d; var isUTC; var year; var month; var
        date;

    if (!mom.isValid() || isNaN(value)) {
        return;
    }

    d = mom[fieldD];
    isUTC = mom[fieldIsUTC];

    switch (unit) {
        case 'Milliseconds':
            if (isUTC) {
                d.setUTCMilliseconds(value);
            } else {
                d.setMilliseconds(value);
            }
            return;
        case 'Seconds':
            if (isUTC) {
                d.setUTCSeconds(value);
            } else {
                d.setSeconds(value);
            }
            return;
        case 'Minutes':
            if (isUTC) {
                d.setUTCMinutes(value);
            } else {
                d.setMinutes(value);
            }
            return;
        case 'Hours':
            if (isUTC) {
                d.setUTCHours(value);
            } else {
                d.setHours(value);
            }
            return;
        case 'Date':
            if (isUTC) {
                d.setUTCDate(value);
            } else {
                d.setDate(value);
            }
            return;
        case 'FullYear':
            break; // See below ...
        default:
            return; // Just in case
    }

    year = value;
    month = mom.month();
    date = mom.date();
    date = date === 29 && month === 1 && !isLeapYear(year) ? 28 : date;
    if (isUTC) {
        d.setUTCFullYear(year, month, date);
    } else {
        d.setFullYear(year, month, date);
    }
};

/**
 * localeIsPM.
 * @param {*} input - value
 * @returns {*} result
 */
localeIsPM = function (input) {
    // IE8 Quirks Mode & IE7 Standards Mode do not allow accessing strings like arrays
    // Using charAt should be more compatible.
    return (input + '').toLowerCase().charAt(0) === 'p';
};

/**
 * localeMeridiem.
 * @param {*} hours - value
 * @param {*} minutes - value
 * @param {*} isLower - value
 * @returns {*} result
 */
localeMeridiem = function (hours, minutes, isLower) {
    if (hours > 11) {
        return isLower ? 'pm' : 'PM';
    }
    return isLower ? 'am' : 'AM';
};

/**
 * daysInMonth.
 * @param {*} year - value
 * @param {*} month - value
 * @returns {*} result
 */
daysInMonth = function (year, month) {
    var yearLocal = year;
    if (isNaN(yearLocal) || isNaN(month)) {
        return NaN;
    }
    var modMonth = mod(month, 12);
    yearLocal += (month - modMonth) / 12;
    return (function () {
        if (modMonth === 1) {
            return (isLeapYear(yearLocal)
                ? 29
                : 28);
        }
        return (31 - ((modMonth % 7) % 2));
    }.call(this));
};

/**
 * clearMonthsParseCache.
 * @param {*} localeInner - value
 * @param {*} config - value
 */
clearMonthsParseCache = function (localeInner, config) {
    var localeLocal = localeInner;
    var i; var
        prop;
    for (i = 0; i < monthsParseProperties.length; i++) {
        prop = monthsParseProperties[i];
        if (!hasOwnProp(config, prop)) {
            delete localeLocal['_' + prop];
        }
    }
};

/**
 * localeMonths.
 * @param {*} m - value
 * @param {*} formatInner - value
 * @returns {*} result
 */
localeMonths = function (m, formatInner) {
    if (!m) {
        return isArray(this[fieldMonths])
            ? this[fieldMonths]
            : this[fieldMonths].standalone;
    }
    return (function () {
        if (isArray(this[fieldMonths])) {
            return (this[fieldMonths][m.month()]);
        }
        return (this[fieldMonths][
            (this[fieldMonths].isFormat || MONTHS_IN_FORMAT).test(formatInner)
                ? 'format'
                : 'standalone'
        ][m.month()]);
    }.call(this));
};

/**
 * localeMonthsShort.
 * @param {*} m - value
 * @param {*} formatInner - value
 * @returns {*} result
 */
localeMonthsShort = function (m, formatInner) {
    if (!m) {
        return isArray(this[fieldMonthsShort])
            ? this[fieldMonthsShort]
            : this[fieldMonthsShort].standalone;
    }
    return (function () {
        if (isArray(this[fieldMonthsShort])) {
            return (this[fieldMonthsShort][m.month()]);
        }
        return (this[fieldMonthsShort][
            MONTHS_IN_FORMAT.test(formatInner) ? 'format' : 'standalone'
        ][m.month()]);
    }.call(this));
};

/**
 * localeMonthsParse.
 * @param {*} monthName - value
 * @param {*} formatInner - value
 * @param {*} strict - value
 * @returns {*} result
 */
localeMonthsParse = function (monthName, formatInner, strict) {
    var i; var mom; var
        regex;

    if (this[fieldMonthsParseExact]) {
        return handleStrictParse.call(this, monthName, formatInner, strict);
    }

    if (!this[fieldMonthsParse]) {
        this[fieldMonthsParse] = [];
        this[fieldLongMonthsParse] = [];
        this[fieldShortMonthsParse] = [];
    }

    // TODO: add sorting
    // Sorting makes sure if one month (or abbr) is a prefix of another
    // see sorting in computeMonthsParse
    for (i = 0; i < 12; i++) {
        // make the regex if we don't have it already
        mom = createUTC([2000, i]);
        if (strict && !this[fieldLongMonthsParse][i]) {
            this[fieldLongMonthsParse][i] = new RegExp(
                '^' + this.months(mom, '').replace('.', '') + '$',
                'i'
            );
            this[fieldShortMonthsParse][i] = new RegExp(
                '^' + this.monthsShort(mom, '').replace('.', '') + '$',
                'i'
            );
        }
        if (!strict && !this[fieldMonthsParse][i]) {
            regex = '^' + this.months(mom, '') + '|^' + this.monthsShort(mom, '');
            this[fieldMonthsParse][i] = new RegExp(regex.replace('.', ''), 'i');
        }
        // test the regex
        if (
            strict
            && formatInner === 'MMMM'
            && this[fieldLongMonthsParse][i].test(monthName)
        ) {
            return i;
        } if (
            strict
            && formatInner === 'MMM'
            && this[fieldShortMonthsParse][i].test(monthName)
        ) {
            return i;
        } if (!strict && this[fieldMonthsParse][i].test(monthName)) {
            return i;
        }
    }
    return null;
};

/**
 * setMonth.
 * @param {*} mom - value
 * @param {*} value - value
 * @returns {*} result
 */
setMonth = function (mom, value) {
    var valueLocal = value;
    if (!mom.isValid()) {
        // No op
        return mom;
    }

    if (typeof valueLocal === 'string') {
        if (/^\d+$/.test(valueLocal)) {
            valueLocal = toInt(valueLocal);
        } else {
            valueLocal = mom.localeData().monthsParse(valueLocal);
            // TODO: Another silent failure?
            if (!isNumber(valueLocal)) {
                return mom;
            }
        }
    }

    var month = valueLocal;
    var date = mom.date();

    date = date < 29 ? date : Math.min(date, daysInMonth(mom.year(), month));
    if (mom[fieldIsUTC]) {
        mom[fieldD].setUTCMonth(month, date);
    } else {
        mom[fieldD].setMonth(month, date);
    }
    return mom;
};

/**
 * monthsShortRegex.
 * @param {*} isStrict - value
 * @returns {*} result
 */
monthsShortRegex = function (isStrict) {
    if (this[fieldMonthsParseExact]) {
        if (!hasOwnProp(this, '_monthsRegex')) {
            computeMonthsParse.call(this);
        }
        if (isStrict) {
            return this[fieldMonthsShortStrictRegex];
        }
        return this[fieldMonthsShortRegex];
    }
    if (!hasOwnProp(this, '_monthsShortRegex')) {
        this[fieldMonthsShortRegex] = defaultMonthsShortRegex;
    }
    return this[fieldMonthsShortStrictRegex] && isStrict
        ? this[fieldMonthsShortStrictRegex]
        : this[fieldMonthsShortRegex];
};

/**
 * monthsRegex.
 * @param {*} isStrict - value
 * @returns {*} result
 */
monthsRegex = function (isStrict) {
    if (this[fieldMonthsParseExact]) {
        if (!hasOwnProp(this, '_monthsRegex')) {
            computeMonthsParse.call(this);
        }
        if (isStrict) {
            return this[fieldMonthsStrictRegex];
        }
        return this[fieldMonthsRegex];
    }
    if (!hasOwnProp(this, '_monthsRegex')) {
        this[fieldMonthsRegex] = defaultMonthsRegex;
    }
    return this[fieldMonthsStrictRegex] && isStrict
        ? this[fieldMonthsStrictRegex]
        : this[fieldMonthsRegex];
};

/**
 * computeMonthsParse.
 */
computeMonthsParse = function () {
    /**
     * cmpLenRev.
     * @param {*} a - value
     * @param {*} b - value
     * @returns {*} result
     */
    function cmpLenRev(a, b) {
        return b.length - a.length;
    }

    var shortPieces = [];
    var longPieces = [];
    var mixedPieces = [];
    var i;
    var mom;
    var shortP;
    var longP;
    for (i = 0; i < 12; i++) {
        // make the regex if we don't have it already
        mom = createUTC([2000, i]);
        shortP = regexEscape(this.monthsShort(mom, ''));
        longP = regexEscape(this.months(mom, ''));
        shortPieces.push(shortP);
        longPieces.push(longP);
        mixedPieces.push(longP);
        mixedPieces.push(shortP);
    }
    // Sorting makes sure if one month (or abbr) is a prefix of another it
    // will match the longer piece.
    shortPieces.sort(cmpLenRev);
    longPieces.sort(cmpLenRev);
    mixedPieces.sort(cmpLenRev);

    this[fieldMonthsRegex] = new RegExp('^(' + mixedPieces.join('|') + ')', 'i');
    this[fieldMonthsShortRegex] = this[fieldMonthsRegex];
    this[fieldMonthsStrictRegex] = new RegExp(
        '^(' + longPieces.join('|') + ')',
        'i'
    );
    this[fieldMonthsShortStrictRegex] = new RegExp(
        '^(' + shortPieces.join('|') + ')',
        'i'
    );
};

/**
 * daysInYear.
 * @param {*} year - value
 * @returns {*} result
 */
daysInYear = function (year) {
    return isLeapYear(year) ? 366 : 365;
};

/**
 * applyIsoConfig.
 * @param {*} config - value
 */
applyIsoConfig = function (config) {
    var configLocal = config;
    var match = extendedIsoRegex.exec(configLocal[fieldI]) || basicIsoRegex.exec(configLocal[fieldI]);
    var dateFormat;
    var allowTime;
    var i;
    var date = match[1];
    var time = match[3];
    var flags = getParsingFlags(configLocal);

    for (i = 0; i < isoDates.length; i++) {
        if (isoDates[i][1].exec(date)) {
            dateFormat = isoDates[i][0];
            allowTime = isoDates[i][2] !== false;
            break;
        }
    }
    if (dateFormat && dateFormat.indexOf('W') !== -1) {
        var timeFormat = null;
        var tzFormat = null;
        var isoTimesLen = isoTimes.length;
        if (time) {
            for (i = 0; i < isoTimesLen; i++) {
                if (isoTimes[i][1].exec(time)) {
                    timeFormat = (match[2] || ' ') + isoTimes[i][0];
                    break;
                }
            }
            if (timeFormat == null) {
                configLocal[fieldIsValid] = false;
                return;
            }
        }
        if (!allowTime && timeFormat != null) {
            configLocal[fieldIsValid] = false;
            return;
        }
        if (match[4]) {
            if (tzRegex.exec(match[4])) {
                tzFormat = 'Z';
            } else {
                configLocal[fieldIsValid] = false;
                return;
            }
        }
        configLocal[fieldF] = dateFormat + (timeFormat || '') + (tzFormat || '');
        loadWeek();
        loadCustom().configFromStringAndFormat(configLocal);
        return;
    }

    configLocal[fieldA] = [null, null, null, null, null, null, null];
    if (dateFormat === 'YYYY-MM-DD' || dateFormat === 'YYYYYY-MM-DD') {
        configLocal[fieldA][0] = toInt(date.slice(0, date.length - 6));
        configLocal[fieldA][1] = toInt(date.slice(-5, -3)) - 1;
        configLocal[fieldA][2] = toInt(date.slice(-2));
    } else if (dateFormat === 'YYYYMMDD' || dateFormat === 'YYYYYYMMDD') {
        configLocal[fieldA][0] = toInt(date.slice(0, date.length - 4));
        configLocal[fieldA][1] = toInt(date.slice(-4, -2)) - 1;
        configLocal[fieldA][2] = toInt(date.slice(-2));
    } else if (dateFormat === 'YYYY-DDD' || dateFormat === 'YYYYDDD') {
        configLocal[fieldA][0] = toInt(date.slice(0, 4));
        configLocal[fieldDayOfYear] = toInt(date.slice(-3));
    } else if (dateFormat === 'YYYY-MM' || dateFormat === 'YYYYMM') {
        configLocal[fieldA][0] = toInt(date.slice(0, 4));
        configLocal[fieldA][1] = toInt(date.slice(-2)) - 1;
    } else if (dateFormat === 'YYYY') {
        configLocal[fieldA][0] = toInt(date);
    }

    if (time) {
        if (!allowTime) {
            configLocal[fieldIsValid] = false;
            return;
        }
        if (time.indexOf(':') !== -1) {
            configLocal[fieldA][3] = toInt(time.slice(0, 2));
            if (time.length >= 5) {
                configLocal[fieldA][4] = toInt(time.slice(3, 5));
            }
            if (time.length >= 8) {
                configLocal[fieldA][5] = toInt(time.slice(6, 8));
            }
        } else {
            configLocal[fieldA][3] = toInt(time.slice(0, 2));
            if (time.length >= 4) {
                configLocal[fieldA][4] = toInt(time.slice(2, 4));
            }
            if (time.length >= 6) {
                configLocal[fieldA][5] = toInt(time.slice(4, 6));
            }
        }
        if (time.indexOf('.') !== -1 || time.indexOf(',') !== -1) {
            configLocal[fieldA][6] = toInt(('0.' + time.split(/[.,]/)[1]) * 1000);
        }
    }

    if (match[4]) {
        configLocal[fieldUseUTC] = true;
        configLocal[fieldTzm] = match[4].replace(/\s/g, '') === 'Z' ? 0 : offsetFromString(matchShortOffset, match[4]);
        if (configLocal[fieldTzm] === null) {
            flags.invalidOffset = match[4];
        }
    }

    flags.parsedDateParts = configLocal[fieldA].slice(0);
    flags.meridiem = configLocal[fieldMeridiem];
    configFromArray(configLocal);
    checkOverflow(configLocal);
};

fieldA = '_a';

fieldAbbr = '_abbr';

var fieldCalendar = '_calendar';

var fieldChangeInProgress = '_changeInProgress';

fieldConfig = '_config';

fieldD = '_d';

fieldDayOfMonthOrdinalParse = '_dayOfMonthOrdinalParse';

fieldDayOfMonthOrdinalParseLenient = '_dayOfMonthOrdinalParseLenient';

fieldDayOfYear = '_dayOfYear';

fieldDays = '_days';

var fieldDefaultDatePartsNow = '_defaultDatePartsNow';

fieldF = '_f';

var fieldGetDefaultDateParts = '_getDefaultDateParts';

fieldI = '_i';

var fieldInvalidDate = '_invalidDate';

fieldIsAMomentObject = '_isAMomentObject';

var fieldIsDSTShifted = '_isDSTShifted';

var fieldIsDefaultDatePartsForWeek = '_isDefaultDatePartsForWeek';

var fieldIsPm = '_isPm';

fieldIsUTC = '_isUTC';

fieldIsValid = '_isValid';

fieldL = '_l';

fieldLocale = '_locale';

var fieldLongDateFormat = '_longDateFormat';

var fieldLongDateFormatCache = '_longDateFormatCache';

fieldLongMonthsParse = '_longMonthsParse';

fieldMeridiem = '_meridiem';

var fieldMeridiemParse = '_meridiemParse';

fieldMilliseconds = '_milliseconds';

fieldMonths = '_months';

fieldMonthsParse = '_monthsParse';

fieldMonthsParseExact = '_monthsParseExact';

fieldMonthsRegex = '_monthsRegex';

fieldMonthsShort = '_monthsShort';

fieldMonthsShortRegex = '_monthsShortRegex';

fieldMonthsShortStrictRegex = '_monthsShortStrictRegex';

fieldMonthsStrictRegex = '_monthsStrictRegex';

fieldNextDay = '_nextDay';

var fieldOffset = '_offset';

var fieldOrdinal = '_ordinal';

fieldOrdinalParse = '_ordinalParse';

fieldOverflowDayOfYear = '_overflowDayOfYear';

fieldOverflowWeekday = '_overflowWeekday';

fieldOverflowWeeks = '_overflowWeeks';

var fieldPf = '_pf';

var fieldRelativeTime = '_relativeTime';

fieldShortMonthsParse = '_shortMonthsParse';

fieldStrict = '_strict';

fieldTzm = '_tzm';

fieldUseUTC = '_useUTC';

fieldW = '_w';

fieldWeek = '_week';

var weekModule = null;

var durationModule = null;

var customModule = null;

var calendarModule = null;

var defaultLocaleWeekdays = 'Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday'.split('_');

var defaultLocaleWeekdaysShort = 'Sun_Mon_Tue_Wed_Thu_Fri_Sat'.split('_');

var defaultLocaleWeekdaysMin = 'Su_Mo_Tu_We_Th_Fr_Sa'.split('_');

var defaultLocaleWeek = { dow: 0, doy: 6 };

var configIsValid = null;

/**
 * Load the week, era, and weekday bundle once.
 * @returns {Object} week bundle
 */
loadWeek = function () {
    if (!weekModule) {
        weekModule = require('./lib/week.js');
    }
    return weekModule;
};

/**
 * Load the duration bundle once.
 * @returns {Object} duration bundle
 */
function loadDuration() {
    if (!durationModule) {
        durationModule = require('./lib/duration.js');
    }
    return durationModule;
}

/**
 * Load custom-format parsing once.
 * @returns {Object} custom-format bundle
 */
loadCustom = function () {
    if (!customModule) {
        customModule = require('./lib/custom-format.js');
    }
    return customModule;
};

/**
 * Load calendar helpers once.
 * @returns {Object} calendar bundle
 */
function loadCalendar() {
    if (!calendarModule) {
        calendarModule = require('./lib/calendar.js');
    }
    return calendarModule;
}

/**
 * Send a deprecation or locale warning to the platform logger when it exists.
 * @param {string} message - warning text
 * @returns {void}
 */
warnSink = function (message) {
    var Logger;
    try {
        Logger = require('dw/system/Logger');
    } catch (err) {
        Logger = null;
    }
    if (Logger && typeof Logger.warn === 'function') {
        Logger.warn(String(message));
    }
};

/**
 * Whether a warning sink can run.
 * @returns {boolean} true when a warning can be written
 */
warnAvailable = function () {
    return true;
};

/**
 * Drop weekday parse caches after the week bundle has created them.
 * @param {Object} localeInner - locale
 * @param {Object} config - locale config
 */
clearWeekdaysParseCache = function (localeInner, config) {
    if (weekModule) {
        weekModule.clearWeekdaysParseCache(localeInner, config);
    }
};

/**
 * Load week tokens when a format string needs them.
 * @param {string} formatInner - format string
 * @returns {void}
 */
function ensureFormatUnits(formatInner) {
    var text = String(formatInner || '');
    var tokensInner = text.match(/(\[[^\]]*\])|(\\.)|(eHHmm|[Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|.)/g) || [];
    var i;
    var tokenInner;
    for (i = 0; i < tokensInner.length; i++) {
        tokenInner = tokensInner[i];
        if (tokenInner.charAt(0) !== '[' && tokenInner.charAt(0) !== '\\') {
            if (/^(d|dd|ddd|dddd|do|e|E|w|ww|wo|W|WW|Wo|gg|gggg|ggggg|GG|GGGG|GGGGG|N|NN|NNN|NNNN|NNNNN|y|yy|yyy|yyyy|yo|eHHmm)$/.test(tokenInner)) {
                loadWeek();
                return;
            }
        }
    }
}

/**
 * Bridge a week-bundle function.
 * @param {string} name - export name
 * @returns {Function} wrapper
 */
function weekMethod(name) {
    return function () {
        return loadWeek()[name].apply(this, arguments);
    };
}

weekOfYearFromDate = function () {
    return loadWeek().weekOfYearFromDate.apply(null, arguments);
};

weeksInYear = function () {
    return loadWeek().weeksInYear.apply(null, arguments);
};

dayOfYearFromWeeks = function () {
    return loadWeek().dayOfYearFromWeeks.apply(null, arguments);
};

var lazyCalendar = function () { return loadCalendar().calendar.apply(this, arguments); };

var lazyFrom = function () { return loadDuration().from.apply(this, arguments); };

var lazyFromNow = function () { return loadDuration().fromNow.apply(this, arguments); };

var lazyTo = function () { return loadDuration().to.apply(this, arguments); };

var lazyToNow = function () { return loadDuration().toNow.apply(this, arguments); };

var lazyEraName = weekMethod('getEraName');

var lazyEraNarrow = weekMethod('getEraNarrow');

var lazyEraAbbr = weekMethod('getEraAbbr');

var lazyEraYear = weekMethod('getEraYear');

var lazyWeekYear = weekMethod('getSetWeekYear');

var lazyIsoWeekYear = weekMethod('getSetISOWeekYear');

var lazyWeek = weekMethod('getSetWeek');

var lazyIsoWeek = weekMethod('getSetISOWeek');

var lazyWeeksInYear = weekMethod('getWeeksInYear');

var lazyWeeksInWeekYear = weekMethod('getWeeksInWeekYear');

var lazyIsoWeeksInYear = weekMethod('getISOWeeksInYear');

var lazyIsoWeeksInISOWeekYear = weekMethod('getISOWeeksInISOWeekYear');

var lazyDay = weekMethod('getSetDayOfWeek');

var lazyWeekday = weekMethod('getSetLocaleDayOfWeek');

var lazyIsoWeekday = weekMethod('getSetISODayOfWeek');

var lazyLocaleEras = weekMethod('localeEras');

var lazyLocaleErasParse = weekMethod('localeErasParse');

var lazyLocaleErasConvertYear = weekMethod('localeErasConvertYear');

var lazyErasAbbrRegex = weekMethod('erasAbbrRegex');

var lazyErasNameRegex = weekMethod('erasNameRegex');

var lazyErasNarrowRegex = weekMethod('erasNarrowRegex');

var lazyLocaleWeek = weekMethod('localeWeek');

var lazyFirstDayOfYear = weekMethod('localeFirstDayOfYear');

var lazyFirstDayOfWeek = weekMethod('localeFirstDayOfWeek');

var lazyLocaleWeekdays = weekMethod('localeWeekdays');

var lazyLocaleWeekdaysMin = weekMethod('localeWeekdaysMin');

var lazyLocaleWeekdaysShort = weekMethod('localeWeekdaysShort');

var lazyLocaleWeekdaysParse = weekMethod('localeWeekdaysParse');

var lazyWeekdaysRegex = weekMethod('weekdaysRegex');

var lazyWeekdaysShortRegex = weekMethod('weekdaysShortRegex');

var lazyWeekdaysMinRegex = weekMethod('weekdaysMinRegex');

/**
 * Shift a moment by a whole number of minutes without building a duration.
 * @param {Object} mom - moment
 * @param {number} minutes - minute delta
 */
function shiftMinutes(mom, minutes) {
    mom[fieldD].setTime(mom[fieldD].valueOf() + minutes * 60000);
}

/**
 * Build the millisecond, day, and month parts used by add and subtract.
 * @param {*} val - amount, unit object, duration, or duration string
 * @param {string} period - unit for a numeric amount
 * @returns {Object} add parts
 */
function durationForAdd(val, period) {
    var input = val;
    var normalized;
    if (isDurationLike(val) || isDurationString(val) || isFromTo(val)) {
        return loadDuration().createDuration(val, period);
    }
    if (typeof val === 'number' || (typeof val === 'string' && val !== '' && !isNaN(+val))) {
        input = {};
        if (period) {
            input[period] = +val;
        } else {
            input.milliseconds = +val;
        }
    } else if (val == null) {
        input = {};
    }
    normalized = normalizeObjectUnits(input);
    return bubbleAddParts(normalized);
}

/**
 * Whether a value is already a duration.
 * @param {*} val - candidate
 * @returns {boolean} true for a duration
 */

/**
 * Whether a string is an ISO or clock duration.
 * @param {*} val - candidate
 * @returns {boolean} true for a duration string
 */

/**
 * Whether an object describes a span between two moments.
 * @param {*} val - candidate
 * @returns {boolean} true for a from/to object
 */

/**
 * Convert unit fields into the parts addSubtract applies.
 * @param {Object} normalized - normalized units
 * @returns {Object} add parts
 */

/**
 * Bubble mixed duration parts the same way Moment durations do.
 * @param {Object} parts - add parts
 * @returns {Object} parts
 */

/* create/date-from-array.js */
/**
 * createDate.
 * @param {*} y - value
 * @param {*} m - value
 * @param {*} d - value
 * @param {*} h - value
 * @param {*} M - value
 * @param {*} s - value
 * @param {*} ms - value
 * @returns {*} result
 */
createDate = function (y, m, d, h, M, s, ms) {
    // can't just apply() to create a date:
    // https://stackoverflow.com/q/181348
    var date;
    // the date constructor remaps years 0-99 to 1900-1999
    if (y < 100 && y >= 0) {
        // preserve leap years using a full 400 year cycle, then reset
        date = new Date(y + 400, m, d, h, M, s, ms);
        if (isFinite(date.getFullYear())) {
            date.setFullYear(y);
        }
    } else {
        date = new Date(y, m, d, h, M, s, ms);
    }

    return date;
};

/**
 * createUTCDate.
 * @param {*} y - value
 * @returns {*} result
 */
createUTCDate = function (y) {
    var date; var
        args;
    // the Date.UTC function remaps years 0-99 to 1900-1999
    if (y < 100 && y >= 0) {
        args = Array.prototype.slice.call(arguments);
        // preserve leap years using a full 400 year cycle, then reset
        args[0] = y + 400;
        date = new Date(Date.UTC.apply(null, args));
        if (isFinite(date.getUTCFullYear())) {
            date.setUTCFullYear(y);
        }
    } else {
        date = new Date(Date.UTC.apply(null, arguments));
    }

    return date;
};

/* create/parsing-flags.js */
/**
 * defaultParsingFlags.
 * @returns {*} result
 */
function defaultParsingFlags() {
    // We need to deep clone this object.
    return {
        empty: false,
        unusedTokens: [],
        unusedInput: [],
        overflow: -2,
        charsLeftOver: 0,
        nullInput: false,
        invalidEra: null,
        invalidMonth: null,
        invalidOffset: null,
        invalidFormat: false,
        userInvalidated: false,
        iso: false,
        parsedDateParts: [],
        era: null,
        meridiem: null,
        rfc2822: false,
        weekdayMismatch: false
    };
}

/**
 * getParsingFlags.
 * @param {*} m - value
 * @returns {*} result
 */
getParsingFlags = function (m) {
    var mLocal = m;
    if (mLocal[fieldPf] == null) {
        mLocal[fieldPf] = defaultParsingFlags();
    }
    return mLocal[fieldPf];
};

/* locale/constructor.js */
/**
 * Locale.
 * @param {*} config - value
 */
Locale = function (config) {
    if (config != null) {
        this.set(config);
    }
};

/* locale/invalid.js */
var defaultInvalidDate = 'Invalid date';

/**
 * invalidDate.
 * @returns {*} result
 */
function invalidDate() {
    return this[fieldInvalidDate];
}

/* locale/ordinal.js */
var defaultOrdinal = '%d';

var defaultDayOfMonthOrdinalParse = /\d{1,2}/;

/**
 * ordinal.
 * @param {*} number - value
 * @returns {*} result
 */
function ordinal(number) {
    return this[fieldOrdinal].replace('%d', number);
}

/* locale/pre-post-format.js */
/**
 * preParsePostFormat.
 * @param {*} string - value
 * @returns {*} result
 */
function preParsePostFormat(string) {
    return string;
}

/* moment/creation-data.js */
/**
 * creationData.
 * @returns {*} result
 */
function creationData() {
    return {
        input: this[fieldI],
        format: this[fieldF],
        locale: this[fieldLocale],
        isUTC: this[fieldIsUTC],
        strict: this[fieldStrict]
    };
}

/* moment/now.js */
var now = function () {
    return Date.now ? Date.now() : +new Date();
};

/* moment/to-type.js */
/**
 * valueOf.
 * @returns {*} result
 */
function valueOf() {
    return this[fieldD].valueOf() - (this[fieldOffset] || 0) * 60000;
}

/**
 * unix.
 * @returns {*} result
 */
function unix() {
    return Math.floor(this.valueOf() / 1000);
}

/**
 * toDate.
 * @returns {*} result
 */
function toDate() {
    return new Date(this.valueOf());
}

/**
 * toArray.
 * @returns {*} result
 */
function toArray() {
    var m = this;
    return [
        m.year(),
        m.month(),
        m.date(),
        m.hour(),
        m.minute(),
        m.second(),
        m.millisecond()
    ];
}

/**
 * toObject.
 * @returns {*} result
 */
function toObject() {
    var m = this;
    return {
        years: m.year(),
        months: m.month(),
        date: m.date(),
        hours: m.hours(),
        minutes: m.minutes(),
        seconds: m.seconds(),
        milliseconds: m.milliseconds()
    };
}

/**
 * toJSON.
 * @returns {*} result
 */
function toJSON() {
    // new Date(NaN).toJSON() === null
    return this.isValid() ? this.toISOString() : null;
}

/* units/constants.js */
YEAR = 0;

MONTH = 1;

DATE = 2;

HOUR = 3;

MINUTE = 4;

SECOND = 5;

MILLISECOND = 6;

var WEEK = 7;

var WEEKDAY = 8;

/* utils/abs-ceil.js */

/* utils/abs-floor.js */

/* utils/abs-round.js */
/**
 * absRound.
 * @param {*} number - value
 * @returns {*} result
 */
absRound = function (number) {
    if (number < 0) {
        return Math.round(-1 * number) * -1;
    }
    return Math.round(number);
};

/* utils/defaults.js */
// Pick the first defined of two or three arguments.
/**
 * defaults.
 * @param {*} a - value
 * @param {*} b - value
 * @param {*} c - value
 * @returns {*} result
 */
defaults = function (a, b, c) {
    if (a != null) {
        return a;
    }
    if (b != null) {
        return b;
    }
    return c;
};

/* utils/has-own-prop.js */
/**
 * hasOwnProp.
 * @param {*} a - value
 * @param {*} b - value
 * @returns {*} result
 */
hasOwnProp = function (a, b) {
    return Object.prototype.hasOwnProperty.call(a, b);
};

/* utils/hooks.js */

var hookCallback;

/**
 * hooks.
 * @returns {*} result
 */
hooks = function () {
    return hookCallback.apply(null, arguments);
};

// This is done to register the method called with moment()
// without creating circular dependencies.
/**
 * setHookCallback.
 * @param {*} callback - value
 */
function setHookCallback(callback) {
    hookCallback = callback;
}

/* utils/index-of.js */
var indexOf;

/* utils/is-array.js */
/**
 * isArray.
 * @param {*} input - value
 * @returns {*} result
 */
isArray = function (input) {
    return (
        input instanceof Array
        || Object.prototype.toString.call(input) === '[object Array]'
    );
};

/* utils/is-date.js */
/**
 * isDate.
 * @param {*} input - value
 * @returns {*} result
 */
isDate = function (input) {
    return (
        input instanceof Date
        || Object.prototype.toString.call(input) === '[object Date]'
    );
};

/* utils/is-function.js */
/**
 * isFunction.
 * @param {*} input - value
 * @returns {*} result
 */
isFunction = function (input) {
    return (
        (typeof Function !== 'undefined' && input instanceof Function)
        || Object.prototype.toString.call(input) === '[object Function]'
    );
};

/* utils/is-leap-year.js */
/**
 * isLeapYear.
 * @param {*} year - value
 * @returns {*} result
 */
isLeapYear = function (year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
};

/* utils/is-number.js */
/**
 * isNumber.
 * @param {*} input - value
 * @returns {*} result
 */
isNumber = function (input) {
    return (
        typeof input === 'number'
        || Object.prototype.toString.call(input) === '[object Number]'
    );
};

/* utils/is-object-empty.js */

/**
 * isObjectEmpty.
 * @param {*} obj - value
 * @returns {*} result
 */
isObjectEmpty = function (obj) {
    if (Object.getOwnPropertyNames) {
        return Object.getOwnPropertyNames(obj).length === 0;
    }
    var k;
    var ownKeys1 = Object.keys(obj);
    var ownIndex1;
    for (ownIndex1 = 0; ownIndex1 < ownKeys1.length; ownIndex1++) {
        k = ownKeys1[ownIndex1];
        if (hasOwnProp(obj, k)) {
            return false;
        }
    }
    return true;
};

/* utils/is-object.js */
/**
 * isObject.
 * @param {*} input - value
 * @returns {*} result
 */
isObject = function (input) {
    // IE8 will treat undefined and null as object if it wasn't for
    // input != null
    return (
        input != null
        && Object.prototype.toString.call(input) === '[object Object]'
    );
};

/* utils/is-string.js */
/**
 * isString.
 * @param {*} input - value
 * @returns {*} result
 */
isString = function (input) {
    return typeof input === 'string' || input instanceof String;
};

/* utils/is-undefined.js */
/**
 * isUndefined.
 * @param {*} input - value
 * @returns {*} result
 */
isUndefined = function (input) {
    return input === undefined;
};

/* utils/keys.js */

var keys;

/* utils/map.js */
/**
 * map.
 * @param {*} arr - value
 * @param {*} fn - value
 * @returns {*} result
 */
map = function (arr, fn) {
    var res = [];
    var i;
    var arrLen = arr.length;
    for (i = 0; i < arrLen; ++i) {
        res.push(fn(arr[i], i));
    }
    return res;
};

/* utils/mod.js */
/**
 * mod.
 * @param {*} n - value
 * @param {*} x - value
 * @returns {*} result
 */
mod = function (n, x) {
    return ((n % x) + x) % x;
};

/* utils/some.js */

/* utils/to-int.js */

/**
 * toInt.
 * @param {*} argumentForCoercion - value
 * @returns {*} result
 */
toInt = function (argumentForCoercion) {
    var coercedNumber = +argumentForCoercion;
    var value = 0;

    if (coercedNumber !== 0 && isFinite(coercedNumber)) {
        value = absFloor(coercedNumber);
    }

    return value;
};

/* utils/zero-fill.js */
/**
 * zeroFill.
 * @param {*} number - value
 * @param {*} targetLength - value
 * @param {*} forceSign - value
 * @returns {*} result
 */
function zeroFill(number, targetLength, forceSign) {
    var absNumber = '' + Math.abs(number);
    var zerosToFill = targetLength - absNumber.length;
    var sign = number >= 0;
    var zeros = '';
    var zeroIndex;
    var fill = Math.max(0, zerosToFill);
    for (zeroIndex = 0; zeroIndex < fill; zeroIndex++) {
        zeros += '0';
    }
    return ((function () {
        if (sign) {
            return (forceSign ? '+' : '');
        }
        return ('-');
    }.call(this))) + zeros + absNumber;
}

/* format/format.js */

var formattingTokens = /(\[[^[]*\])|(\\e)|(\\)?(eHHmm|[Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|.)/g;

localFormattingTokens = /(\[[^[]*\])|(\\)?(LTS|LT|LL?L?L?|l{1,4})/g;

var formatFunctions = {};

var formatTokenFunctions = {};

// token:    'M'
// padded:   ['MM', 2]
// ordinal:  'Mo'
// callback: function () { this.month() + 1 }
/**
 * addFormatToken.
 * @param {*} tokenInner - value
 * @param {*} padded - value
 * @param {*} ordinalInner - value
 * @param {*} callback - value
 */
function addFormatToken(tokenInner, padded, ordinalInner, callback) {
    var func = callback;
    if (typeof callback === 'string') {
        func = function () {
            return this[callback]();
        };
    }
    if (tokenInner) {
        formatTokenFunctions[tokenInner] = func;
    }
    if (padded) {
        formatTokenFunctions[padded[0]] = function () {
            return zeroFill(func.apply(this, arguments), padded[1], padded[2]);
        };
    }
    if (ordinalInner) {
        formatTokenFunctions[ordinalInner] = function () {
            return this.localeData().ordinal(
                func.apply(this, arguments),
                tokenInner
            );
        };
    }
}

/**
 * removeFormattingTokens.
 * @param {*} input - value
 * @returns {*} result
 */
function removeFormattingTokens(input) {
    if (input.match(/\[[\s\S]/)) {
        return input.replace(/^\[|\]$/g, '');
    }
    return input.replace(/\\/g, '');
}

/**
 * makeFormatFunction.
 * @param {*} formatInner - value
 * @returns {*} result
 */
function makeFormatFunction(formatInner) {
    var array = formatInner.match(formattingTokens);
    var i;
    var length;

    for (i = 0, length = array.length; i < length; i++) {
        if (formatTokenFunctions[array[i]]) {
            array[i] = formatTokenFunctions[array[i]];
        } else {
            array[i] = removeFormattingTokens(array[i]);
        }
    }

    return function (mom) {
        var output = '';
        var iInner;
        for (iInner = 0; iInner < length; iInner++) {
            output += isFunction(array[iInner])
                ? array[iInner].call(mom, formatInner)
                : array[iInner];
        }
        return output;
    };
}

// format date using native date object
/**
 * formatMoment.
 * @param {*} m - value
 * @param {*} formatInner - value
 * @returns {*} result
 */
var formatMoment = function formatMomentInner(m, formatInner) {
    var formatLocal = formatInner;
    if (!m.isValid()) {
        return m.localeData().invalidDate();
    }

    formatLocal = expandFormat(formatLocal, m.localeData());
    var cacheKey = '$' + formatLocal;
    if (!hasOwnProp(formatFunctions, cacheKey)) {
        formatFunctions[cacheKey] = makeFormatFunction(formatLocal);
    }

    return formatFunctions[cacheKey](m);
};

/* locale/calendar.js */
var defaultCalendar = {
    sameDay: '[Today at] LT',
    nextDay: '[Tomorrow at] LT',
    nextWeek: 'dddd [at] LT',
    lastDay: '[Yesterday at] LT',
    lastWeek: '[Last] dddd [at] LT',
    sameElse: 'L'
};

/**
 * calendar.
 * @param {*} key - value
 * @param {*} mom - value
 * @param {*} nowInner - value
 * @returns {*} result
 */
function calendar(key, mom, nowInner) {
    var output = this[fieldCalendar][key] || this[fieldCalendar].sameElse;
    return isFunction(output) ? output.call(mom, nowInner) : output;
}

/* locale/formats.js */

var defaultLongDateFormat = {
    LTS: 'h:mm:ss A',
    LT: 'h:mm A',
    L: 'MM/DD/YYYY',
    LL: 'MMMM D, YYYY',
    LLL: 'MMMM D, YYYY h:mm A',
    LLLL: 'dddd, MMMM D, YYYY h:mm A'
};

/**
 * longDateFormat.
 * @param {*} key - value
 * @returns {*} result
 */
function longDateFormat(key) {
    var formatInner = this[fieldLongDateFormat][key];
    var formatUpper = this[fieldLongDateFormat][key.toUpperCase()];
    var formatCache = this[fieldLongDateFormatCache];

    if (formatInner || !formatUpper) {
        return formatInner;
    }

    if (
        formatCache
        && formatCache[key]
        && formatCache[key].formatUpper === formatUpper
    ) {
        return formatCache[key].format;
    }

    formatInner = formatUpper
        .match(formattingTokens)
        .map(function (tok) {
            if (
                tok === 'MMMM'
                || tok === 'MM'
                || tok === 'DD'
                || tok === 'dddd'
            ) {
                return tok.slice(1);
            }
            return tok;
        })
        .join('');

    if (!formatCache) {
        formatCache = this[fieldLongDateFormatCache] = {};
    }
    formatCache[key] = {
        formatUpper: formatUpper,
        format: formatInner
    };
    return formatInner;
}

/* locale/relative.js */
var defaultRelativeTime = {
    future: 'in %s',
    past: '%s ago',
    s: 'a few seconds',
    ss: '%d seconds',
    m: 'a minute',
    mm: '%d minutes',
    h: 'an hour',
    hh: '%d hours',
    d: 'a day',
    dd: '%d days',
    w: 'a week',
    ww: '%d weeks',
    M: 'a month',
    MM: '%d months',
    y: 'a year',
    yy: '%d years'
};

/**
 * relativeTimeWithoutPostformat.
 * @param {*} number - value
 * @param {*} withoutSuffix - value
 * @param {*} string - value
 * @param {*} isFuture - value
 * @returns {*} result
 */
function relativeTimeWithoutPostformat(
    number,
    withoutSuffix,
    string,
    isFuture
) {
    var output = this[fieldRelativeTime][string];
    return isFunction(output)
        ? output(number, withoutSuffix, string, isFuture)
        : output.replace(/%d/i, number);
}

/**
 * relativeTime.
 * @param {*} number - value
 * @param {*} withoutSuffix - value
 * @param {*} string - value
 * @param {*} isFuture - value
 * @returns {*} result
 */
function relativeTime(number, withoutSuffix, string, isFuture) {
    return this.postformat(
        relativeTimeWithoutPostformat.call(
            this,
            number,
            withoutSuffix,
            string,
            isFuture
        )
    );
}

/**
 * pastFutureWithoutPostformat.
 * @param {*} diffInner - value
 * @param {*} output - value
 * @returns {*} result
 */
function pastFutureWithoutPostformat(diffInner, output) {
    var formatInner = this[fieldRelativeTime][diffInner > 0 ? 'future' : 'past'];
    return isFunction(formatInner) ? formatInner(output) : formatInner.replace(/%s/i, output);
}

/**
 * pastFuture.
 * @param {*} diffInner - value
 * @param {*} output - value
 * @returns {*} result
 */
function pastFuture(diffInner, output) {
    return this.postformat(
        pastFutureWithoutPostformat.call(this, diffInner, output)
    );
}

/* moment/constructor.js */

// Plugins that add properties should also add the key here (null value),
// so we can properly clone ourselves.
var momentProperties = (hooks.momentProperties = []);

var updateInProgress = false;

/**
 * copyConfig.
 * @param {*} to - value
 * @param {*} from - value
 * @returns {*} result
 */
function copyConfig(to, from) {
    var toLocal = to;
    var i;
    var prop;
    var val;
    var momentPropertiesLen = momentProperties.length;

    if (!isUndefined(from[fieldIsAMomentObject])) {
        toLocal[fieldIsAMomentObject] = from[fieldIsAMomentObject];
    }
    if (!isUndefined(from[fieldI])) {
        toLocal[fieldI] = from[fieldI];
    }
    if (!isUndefined(from[fieldF])) {
        toLocal[fieldF] = from[fieldF];
    }
    if (!isUndefined(from[fieldL])) {
        toLocal[fieldL] = from[fieldL];
    }
    if (!isUndefined(from[fieldStrict])) {
        toLocal[fieldStrict] = from[fieldStrict];
    }
    if (!isUndefined(from[fieldTzm])) {
        toLocal[fieldTzm] = from[fieldTzm];
    }
    if (!isUndefined(from[fieldIsUTC])) {
        toLocal[fieldIsUTC] = from[fieldIsUTC];
    }
    if (!isUndefined(from[fieldOffset])) {
        toLocal[fieldOffset] = from[fieldOffset];
    }
    if (!isUndefined(from[fieldPf])) {
        toLocal[fieldPf] = getParsingFlags(from);
    }
    if (!isUndefined(from[fieldLocale])) {
        toLocal[fieldLocale] = from[fieldLocale];
    }

    if (momentPropertiesLen > 0) {
        for (i = 0; i < momentPropertiesLen; i++) {
            prop = momentProperties[i];
            val = from[prop];
            if (!isUndefined(val)) {
                toLocal[prop] = val;
            }
        }
    }

    return toLocal;
}

// Moment prototype object
/**
 * Moment.
 * @param {*} config - value
 */
Moment = function (config) {
    copyConfig(this, config);
    this[fieldD] = new Date(config[fieldD] != null ? config[fieldD].getTime() : NaN);
    if (!this.isValid()) {
        this[fieldD] = new Date(NaN);
    }
    // Prevent infinite loop in case updateOffset creates new moment
    // objects.
    if (updateInProgress === false) {
        updateInProgress = true;
        hooks.updateOffset(this);
        updateInProgress = false;
    }
};

/**
 * isMoment.
 * @param {*} obj - value
 * @returns {*} result
 */
isMoment = function (obj) {
    return (
        obj instanceof Moment || (obj != null && obj[fieldIsAMomentObject] != null)
    );
};

/**
 * toString.
 * @returns {*} result
 */
function toString() {
    return this.clone().locale('en').format('ddd MMM DD YYYY HH:mm:ss [GMT]ZZ');
}

/**
 * toISOString.
 * @param {*} keepOffset - value
 * @returns {*} result
 */
function toISOString(keepOffset) {
    if (!this.isValid()) {
        return null;
    }
    var utc = keepOffset !== true;
    var m = utc ? this.clone().utc() : this;
    if (m.year() < 0 || m.year() > 9999) {
        return formatMoment(
            m,
            utc
                ? 'YYYYYY-MM-DD[T]HH:mm:ss.SSS[Z]'
                : 'YYYYYY-MM-DD[T]HH:mm:ss.SSSZ'
        );
    }
    if (isFunction(Date.prototype.toISOString)) {
        // native implementation is ~50x faster, use it when we can
        if (utc) {
            return this.toDate().toISOString();
        }
        return new Date(this.valueOf() + this.utcOffset() * 60 * 1000)
            .toISOString()
            .replace('Z', formatMoment(m, 'Z'));
    }
    return formatMoment(
        m,
        utc ? 'YYYY-MM-DD[T]HH:mm:ss.SSS[Z]' : 'YYYY-MM-DD[T]HH:mm:ss.SSSZ'
    );
}

/**
 * Return a human readable representation of a moment that can
 * also be evaluated to get a new moment which is the same
 *
 * @link https://nodejs.org/dist/latest/docs/api/util.html#util_custom_inspect_function_on_objects
 * @returns {string} inspect string
 */
function inspect() {
    if (!this.isValid()) {
        return 'moment.invalid(/* ' + this[fieldI] + ' */)';
    }
    var func = 'moment';
    var zone = '';
    var prefix;
    var year;
    var datetime;
    var suffix;
    if (!this.isLocal()) {
        func = this.utcOffset() === 0 ? 'moment.utc' : 'moment.parseZone';
        zone = 'Z';
    }
    prefix = '[' + func + '("]';
    year = this.year() >= 0 && this.year() <= 9999 ? 'YYYY' : 'YYYYYY';
    datetime = '-MM-DD[T]HH:mm:ss.SSS';
    suffix = zone + '[")]';

    return this.format(prefix + year + datetime + suffix);
}

/**
 * format.
 * @param {*} inputString - value
 * @returns {*} result
 */
function format(inputString) {
    var inputStringLocal = inputString;
    if (!inputStringLocal) {
        inputStringLocal = this.isUtc()
            ? hooks.defaultFormatUtc
            : hooks.defaultFormat;
    }
    var output = formatMoment(this, inputStringLocal);
    return this.localeData().postformat(output);
}

/* parse/regex.js */
var match1 = /\d/;

//       0 - 9
var match2 = /\d\d/;

//      00 - 99
var match3 = /\d{3}/;

//     000 - 999
var match4 = /\d{4}/;

//    0000 - 9999
var match6 = /[+-]?\d{6}/;

// -999999 - 999999
var match1to2 = /\d\d?/;

//       0 - 99
var match3to4 = /\d\d\d\d?/;

//     999 - 9999
var match5to6 = /\d\d\d\d\d\d?/;

//   99999 - 999999
var match1to3 = /\d{1,3}/;

//       0 - 999
var match1to4 = /\d{1,4}/;

//       0 - 9999
var match1to6 = /[+-]?\d{1,6}/;

// -999999 - 999999
var matchUnsigned = /\d+/;

//       0 - inf
var matchSigned = /[+-]?\d+/;

//    -inf - inf
var matchOffset = /Z|[+-]\d\d:?\d\d/gi;

// +00:00 -00:00 +0000 -0000 or Z
matchShortOffset = /Z|[+-]\d\d(?::?\d\d)?/gi;

// +00 -00 +00:00 -00:00 +0000 -0000 or Z
var matchTimestamp = /[+-]?\d+(\.\d{1,3})?/;

// 123456789 123456789.123
// any word (or two) characters or numbers including two/three word month in arabic.
// includes scottish gaelic two word and hyphenated months
var matchWord = /[0-9]{0,256}['a-z\u00A0-\u05FF\u0700-\uD7FF\uF900-\uFDCF\uFDF0-\uFF07\uFF10-\uFFEF]{1,256}|[\u0600-\u06FF/]{1,256}(\s*?[\u0600-\u06FF]{1,256}){1,2}/i;

var match1to2NoLeadingZero = /^[1-9]\d?/;

//         1-99
var match1to2HasZero = /^([1-9]\d|\d)/;

//           0-99
var regexes;

/**
 * addRegexToken.
 * @param {*} tokenInner - value
 * @param {*} regex - value
 * @param {*} strictRegex - value
 */
function addRegexToken(tokenInner, regex, strictRegex) {
    regexes[tokenInner] = (function () {
        if (isFunction(regex)) {
            return (regex);
        }
        return (function (isStrict) {
            return isStrict && strictRegex ? strictRegex : regex;
        });
    }.call(this));
}

/**
 * getParseRegexForToken.
 * @param {*} tokenInner - value
 * @param {*} config - value
 * @returns {*} result
 */
function getParseRegexForToken(tokenInner, config) {
    if (!hasOwnProp(regexes, tokenInner)) {
        return new RegExp(unescapeFormat(tokenInner));
    }

    return regexes[tokenInner](config[fieldStrict], config[fieldLocale]);
}

// Code from http://stackoverflow.com/questions/3561493/is-there-a-regexp-escape-function-in-javascript

/* parse/token.js */

var tokens = {};

/**
 * addParseToken.
 * @param {*} tokenInner - value
 * @param {*} callback - value
 */
function addParseToken(tokenInner, callback) {
    var tokenLocal = tokenInner;
    var i;
    var func = callback;
    var tokenLen;
    if (typeof tokenLocal === 'string') {
        tokenLocal = [tokenLocal];
    }
    if (isNumber(callback)) {
        func = function (input, array) {
            var arrayLocal = array;
            arrayLocal[callback] = toInt(input);
        };
    }
    tokenLen = tokenLocal.length;
    for (i = 0; i < tokenLen; i++) {
        tokens[tokenLocal[i]] = func;
    }
}

/**
 * addWeekParseToken.
 * @param {*} tokenInner - value
 * @param {*} callback - value
 */
function addWeekParseToken(tokenInner, callback) {
    addParseToken(tokenInner, function (input, array, config, tokenName) {
        var configLocal = config;
        configLocal[fieldW] = configLocal[fieldW] || {};
        callback(input, configLocal[fieldW], configLocal, tokenName);
    });
}

/**
 * addTimeToArrayFromToken.
 * @param {*} tokenInner - value
 * @param {*} input - value
 * @param {*} config - value
 */
function addTimeToArrayFromToken(tokenInner, input, config) {
    if (input != null && hasOwnProp(tokens, tokenInner)) {
        tokens[tokenInner](input, config[fieldA], config, tokenInner);
    }
}

/* units/aliases.js */

var aliases = {
    D: 'date',
    dates: 'date',
    date: 'date',
    d: 'day',
    days: 'day',
    day: 'day',
    e: 'weekday',
    weekdays: 'weekday',
    weekday: 'weekday',
    E: 'isoWeekday',
    isoweekdays: 'isoWeekday',
    isoweekday: 'isoWeekday',
    DDD: 'dayOfYear',
    dayofyears: 'dayOfYear',
    dayofyear: 'dayOfYear',
    h: 'hour',
    hours: 'hour',
    hour: 'hour',
    ms: 'millisecond',
    milliseconds: 'millisecond',
    millisecond: 'millisecond',
    m: 'minute',
    minutes: 'minute',
    minute: 'minute',
    M: 'month',
    months: 'month',
    month: 'month',
    Q: 'quarter',
    quarters: 'quarter',
    quarter: 'quarter',
    s: 'second',
    seconds: 'second',
    second: 'second',
    gg: 'weekYear',
    weekyears: 'weekYear',
    weekyear: 'weekYear',
    GG: 'isoWeekYear',
    isoweekyears: 'isoWeekYear',
    isoweekyear: 'isoWeekYear',
    w: 'week',
    weeks: 'week',
    week: 'week',
    W: 'isoWeek',
    isoweeks: 'isoWeek',
    isoweek: 'isoWeek',
    y: 'year',
    years: 'year',
    year: 'year'
};

/**
 * normalizeUnits.
 * @param {*} units - value
 * @returns {*} result
 */
normalizeUnits = function (units) {
    return typeof units === 'string'
        ? aliases[units] || aliases[units.toLowerCase()]
        : undefined;
};

// HELPERS

// MOMENTS

/**
 * getSetDayOfYear.
 * @param {*} input - value
 * @returns {*} result
 */
function getSetDayOfYear(input) {
    var dayOfYear = Math.round(
        (this.clone().startOf('day') - this.clone().startOf('year')) / 864e5
    ) + 1;
    return input == null ? dayOfYear : this.add(input - dayOfYear, 'd');
}

/* units/priorities.js */

var priorities = {
    date: 9,
    day: 11,
    weekday: 11,
    isoWeekday: 11,
    dayOfYear: 4,
    hour: 13,
    millisecond: 16,
    minute: 14,
    month: 8,
    quarter: 7,
    second: 15,
    weekYear: 1,
    isoWeekYear: 1,
    week: 5,
    isoWeek: 5,
    year: 1
};

/**
 * getPrioritizedUnits.
 * @param {*} unitsObj - value
 * @returns {*} result
 */
function getPrioritizedUnits(unitsObj) {
    var units = [];
    var u;
    var ownKeys4 = Object.keys(unitsObj);
    var ownIndex4;
    for (ownIndex4 = 0; ownIndex4 < ownKeys4.length; ownIndex4++) {
        u = ownKeys4[ownIndex4];
        if (hasOwnProp(unitsObj, u)) {
            units.push({ unit: u, priority: priorities[u] });
        }
    }
    units.sort(function (a, b) {
        return a.priority - b.priority;
    });
    return units;
}

// MOMENTS

/**
 * getSetQuarter.
 * @param {*} input - value
 * @returns {*} result
 */
function getSetQuarter(input) {
    return input == null
        ? Math.ceil((this.month() + 1) / 3)
        : this.month((input - 1) * 3 + (this.month() % 3));
}

// MOMENTS

/**
 * getZoneAbbr.
 * @returns {*} result
 */
function getZoneAbbr() {
    return this[fieldIsUTC] ? 'UTC' : '';
}

/**
 * getZoneName.
 * @returns {*} result
 */
function getZoneName() {
    return this[fieldIsUTC] ? 'Coordinated Universal Time' : '';
}

/* units/units.js */
// Side effect imports

/* utils/compare-arrays.js */

// compare two arrays, return the number of differences
/**
 * compareArrays.
 * @param {*} array1 - value
 * @param {*} array2 - value
 * @param {*} dontConvert - value
 * @returns {*} result
 */
function compareArrays(array1, array2, dontConvert) {
    var len = Math.min(array1.length, array2.length);
    var lengthDiff = Math.abs(array1.length - array2.length);
    var diffs = 0;
    var i;
    for (i = 0; i < len; i++) {
        if (
            (dontConvert && array1[i] !== array2[i])
            || (!dontConvert && toInt(array1[i]) !== toInt(array2[i]))
        ) {
            diffs++;
        }
    }
    return diffs + lengthDiff;
}

/* utils/extend.js */

/**
 * extend.
 * @param {*} a - value
 * @param {*} b - value
 * @returns {*} result
 */
extend = function (a, b) {
    var aLocal = a;
    var i;
    var ownKeys5 = Object.keys(b);
    var ownIndex5;
    for (ownIndex5 = 0; ownIndex5 < ownKeys5.length; ownIndex5++) {
        i = ownKeys5[ownIndex5];
        if (hasOwnProp(b, i)) {
            aLocal[i] = b[i];
        }
    }

    if (hasOwnProp(b, 'toString')) {
        aLocal.toString = b.toString;
    }

    if (hasOwnProp(b, 'valueOf')) {
        aLocal.valueOf = b.valueOf;
    }

    return aLocal;
};

/* utils/is-calendar-spec.js */

/**
 * isCalendarSpec.
 * @param {*} input - value
 * @returns {*} result
 */
function isCalendarSpec(input) {
    var objectTest = isObject(input) && !isObjectEmpty(input);
    var propertyTest = false;
    var properties = [
        'sameDay',
        'nextDay',
        'lastDay',
        'nextWeek',
        'lastWeek',
        'sameElse'
    ];
    var i;
    var property;

    for (i = 0; i < properties.length; i += 1) {
        property = properties[i];
        propertyTest = propertyTest || hasOwnProp(input, property);
    }

    return objectTest && propertyTest;
}

/* utils/is-moment-input.js */

// type MomentInput = Moment | Date | string | number | (number | string)[] | MomentInputObject | void; // null | undefined
/**
 * isMomentInput.
 * @param {*} input - value
 * @returns {*} result
 */
function isMomentInput(input) {
    return (
        isMoment(input)
        || isDate(input)
        || isString(input)
        || isNumber(input)
        || isNumberOrStringArray(input)
        || isMomentInputObject(input)
        || input === null
        || input === undefined
    );
}

/* moment/clone.js */

/**
 * clone.
 * @returns {*} result
 */
function clone() {
    return new Moment(this);
}

/* moment/start-end-of.js */

var MS_PER_SECOND = 1000;

var MS_PER_MINUTE = 60 * MS_PER_SECOND;

var MS_PER_HOUR = 60 * MS_PER_MINUTE;

var MS_PER_400_YEARS = (365 * 400 + 97) * 24 * MS_PER_HOUR;

// actual modulo - handles negative numbers (for dates before 1970):
/**
 * startOfMod.
 * @param {*} dividend - value
 * @param {*} divisor - value
 * @returns {*} result
 */
function startOfMod(dividend, divisor) {
    return ((dividend % divisor) + divisor) % divisor;
}

/**
 * localStartOfDate.
 * @param {*} y - value
 * @param {*} m - value
 * @param {*} d - value
 * @returns {*} result
 */
function localStartOfDate(y, m, d) {
    // the date constructor remaps years 0-99 to 1900-1999
    if (y < 100 && y >= 0) {
        // preserve leap years using a full 400 year cycle, then reset
        return new Date(y + 400, m, d) - MS_PER_400_YEARS;
    }
    return new Date(y, m, d).valueOf();
}

/**
 * utcStartOfDate.
 * @param {*} y - value
 * @param {*} m - value
 * @param {*} d - value
 * @returns {*} result
 */
function utcStartOfDate(y, m, d) {
    // Date.UTC remaps years 0-99 to 1900-1999
    if (y < 100 && y >= 0) {
        // preserve leap years using a full 400 year cycle, then reset
        return Date.UTC(y + 400, m, d) - MS_PER_400_YEARS;
    }
    return Date.UTC(y, m, d);
}

/**
 * startOf.
 * @param {*} units - value
 * @returns {*} result
 */
function startOf(units) {
    var unitsLocal = units;
    var time; var
        startOfDate;
    unitsLocal = normalizeUnits(unitsLocal);
    if (unitsLocal === undefined || unitsLocal === 'millisecond' || !this.isValid()) {
        return this;
    }

    startOfDate = this[fieldIsUTC] ? utcStartOfDate : localStartOfDate;

    switch (unitsLocal) {
        case 'year':
            time = startOfDate(this.year(), 0, 1);
            break;
        case 'quarter':
            time = startOfDate(
                this.year(),
                this.month() - (this.month() % 3),
                1
            );
            break;
        case 'month':
            time = startOfDate(this.year(), this.month(), 1);
            break;
        case 'week':
            time = startOfDate(
                this.year(),
                this.month(),
                this.date() - this.weekday()
            );
            break;
        case 'isoWeek':
            time = startOfDate(
                this.year(),
                this.month(),
                this.date() - (this.isoWeekday() - 1)
            );
            break;
        case 'day':
        case 'date':
            time = startOfDate(this.year(), this.month(), this.date());
            break;
        case 'hour':
            time = this[fieldD].valueOf();
            time -= startOfMod(
                time + (this[fieldIsUTC] ? 0 : this.utcOffset() * MS_PER_MINUTE),
                MS_PER_HOUR
            );
            break;
        case 'minute':
            time = this[fieldD].valueOf();
            time -= startOfMod(time, MS_PER_MINUTE);
            break;
        case 'second':
            time = this[fieldD].valueOf();
            time -= startOfMod(time, MS_PER_SECOND);
            break;
        default:
            break;
    }

    this[fieldD].setTime(time);
    hooks.updateOffset(this, true);
    return this;
}

/**
 * endOf.
 * @param {*} units - value
 * @returns {*} result
 */
function endOf(units) {
    var unitsLocal = units;
    var time; var
        startOfDate;
    unitsLocal = normalizeUnits(unitsLocal);
    if (unitsLocal === undefined || unitsLocal === 'millisecond' || !this.isValid()) {
        return this;
    }

    startOfDate = this[fieldIsUTC] ? utcStartOfDate : localStartOfDate;

    switch (unitsLocal) {
        case 'year':
            time = startOfDate(this.year() + 1, 0, 1) - 1;
            break;
        case 'quarter':
            time = startOfDate(
                this.year(),
                this.month() - (this.month() % 3) + 3,
                1
            ) - 1;
            break;
        case 'month':
            time = startOfDate(this.year(), this.month() + 1, 1) - 1;
            break;
        case 'week':
            time = startOfDate(
                this.year(),
                this.month(),
                this.date() - this.weekday() + 7
            ) - 1;
            break;
        case 'isoWeek':
            time = startOfDate(
                this.year(),
                this.month(),
                this.date() - (this.isoWeekday() - 1) + 7
            ) - 1;
            break;
        case 'day':
        case 'date':
            time = startOfDate(this.year(), this.month(), this.date() + 1) - 1;
            break;
        case 'hour':
            time = this[fieldD].valueOf();
            time
                += MS_PER_HOUR
                - startOfMod(
                    time + (this[fieldIsUTC] ? 0 : this.utcOffset() * MS_PER_MINUTE),
                    MS_PER_HOUR
                )
                - 1;
            break;
        case 'minute':
            time = this[fieldD].valueOf();
            time += MS_PER_MINUTE - startOfMod(time, MS_PER_MINUTE) - 1;
            break;
        case 'second':
            time = this[fieldD].valueOf();
            time += MS_PER_SECOND - startOfMod(time, MS_PER_SECOND) - 1;
            break;
        default:
            break;
    }

    this[fieldD].setTime(time);
    hooks.updateOffset(this, true);
    return this;
}

/* utils/deprecate.js */

/**
 * warn.
 * @param {*} msg - value
 */
function warn(msg) {
    if (
        hooks.suppressDeprecationWarnings === false
        && warnAvailable()
    ) {
        warnSink('Deprecation warning: ' + msg);
    }
}

/**
 * deprecate.
 * @param {*} msg - value
 * @param {*} fn - value
 * @returns {*} result
 */
function deprecate(msg, fn) {
    var firstTime = true;

    return extend(function () {
        if (hooks.deprecationHandler != null) {
            hooks.deprecationHandler(null, msg);
        }
        if (firstTime) {
            var args = [];
            var arg;
            var i;
            var key;
            var argLen = arguments.length;
            for (i = 0; i < argLen; i++) {
                arg = '';
                if (typeof arguments[i] === 'object') {
                    arg += '\n[' + i + '] ';
                    // for-in on null or undefined enumerates nothing. Object.keys throws.
                    if (arguments[0] != null) {
                        var ownKeys6 = Object.keys(arguments[0]);
                        var ownIndex6;
                        for (ownIndex6 = 0; ownIndex6 < ownKeys6.length; ownIndex6++) {
                            key = ownKeys6[ownIndex6];
                            if (hasOwnProp(arguments[0], key)) {
                                arg += key + ': ' + arguments[0][key] + ', ';
                            }
                        }
                    }
                    arg = arg.slice(0, -2); // Remove trailing comma and space
                } else {
                    arg = arguments[i];
                }
                args.push(arg);
            }
            warn(
                msg
                    + '\nArguments: '
                    + Array.prototype.slice.call(args).join('')
                    + '\n'
                    + new Error().stack
            );
            firstTime = false;
        }
        return fn.apply(this, arguments);
    }, fn);
}

var deprecations = {};

/**
 * deprecateSimple.
 * @param {*} name - value
 * @param {*} msg - value
 */
deprecateSimple = function (name, msg) {
    if (hooks.deprecationHandler != null) {
        hooks.deprecationHandler(name, msg);
    }
    if (!deprecations[name]) {
        warn(msg + '\n' + new Error().stack);
        deprecations[name] = true;
    }
};

/* create/check-overflow.js */

/**
 * checkOverflow.
 * @param {*} m - value
 * @returns {*} result
 */
checkOverflow = function (m) {
    var overflow;
    var a = m[fieldA];

    if (a && getParsingFlags(m).overflow === -2) {
        overflow = (function () {
            if (a[MONTH] < 0 || a[MONTH] > 11) {
                return (MONTH);
            }
            return ((function () {
                if (a[DATE] < 1 || a[DATE] > daysInMonth(a[YEAR], a[MONTH])) {
                    return (DATE);
                }
                return ((function () {
                    if (a[HOUR] < 0
                      || a[HOUR] > 24
                      || (a[HOUR] === 24
                          && (a[MINUTE] !== 0
                              || a[SECOND] !== 0
                              || a[MILLISECOND] !== 0))) {
                        return (HOUR);
                    }
                    return ((function () {
                        if (a[MINUTE] < 0 || a[MINUTE] > 59) {
                            return (MINUTE);
                        }
                        return ((function () {
                            if (a[SECOND] < 0 || a[SECOND] > 59) {
                                return (SECOND);
                            }
                            return (a[MILLISECOND] < 0 || a[MILLISECOND] > 999
                                ? MILLISECOND
                                : -1);
                        }.call(this)));
                    }.call(this)));
                }.call(this)));
            }.call(this)));
        }.call(this));

        if (
            getParsingFlags(m)[fieldOverflowDayOfYear]
            && (overflow < YEAR || overflow > DATE)
        ) {
            overflow = DATE;
        }
        if (getParsingFlags(m)[fieldOverflowWeeks] && overflow === -1) {
            overflow = WEEK;
        }
        if (getParsingFlags(m)[fieldOverflowWeekday] && overflow === -1) {
            overflow = WEEKDAY;
        }

        getParsingFlags(m).overflow = overflow;
    }

    return m;
};

/* create/from-anything.js */

/**
 * createFromConfig.
 * @param {*} config - value
 * @returns {*} result
 */
function createFromConfig(config) {
    var res = new Moment(checkOverflow(prepareConfig(config)));
    if (res[fieldNextDay]) {
        // Adding is smart enough around DST
        res.add(1, 'd');
        res[fieldNextDay] = undefined;
    }

    return res;
}

/**
 * createLocalOrUTC.
 * @param {*} input - value
 * @param {*} formatInner - value
 * @param {*} localeInner - value
 * @param {*} strict - value
 * @param {*} isUTC - value
 * @returns {*} result
 */
function createLocalOrUTC(input, formatInner, localeInner, strict, isUTC) {
    var inputLocal = input;
    var formatLocal = formatInner;
    var localeLocal = localeInner;
    var strictLocal = strict;
    var c = {};

    if (formatLocal === true || formatLocal === false) {
        strictLocal = formatLocal;
        formatLocal = undefined;
    }

    if (localeLocal === true || localeLocal === false) {
        strictLocal = localeLocal;
        localeLocal = undefined;
    }

    if (
        (isObject(inputLocal) && isObjectEmpty(inputLocal))
        || (isArray(inputLocal) && inputLocal.length === 0)
    ) {
        inputLocal = undefined;
    }
    // object construction must be done this way.
    // https://github.com/moment/moment/issues/1423
    c[fieldIsAMomentObject] = true;
    c[fieldUseUTC] = c[fieldIsUTC] = isUTC;
    c[fieldL] = localeLocal;
    c[fieldI] = inputLocal;
    c[fieldF] = formatLocal;
    c[fieldStrict] = strictLocal;

    return createFromConfig(c);
}

/* create/local.js */

/**
 * createLocal.
 * @param {*} input - value
 * @param {*} formatInner - value
 * @param {*} localeInner - value
 * @param {*} strict - value
 * @returns {*} result
 */
function createLocal(input, formatInner, localeInner, strict) {
    return createLocalOrUTC(input, formatInner, localeInner, strict, false);
}

/* create/utc.js */

/**
 * createUTC.
 * @param {*} input - value
 * @param {*} formatInner - value
 * @param {*} localeInner - value
 * @param {*} strict - value
 * @returns {*} result
 */
createUTC = function (input, formatInner, localeInner, strict) {
    return createLocalOrUTC(input, formatInner, localeInner, strict, true).utc();
};

/* create/valid.js */

/* moment/compare.js */

/**
 * isAfter.
 * @param {*} input - value
 * @param {*} units - value
 * @returns {*} result
 */
function isAfter(input, units) {
    var unitsLocal = units;
    var localInput = isMoment(input) ? input : createLocal(input);
    if (!(this.isValid() && localInput.isValid())) {
        return false;
    }
    unitsLocal = normalizeUnits(unitsLocal) || 'millisecond';
    if (unitsLocal === 'millisecond') {
        return this.valueOf() > localInput.valueOf();
    }
    return localInput.valueOf() < this.clone().startOf(unitsLocal).valueOf();
}

/**
 * isBefore.
 * @param {*} input - value
 * @param {*} units - value
 * @returns {*} result
 */
function isBefore(input, units) {
    var unitsLocal = units;
    var localInput = isMoment(input) ? input : createLocal(input);
    if (!(this.isValid() && localInput.isValid())) {
        return false;
    }
    unitsLocal = normalizeUnits(unitsLocal) || 'millisecond';
    if (unitsLocal === 'millisecond') {
        return this.valueOf() < localInput.valueOf();
    }
    return this.clone().endOf(unitsLocal).valueOf() < localInput.valueOf();
}

/**
 * isBetween.
 * @param {*} from - value
 * @param {*} to - value
 * @param {*} units - value
 * @param {*} inclusivity - value
 * @returns {*} result
 */
function isBetween(from, to, units, inclusivity) {
    var inclusivityLocal = inclusivity;
    var localFrom = isMoment(from) ? from : createLocal(from);
    var localTo = isMoment(to) ? to : createLocal(to);
    if (!(this.isValid() && localFrom.isValid() && localTo.isValid())) {
        return false;
    }
    inclusivityLocal = inclusivityLocal || '()';
    return (
        (inclusivityLocal[0] === '('
            ? this.isAfter(localFrom, units)
            : !this.isBefore(localFrom, units))
        && (inclusivityLocal[1] === ')'
            ? this.isBefore(localTo, units)
            : !this.isAfter(localTo, units))
    );
}

/**
 * isSame.
 * @param {*} input - value
 * @param {*} units - value
 * @returns {*} result
 */
function isSame(input, units) {
    var unitsLocal = units;
    var localInput = isMoment(input) ? input : createLocal(input);
    var inputMs;
    if (!(this.isValid() && localInput.isValid())) {
        return false;
    }
    unitsLocal = normalizeUnits(unitsLocal) || 'millisecond';
    if (unitsLocal === 'millisecond') {
        return this.valueOf() === localInput.valueOf();
    }
    inputMs = localInput.valueOf();
    return (
        this.clone().startOf(unitsLocal).valueOf() <= inputMs
            && inputMs <= this.clone().endOf(unitsLocal).valueOf()
    );
}

/**
 * isSameOrAfter.
 * @param {*} input - value
 * @param {*} units - value
 * @returns {*} result
 */
function isSameOrAfter(input, units) {
    return this.isSame(input, units) || this.isAfter(input, units);
}

/**
 * isSameOrBefore.
 * @param {*} input - value
 * @param {*} units - value
 * @returns {*} result
 */
function isSameOrBefore(input, units) {
    return this.isSame(input, units) || this.isBefore(input, units);
}

/* moment/min-max.js */

var prototypeMin = deprecate(
    'moment().min is deprecated, use moment.max instead. http://momentjs.com/guides/#/warnings/min-max/',
    function () {
        var other = createLocal.apply(null, arguments);
        if (this.isValid() && other.isValid()) {
            return other < this ? this : other;
        }
        return createInvalid();
    }
);

var prototypeMax = deprecate(
    'moment().max is deprecated, use moment.min instead. http://momentjs.com/guides/#/warnings/min-max/',
    function () {
        var other = createLocal.apply(null, arguments);
        if (this.isValid() && other.isValid()) {
            return other > this ? this : other;
        }
        return createInvalid();
    }
);

// Pick a moment m from moments so that m[fn](other) is true for all
// other. This relies on the function fn to be transitive.
//
// moments should either be an array of moment objects or an array, whose
// first element is an array of moment objects.
/**
 * pickBy.
 * @param {*} fn - value
 * @param {*} moments - value
 * @returns {*} result
 */
function pickBy(fn, moments) {
    var momentsLocal = moments;
    var res; var
        i;
    if (momentsLocal.length === 1 && isArray(momentsLocal[0])) {
        momentsLocal = momentsLocal[0];
    }
    if (!momentsLocal.length) {
        return createLocal();
    }
    for (i = 0; i < momentsLocal.length; ++i) {
        if (isMoment(momentsLocal[i])) {
            res = momentsLocal[i];
            break;
        }
    }
    if (!res) {
        return createInvalid();
    }
    for (++i; i < momentsLocal.length; ++i) {
        if (
            isMoment(momentsLocal[i])
            && (!momentsLocal[i].isValid() || momentsLocal[i][fn](res))
        ) {
            res = momentsLocal[i];
        }
    }
    return res;
}

// TODO: Use [].sort instead?
/**
 * min.
 * @returns {*} result
 */
function min() {
    var args = [].slice.call(arguments, 0);

    return pickBy('isBefore', args);
}

/**
 * max.
 * @returns {*} result
 */
function max() {
    var args = [].slice.call(arguments, 0);

    return pickBy('isAfter', args);
}

/* moment/valid.js */

/**
 * momentIsValid.
 * @returns {*} result
 */
function momentIsValid() {
    return configIsValid(this);
}

/**
 * parsingFlags.
 * @returns {*} result
 */
function parsingFlags() {
    return extend({}, getParsingFlags(this));
}

/**
 * invalidAt.
 * @returns {*} result
 */
function invalidAt() {
    return getParsingFlags(this).overflow;
}

/* create/from-array.js */

/**
 * currentDateArray.
 * @param {*} config - value
 * @param {*} nowInner - value
 * @param {*} forWeek - value
 * @returns {*} result
 */
currentDateArray = function (config, nowInner, forWeek) {
    var configLocal = config;
    var hadWeekContext = Object.prototype.hasOwnProperty.call(
        configLocal,
        '_isDefaultDatePartsForWeek'
    );
    var weekContext = configLocal[fieldIsDefaultDatePartsForWeek];

    // hooks is actually the exported moment object
    configLocal[fieldIsDefaultDatePartsForWeek] = !!forWeek;
    try {
        return hooks[fieldGetDefaultDateParts](configLocal, nowInner, forWeek);
    } finally {
        if (hadWeekContext) {
            configLocal[fieldIsDefaultDatePartsForWeek] = weekContext;
        } else {
            delete configLocal[fieldIsDefaultDatePartsForWeek];
        }
    }
};

/**
 * currentDateNow.
 * @param {*} config - value
 * @returns {*} result
 */
currentDateNow = function (config) {
    var nowInner = config[fieldDefaultDatePartsNow];

    if (!nowInner) {
        return hooks.now();
    }
    if (!nowInner.hasValue) {
        nowInner.value = hooks.now();
        nowInner.hasValue = true;
    }
    return nowInner.value;
};

// Internal hook for extensions that supply omitted calendar fields.
/**
 * getDefaultDateParts.
 * @param {*} config - value
 * @param {*} nowInner - value
 * @param {*} forWeek - value
 * @returns {*} result
 */
function getDefaultDateParts(config, nowInner, forWeek) {
    var useWeekDefaults = forWeek || config[fieldIsDefaultDatePartsForWeek];
    var nowValue = useWeekDefaults ? createLocal(nowInner) : new Date(nowInner);
    if (useWeekDefaults) {
        return [nowValue.year(), nowValue.month(), nowValue.date()];
    }
    if (config[fieldUseUTC]) {
        return [
            nowValue.getUTCFullYear(),
            nowValue.getUTCMonth(),
            nowValue.getUTCDate()
        ];
    }
    return [nowValue.getFullYear(), nowValue.getMonth(), nowValue.getDate()];
}

// convert an array to a date.
// the array should mirror the parameters below
// note: all values past the year are optional and will default to the lowest possible value.
// [year, month, day , hour, minute, second, millisecond]

/* create/from-object.js */

/* create/from-string.js */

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

var obsOffsets = {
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

// date from iso format

/**
 * extractFromRFC2822Strings.
 * @param {*} yearStr - value
 * @param {*} monthStr - value
 * @param {*} dayStr - value
 * @param {*} hourStr - value
 * @param {*} minuteStr - value
 * @param {*} secondStr - value
 * @returns {*} result
 */
extractFromRFC2822Strings = function (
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
};

/**
 * preprocessRFC2822.
 * @param {*} s - value
 * @returns {*} result
 */
preprocessRFC2822 = function (s) {
    // Remove comments and folding whitespace and replace multiple-spaces with a single space
    return s
        .replace(/\([^()]*\)|[\n\t]/g, ' ')
        .replace(/(\s\s+)/g, ' ')
        .replace(/^\s\s*/, '')
        .replace(/\s\s*$/, '');
};

/**
 * checkWeekday.
 * @param {*} weekdayStr - value
 * @param {*} parsedInput - value
 * @param {*} config - value
 * @returns {*} result
 */
checkWeekday = function (weekdayStr, parsedInput, config) {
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
            configLocal[fieldIsValid] = false;
            return false;
        }
    }
    return true;
};

/**
 * calculateOffset.
 * @param {*} obsOffset - value
 * @param {*} militaryOffset - value
 * @param {*} numOffset - value
 * @returns {*} result
 */
calculateOffset = function (obsOffset, militaryOffset, numOffset) {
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
};

/* locale/lists.js */

/**
 * listGet.
 * @param {*} formatInner - value
 * @param {*} index - value
 * @param {*} field - value
 * @param {*} setter - value
 * @returns {*} result
 */
function listGet(formatInner, index, field, setter) {
    var localeInner = getLocale();
    var utc = createUTC().set(setter, index);
    return localeInner[field](utc, formatInner);
}

/**
 * listMonthsImpl.
 * @param {*} formatInner - value
 * @param {*} index - value
 * @param {*} field - value
 * @returns {*} result
 */
function listMonthsImpl(formatInner, index, field) {
    var formatLocal = formatInner;
    var indexLocal = index;
    if (isNumber(formatLocal)) {
        indexLocal = formatLocal;
        formatLocal = undefined;
    }

    formatLocal = formatLocal || '';

    if (indexLocal != null) {
        return listGet(formatLocal, indexLocal, field, 'month');
    }

    var i;
    var out = [];
    for (i = 0; i < 12; i++) {
        out[i] = listGet(formatLocal, i, field, 'month');
    }
    return out;
}

// ()
// (5)
// (fmt, 5)
// (fmt)
// (true)
// (true, 5)
// (true, fmt, 5)
// (true, fmt)
/**
 * listWeekdaysImpl.
 * @param {*} localeSorted - value
 * @param {*} formatInner - value
 * @param {*} index - value
 * @param {*} field - value
 * @returns {*} result
 */
function listWeekdaysImpl(localeSorted, formatInner, index, field) {
    var localeSortedLocal = localeSorted;
    var formatLocal = formatInner;
    var indexLocal = index;
    if (typeof localeSortedLocal === 'boolean') {
        if (isNumber(formatLocal)) {
            indexLocal = formatLocal;
            formatLocal = undefined;
        }

        formatLocal = formatLocal || '';
    } else {
        formatLocal = localeSortedLocal;
        indexLocal = formatLocal;
        localeSortedLocal = false;

        if (isNumber(formatLocal)) {
            indexLocal = formatLocal;
            formatLocal = undefined;
        }

        formatLocal = formatLocal || '';
    }

    var localeInner = getLocale();
    var shift = localeSortedLocal ? localeInner[fieldWeek].dow : 0;
    var i;
    var out = [];

    if (indexLocal != null) {
        return listGet(formatLocal, (indexLocal + shift) % 7, field, 'day');
    }

    for (i = 0; i < 7; i++) {
        out[i] = listGet(formatLocal, (i + shift) % 7, field, 'day');
    }
    return out;
}

/**
 * listMonths.
 * @param {*} formatInner - value
 * @param {*} index - value
 * @returns {*} result
 */
function listMonths(formatInner, index) {
    return listMonthsImpl(formatInner, index, 'months');
}

/**
 * listMonthsShort.
 * @param {*} formatInner - value
 * @param {*} index - value
 * @returns {*} result
 */
function listMonthsShort(formatInner, index) {
    return listMonthsImpl(formatInner, index, 'monthsShort');
}

/**
 * listWeekdays.
 * @param {*} localeSorted - value
 * @param {*} formatInner - value
 * @param {*} index - value
 * @returns {*} result
 */
function listWeekdays(localeSorted, formatInner, index) {
    return listWeekdaysImpl(localeSorted, formatInner, index, 'weekdays');
}

/**
 * listWeekdaysShort.
 * @param {*} localeSorted - value
 * @param {*} formatInner - value
 * @param {*} index - value
 * @returns {*} result
 */
function listWeekdaysShort(localeSorted, formatInner, index) {
    return listWeekdaysImpl(localeSorted, formatInner, index, 'weekdaysShort');
}

/**
 * listWeekdaysMin.
 * @param {*} localeSorted - value
 * @param {*} formatInner - value
 * @param {*} index - value
 * @returns {*} result
 */
function listWeekdaysMin(localeSorted, formatInner, index) {
    return listWeekdaysImpl(localeSorted, formatInner, index, 'weekdaysMin');
}

/* locale/locales.js */

// internal storage for locale config files
locales = {};

localeFamilies = {};

/**
 * commonPrefix.
 * @param {*} arr1 - value
 * @param {*} arr2 - value
 * @returns {*} result
 */
function commonPrefix(arr1, arr2) {
    var i;
    var minl = Math.min(arr1.length, arr2.length);
    for (i = 0; i < minl; i += 1) {
        if (arr1[i] !== arr2[i]) {
            return i;
        }
    }
    return minl;
}

/**
 * normalizeLocale.
 * @param {*} key - value
 * @returns {*} result
 */
normalizeLocale = function (key) {
    return key ? key.toLowerCase().replace('_', '-') : key;
};

// pick the locale from the array
// try ['en-au', 'en-gb'] as 'en-au', 'en-gb', 'en', as in move through the list trying each
// substring from most specific to least, but move to the next array item if it's a more specific variant than the current root
/**
 * chooseLocale.
 * @param {*} names - value
 * @returns {*} result
 */
chooseLocale = function (names) {
    var i = 0;
    var j;
    var next;
    var localeInner;
    var split;

    while (i < names.length) {
        split = normalizeLocale(names[i]).split('-');
        j = split.length;
        next = normalizeLocale(names[i + 1]);
        next = next ? next.split('-') : null;
        while (j > 0) {
            localeInner = loadLocale(split.slice(0, j).join('-'));
            if (localeInner) {
                return localeInner;
            }
            if (
                next
                && next.length >= j
                && commonPrefix(split, next) >= j - 1
            ) {
                // the next array item is better than a shallower substring of this one
                break;
            }
            j--;
        }
        i++;
    }
    return globalLocale;
};

/**
 * isLocaleNameSane.
 * @param {*} name - value
 * @returns {*} result
 */
isLocaleNameSane = function (name) {
    // Only canonical locale module names are safe to append to the require path.
    return typeof name === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name);
};

// This function will load locale and then set the global locale.  If
// no arguments are passed in, it will simply return the current global
// locale key.

/**
 * updateLocale.
 * @param {*} name - value
 * @param {*} config - value
 * @returns {*} result
 */
function updateLocale(name, config) {
    var nameLocal = name;
    var configLocal = config;
    var localeInner;
    var tmpLocale = loadLocale(nameLocal);
    var parentConfig = baseConfig;

    if (tmpLocale != null) {
        nameLocal = tmpLocale[fieldAbbr];
    }

    if (configLocal != null) {
        if (locales[nameLocal] != null && locales[nameLocal].parentLocale != null) {
            // Update existing child locale in-place to avoid memory-leaks
            locales[nameLocal].set(mergeConfigs(locales[nameLocal][fieldConfig], configLocal));
        } else {
            // MERGE
            if (tmpLocale != null) {
                parentConfig = tmpLocale[fieldConfig];
            }
            configLocal = mergeConfigs(parentConfig, configLocal);
            if (tmpLocale == null) {
                // updateLocale is called for creating a new locale
                // Set abbr so it will have a name (getters return
                // undefined otherwise).
                configLocal.abbr = nameLocal;
            }
            localeInner = new Locale(configLocal);
            localeInner.parentLocale = locales[nameLocal];
            locales[nameLocal] = localeInner;
        }

        // backwards compat for now: also set the locale
        getSetGlobalLocale(nameLocal);
    } else if (locales[nameLocal] != null && locales[nameLocal].parentLocale != null) {
        // pass null for config to unupdate, useful for tests
        locales[nameLocal] = locales[nameLocal].parentLocale;
        if (nameLocal === getSetGlobalLocale()) {
            getSetGlobalLocale(nameLocal);
        }
    } else if (locales[nameLocal] != null) {
        delete locales[nameLocal];
    }
    return locales[nameLocal];
}

// returns locale data

/**
 * listLocales.
 * @returns {*} result
 */
function listLocales() {
    return keys(locales);
}

/* moment/locale.js */

// If passed a locale key, it will set the locale for this
// instance.  Otherwise, it will return the locale configuration
// variables for this instance.
/**
 * locale.
 * @param {*} key - value
 * @returns {*} result
 */
function locale(key) {
    var newLocaleData;

    if (key === undefined) {
        return this[fieldLocale][fieldAbbr];
    }
    newLocaleData = getLocale(key);
    if (newLocaleData != null) {
        this[fieldLocale] = newLocaleData;
    }
    return this;
}

var lang = deprecate(
    'moment().lang() is deprecated. Instead, use moment().localeData() to get the language configuration. Use moment().locale() to change languages.',
    function (key) {
        if (key === undefined) {
            return this.localeData();
        }
        return this.locale(key);
    }
);

/**
 * localeData.
 * @returns {*} result
 */
function localeData() {
    return this[fieldLocale];
}

/* locale/prototype.js */

var localeProto = Locale.prototype;

/* locale/set.js */

/* moment/add-subtract.js */
/**
 * createAdder.
 * @param {*} direction - value
 * @param {*} name - value
 * @returns {*} result
 */
function createAdder(direction, name) {
    return function (val, period) {
        var valLocal = val;
        var periodLocal = period;
        var tmp;
        if (periodLocal !== null && !isNaN(+periodLocal)) {
            deprecateSimple(
                name,
                'moment().' + name + '(period, number) is deprecated. Please use moment().' + name + '(number, period). See http://momentjs.com/guides/#/warnings/add-inverted-param/ for more info.'
            );
            tmp = valLocal;
            valLocal = periodLocal;
            periodLocal = tmp;
        }
        addSubtract(this, durationForAdd(valLocal, periodLocal), direction);
        return this;
    };
}

var add = createAdder(1, 'add');

var subtract = createAdder(-1, 'subtract');

/* units/offset.js */

// FORMATTING

/**
 * offset.
 * @param {*} tokenInner - value
 * @param {*} separator - value
 */
function offset(tokenInner, separator) {
    addFormatToken(tokenInner, 0, 0, function () {
        var offsetInner = this.utcOffset();
        var sign = '+';
        if (offsetInner < 0) {
            offsetInner = -offsetInner;
            sign = '-';
        }
        return (
            sign
            + zeroFill(~~(offsetInner / 60), 2)
            + separator
            + zeroFill(~~offsetInner % 60, 2)
        );
    });
}

// HELPERS

// timezone chunker
// '+10:00' > ['10',  '00']
// '-1530'  > ['-15', '30']
chunkOffset = /([+-]|\d\d)/gi;

// Return a moment from input, that is local/utc/zone equivalent to model.
/**
 * cloneWithOffset.
 * @param {*} input - value
 * @param {*} model - value
 * @returns {*} result
 */
function cloneWithOffset(input, model) {
    var res; var
        diffInner;
    if (model[fieldIsUTC]) {
        res = model.clone();
        diffInner = (isMoment(input) || isDate(input)
            ? input.valueOf()
            : createLocal(input).valueOf()) - res.valueOf();
        // Use low-level api, because this fn is low-level api.
        res[fieldD].setTime(res[fieldD].valueOf() + diffInner);
        hooks.updateOffset(res, false);
        return res;
    }
    return createLocal(input).local();
}

/**
 * getDateOffset.
 * @param {*} m - value
 * @returns {*} result
 */
function getDateOffset(m) {
    // On Firefox.24 Date#getTimezoneOffset returns a floating point.
    // https://github.com/moment/moment/pull/1871
    return -Math.round(m[fieldD].getTimezoneOffset());
}

// MOMENTS

// keepLocalTime = true means only change the timezone, without
// affecting the local hour. So 5:31:26 +0300 --[utcOffset(2, true)]-->
// 5:31:26 +0200 It is possible that 5:31:26 doesn't exist with offset
// +0200, so we adjust the time as needed, to be valid.
//
// Keeping the time actually adds/subtracts (one hour)
// from the actual represented time. That is why we call updateOffset
// a second time. In case it wants us to change the offset again
// _changeInProgress == true case, then we have to adjust, because
// there is no such time in the given timezone.
/**
 * getSetOffset.
 * @param {*} input - value
 * @param {*} keepLocalTime - value
 * @param {*} keepMinutes - value
 * @returns {*} result
 */
function getSetOffset(input, keepLocalTime, keepMinutes) {
    var inputLocal = input;
    var offsetInner = this[fieldOffset] || 0;
    var localAdjust;
    if (!this.isValid()) {
        return inputLocal != null ? this : NaN;
    }
    if (inputLocal != null) {
        if (typeof inputLocal === 'string') {
            inputLocal = offsetFromString(matchShortOffset, inputLocal);
            if (inputLocal === null) {
                return this;
            }
        } else if (Math.abs(inputLocal) < 16 && !keepMinutes) {
            inputLocal *= 60;
        }
        if (!this[fieldIsUTC] && keepLocalTime) {
            localAdjust = getDateOffset(this);
        }
        this[fieldOffset] = inputLocal;
        this[fieldIsUTC] = true;
        if (localAdjust != null) {
            this.add(localAdjust, 'm');
        }
        if (offsetInner !== inputLocal) {
            if (!keepLocalTime || this[fieldChangeInProgress]) {
                shiftMinutes(this, inputLocal - offsetInner);
            } else if (!this[fieldChangeInProgress]) {
                this[fieldChangeInProgress] = true;
                hooks.updateOffset(this, true);
                this[fieldChangeInProgress] = null;
            }
        }
        return this;
    }
    return this[fieldIsUTC] ? offsetInner : getDateOffset(this);
}

/**
 * getSetZone.
 * @param {*} input - value
 * @param {*} keepLocalTime - value
 * @returns {*} result
 */
function getSetZone(input, keepLocalTime) {
    var inputLocal = input;
    if (inputLocal != null) {
        if (typeof inputLocal !== 'string') {
            inputLocal = -inputLocal;
        }

        this.utcOffset(inputLocal, keepLocalTime);

        return this;
    }
    return -this.utcOffset();
}

/**
 * setOffsetToUTC.
 * @param {*} keepLocalTime - value
 * @returns {*} result
 */
function setOffsetToUTC(keepLocalTime) {
    return this.utcOffset(0, keepLocalTime);
}

/**
 * setOffsetToLocal.
 * @param {*} keepLocalTime - value
 * @returns {*} result
 */
function setOffsetToLocal(keepLocalTime) {
    if (this[fieldIsUTC]) {
        this.utcOffset(0, keepLocalTime);
        this[fieldIsUTC] = false;

        if (keepLocalTime) {
            this.subtract(getDateOffset(this), 'm');
        }
    }
    return this;
}

/**
 * setOffsetToParsedOffset.
 * @returns {*} result
 */
function setOffsetToParsedOffset() {
    if (this[fieldTzm] != null) {
        this.utcOffset(this[fieldTzm], false, true);
    } else if (typeof this[fieldI] === 'string') {
        var tZone = offsetFromString(matchOffset, this[fieldI]);
        if (tZone != null) {
            this.utcOffset(tZone);
        } else {
            this.utcOffset(0, true);
        }
    }
    return this;
}

/**
 * hasAlignedHourOffset.
 * @param {*} input - value
 * @returns {*} result
 */
function hasAlignedHourOffset(input) {
    var inputLocal = input;
    if (!this.isValid()) {
        return false;
    }
    inputLocal = inputLocal ? createLocal(inputLocal).utcOffset() : 0;

    return (this.utcOffset() - inputLocal) % 60 === 0;
}

/**
 * isDaylightSavingTime.
 * @returns {*} result
 */
function isDaylightSavingTime() {
    return (
        this.utcOffset() > this.clone().month(0).utcOffset()
        || this.utcOffset() > this.clone().month(5).utcOffset()
    );
}

/**
 * isDaylightSavingTimeShifted.
 * @returns {*} result
 */
function isDaylightSavingTimeShifted() {
    if (!isUndefined(this[fieldIsDSTShifted])) {
        return this[fieldIsDSTShifted];
    }

    var c = {};
    var other;

    copyConfig(c, this);
    c = prepareConfig(c);

    if (c[fieldA]) {
        other = c[fieldIsUTC] ? createUTC(c[fieldA]) : createLocal(c[fieldA]);
        this[fieldIsDSTShifted] = this.isValid() && compareArrays(c[fieldA], other.toArray()) > 0;
    } else {
        this[fieldIsDSTShifted] = false;
    }

    return this[fieldIsDSTShifted];
}

/**
 * isLocal.
 * @returns {*} result
 */
function isLocal() {
    return this.isValid() ? !this[fieldIsUTC] : false;
}

/**
 * isUtcOffset.
 * @returns {*} result
 */
function isUtcOffset() {
    return this.isValid() ? this[fieldIsUTC] : false;
}

/**
 * isUtc.
 * @returns {*} result
 */
function isUtc() {
    return this.isValid() ? this[fieldIsUTC] && this[fieldOffset] === 0 : false;
}

/* moment/diff.js */

/**
 * diff.
 * @param {*} input - value
 * @param {*} units - value
 * @param {*} asFloat - value
 * @returns {*} result
 */
function diff(input, units, asFloat) {
    var unitsLocal = units;
    var that; var zoneDelta; var
        output;

    if (!this.isValid()) {
        return NaN;
    }

    that = cloneWithOffset(input, this);

    if (!that.isValid()) {
        return NaN;
    }

    zoneDelta = (that.utcOffset() - this.utcOffset()) * 6e4;

    unitsLocal = normalizeUnits(unitsLocal);

    switch (unitsLocal) {
        case 'year':
            output = monthDiff(this, that) / 12;
            break;
        case 'month':
            output = monthDiff(this, that);
            break;
        case 'quarter':
            output = monthDiff(this, that) / 3;
            break;
        case 'second':
            output = (this - that) / 1e3;
            break; // 1000
        case 'minute':
            output = (this - that) / 6e4;
            break; // 1000 * 60
        case 'hour':
            output = (this - that) / 36e5;
            break; // 1000 * 60 * 60
        case 'day':
            output = (this - that - zoneDelta) / 864e5;
            break; // 1000 * 60 * 60 * 24, negate dst
        case 'week':
            output = (this - that - zoneDelta) / 6048e5;
            break; // 1000 * 60 * 60 * 24 * 7, negate dst
        default:
            output = this - that;
    }

    return asFloat ? output : absFloor(output);
}

/* moment/get-set.js */

/**
 * makeGetSet.
 * @param {*} unit - value
 * @param {*} keepTime - value
 * @returns {*} result
 */
function makeGetSet(unit, keepTime) {
    return function (value) {
        if (value != null) {
            set(this, unit, value);
            hooks.updateOffset(this, keepTime);
            return this;
        }
        return get(this, unit);
    };
}

// MOMENTS

/**
 * stringGet.
 * @param {*} units - value
 * @returns {*} result
 */
function stringGet(units) {
    var unitsLocal = units;
    unitsLocal = normalizeUnits(unitsLocal);
    if (isFunction(this[unitsLocal])) {
        return this[unitsLocal]();
    }
    return this;
}

/**
 * stringSet.
 * @param {*} units - value
 * @param {*} value - value
 * @returns {*} result
 */
function stringSet(units, value) {
    var unitsLocal = units;
    if (typeof unitsLocal === 'object') {
        unitsLocal = normalizeObjectUnits(unitsLocal);
        var prioritized = getPrioritizedUnits(unitsLocal);
        var i;
        var prioritizedLen = prioritized.length;
        for (i = 0; i < prioritizedLen; i++) {
            this[prioritized[i].unit](unitsLocal[prioritized[i].unit]);
        }
    } else {
        unitsLocal = normalizeUnits(unitsLocal);
        if (isFunction(this[unitsLocal])) {
            return this[unitsLocal](value);
        }
    }
    return this;
}

// MOMENTS

var getSetDayOfMonth = makeGetSet('Date', true);

/* units/hour.js */

// FORMATTING

/**
 * hFormat.
 * @returns {*} result
 */
function hFormat() {
    return this.hours() % 12 || 12;
}

/**
 * kFormat.
 * @returns {*} result
 */
function kFormat() {
    return this.hours() || 24;
}

/**
 * meridiem.
 * @param {*} tokenInner - value
 * @param {*} lowercase - value
 */
function meridiem(tokenInner, lowercase) {
    addFormatToken(tokenInner, 0, 0, function () {
        return this.localeData().meridiem(
            this.hours(),
            this.minutes(),
            lowercase
        );
    });
}

// PARSING

/**
 * matchMeridiem.
 * @param {*} isStrict - value
 * @param {*} localeInner - value
 * @returns {*} result
 */
function matchMeridiem(isStrict, localeInner) {
    return localeInner[fieldMeridiemParse];
}

// LOCALES

var defaultLocaleMeridiemParse = /[ap]\.?m?\.?/i;

// Setting the hour should keep the time, because the user explicitly
// specified which hour they want. So trying to maintain the same hour (in
// a new timezone) makes sense. Adding/subtracting hours does not follow
// this rule.
var getSetHour = makeGetSet('Hours', true);

var token;

var
    getSetMillisecond;

/**
 * parseMs.
 * @param {*} input - value
 * @param {*} array - value
 */
function parseMs(input, array) {
    var arrayLocal = array;
    arrayLocal[MILLISECOND] = toInt(('0.' + input) * 1000);
}

// MOMENTS

var getSetMinute = makeGetSet('Minutes', false);

// LOCALES

var defaultLocaleMonths = 'January_February_March_April_May_June_July_August_September_October_November_December'.split(
    '_'
);

MONTHS_IN_FORMAT = /D[oD]?(\[[^[]*]|\s)+MMMM?/;

defaultMonthsShortRegex = matchWord;

defaultMonthsRegex = matchWord;

monthsParseProperties = [
    'monthsParse',
    'longMonthsParse',
    'shortMonthsParse',
    'monthsRegex',
    'monthsShortRegex',
    'monthsStrictRegex',
    'monthsShortStrictRegex'
];

/**
*
*
*
 * handleStrictParse.
 * @param {*} monthName - value
 * @param {*} formatInner - value
 * @param {*} strict - value
 * @returns {*} result
 */
handleStrictParse = function (monthName, formatInner, strict) {
    var i;
    var ii;
    var mom;
    var llc = monthName.toLocaleLowerCase();
    if (!this[fieldMonthsParse]) {
        // this is not used
        this[fieldMonthsParse] = [];
        this[fieldLongMonthsParse] = [];
        this[fieldShortMonthsParse] = [];
        for (i = 0; i < 12; ++i) {
            mom = createUTC([2000, i]);
            this[fieldShortMonthsParse][i] = this.monthsShort(
                mom,
                ''
            ).toLocaleLowerCase();
            this[fieldLongMonthsParse][i] = this.months(mom, '').toLocaleLowerCase();
        }
    }

    if (strict) {
        if (formatInner === 'MMM') {
            ii = indexOf.call(this[fieldShortMonthsParse], llc);
            return ii !== -1 ? ii : null;
        }
        ii = indexOf.call(this[fieldLongMonthsParse], llc);
        return ii !== -1 ? ii : null;
    }
    if (formatInner === 'MMM') {
        ii = indexOf.call(this[fieldShortMonthsParse], llc);
        if (ii !== -1) {
            return ii;
        }
        ii = indexOf.call(this[fieldLongMonthsParse], llc);
        return ii !== -1 ? ii : null;
    }
    ii = indexOf.call(this[fieldLongMonthsParse], llc);
    if (ii !== -1) {
        return ii;
    }
    ii = indexOf.call(this[fieldShortMonthsParse], llc);
    return ii !== -1 ? ii : null;
};

/* MOMENTS */

/**
 * getSetMonth.
 * @param {*} value - value
 * @returns {*} result
 */
function getSetMonth(value) {
    if (value != null) {
        setMonth(this, value);
        hooks.updateOffset(this, true);
        return this;
    }
    return get(this, 'Month');
}

/**
 * getDaysInMonth.
 * @returns {*} result
 */
function getDaysInMonth() {
    return daysInMonth(this.year(), this.month());
}

// MOMENTS

var getSetSecond = makeGetSet('Seconds', false);

// MOMENTS

var getSetYear = makeGetSet('FullYear', true);

/**
 * getIsLeapYear.
 * @returns {*} result
 */
function getIsLeapYear() {
    return isLeapYear(this.year());
}

/* moment/prototype.js */

var proto = Moment.prototype;

/* moment/moment.js */

/**
 * createUnix.
 * @param {*} input - value
 * @returns {*} result
 */
function createUnix(input) {
    return createLocal(input * 1000);
}

/**
 * createInZone.
 * @returns {*} result
 */
function createInZone() {
    return createLocal.apply(null, arguments).parseZone();
}

/**
 * Create a duration, loading the duration bundle on first use.
 * @returns {Object} duration
 */
function duration() {
    return loadDuration().createDuration.apply(null, arguments);
}

/**
 * Whether a value is a duration.
 * @param {*} obj - candidate
 * @returns {boolean} true for a duration
 */
function isDuration(obj) {
    if (!durationModule) {
        return false;
    }
    return durationModule.isDuration(obj);
}

/**
 * Read or set relative-time rounding.
 * @returns {*} rounding function
 */
function relativeTimeRounding() {
    return loadDuration().getSetRelativeTimeRounding.apply(null, arguments);
}

/**
 * Read or set a relative-time threshold.
 * @returns {*} threshold
 */
function relativeTimeThreshold() {
    return loadDuration().getSetRelativeTimeThreshold.apply(null, arguments);
}

/**
 * Choose a calendar format key.
 * @returns {string} calendar key
 */
function calendarFormat() {
    return loadCalendar().getCalendarFormat.apply(null, arguments);
}

var formatMomentCore = formatMoment;

/**
 * Format a moment, loading week tokens when the format needs them.
 * @param {Object} m - moment
 * @param {string} formatInner - format string
 * @returns {string} formatted date
 */
formatMoment = function (m, formatInner) {
    ensureFormatUnits(expandFormat(formatInner, m.localeData()));
    return formatMomentCore(m, formatInner);
};

if (Array.prototype.indexOf) {
    indexOf = Array.prototype.indexOf;
} else {
    indexOf = function (o) {
        // I know
        var i;
        for (i = 0; i < this.length; ++i) {
            if (this[i] === o) {
                return i;
            }
        }
        return -1;
    };
}

if (Object.keys) {
    keys = Object.keys;
} else {
    keys = function (obj) {
        var i;
        var res = [];
        var ownKeys2 = Object.keys(obj);
        var ownIndex2;
        for (ownIndex2 = 0; ownIndex2 < ownKeys2.length; ownIndex2++) {
            i = ownKeys2[ownIndex2];
            if (hasOwnProp(obj, i)) {
                res.push(i);
            }
        }
        return res;
    };
}

if (Array.prototype.some) {
    some = Array.prototype.some;
} else {
    some = function (fun) {
        var t = Object(this);
        var len = t.length >>> 0;
        var i;

        for (i = 0; i < len; i++) {
            if (i in t && fun.call(this, t[i], i, t)) {
                return true;
            }
        }

        return false;
    };
}

var momentInternals = {
    hooks: hooks,
    formatMoment: formatMoment,
    expandFormat: expandFormat,
    addFormatToken: addFormatToken,
    formatTokenFunctions: formatTokenFunctions,
    formattingTokens: formattingTokens,
    addRegexToken: addRegexToken,
    getParseRegexForToken: getParseRegexForToken,
    addParseToken: addParseToken,
    addWeekParseToken: addWeekParseToken,
    addTimeToArrayFromToken: addTimeToArrayFromToken,
    regexEscape: regexEscape,
    matchWord: matchWord,
    zeroFill: zeroFill,
    toInt: toInt,
    hasOwnProp: hasOwnProp,
    isArray: isArray,
    indexOf: indexOf,
    isFunction: isFunction,
    isNumber: isNumber,
    isUndefined: isUndefined,
    extend: extend,
    get: get,
    set: set,
    createUTC: createUTC,
    createLocal: createLocal,
    createUTCDate: createUTCDate,
    createDate: createDate,
    getParsingFlags: getParsingFlags,
    configFromArray: configFromArray,
    configFromISO: configFromISO,
    configFromRFC2822: configFromRFC2822,
    checkOverflow: checkOverflow,
    daysInYear: daysInYear,
    normalizeUnits: normalizeUnits,
    normalizeObjectUnits: normalizeObjectUnits,
    getLocale: getLocale,
    Locale: Locale,
    deprecate: deprecate,
    deprecateSimple: deprecateSimple,
    absFloor: absFloor,
    absCeil: absCeil,
    absRound: absRound,
    isMoment: isMoment,
    copyConfig: copyConfig,
    Moment: Moment,
    isValid: isValid,
    createInvalid: createInvalid,
    YEAR: YEAR,
    MONTH: MONTH,
    DATE: DATE,
    HOUR: HOUR,
    MINUTE: MINUTE,
    SECOND: SECOND,
    MILLISECOND: MILLISECOND,
    isCalendarSpec: isCalendarSpec,
    isMomentInput: isMomentInput,
    cloneWithOffset: cloneWithOffset,
    loadWeek: loadWeek,
    loadCustom: loadCustom,
    ensureFormatUnits: ensureFormatUnits,
    warnSink: warnSink,
    locale: locale,
    localeData: localeData,
    lang: lang,
    relativeTimeWithoutPostformat: relativeTimeWithoutPostformat,
    pastFutureWithoutPostformat: pastFutureWithoutPostformat,
    match1: match1,
    match2: match2,
    match3: match3,
    match4: match4,
    match6: match6,
    match1to2: match1to2,
    match3to4: match3to4,
    match5to6: match5to6,
    match1to3: match1to3,
    match1to4: match1to4,
    match1to6: match1to6,
    matchUnsigned: matchUnsigned,
    matchSigned: matchSigned,
    matchOffset: matchOffset,
    matchShortOffset: matchShortOffset,
    matchTimestamp: matchTimestamp,
    match1to2NoLeadingZero: match1to2NoLeadingZero,
    match1to2HasZero: match1to2HasZero
};

/* moment/format.js */

hooks.defaultFormat = 'YYYY-MM-DDTHH:mm:ssZ';

hooks.defaultFormatUtc = 'YYYY-MM-DDTHH:mm:ss[Z]';

regexes = {};

/* units/day-of-year.js */

// FORMATTING

addFormatToken('DDD', ['DDDD', 3], 'DDDo', 'dayOfYear');

// PARSING

addRegexToken('DDD', match1to3);

addRegexToken('DDDD', match3);

addParseToken(['DDD', 'DDDD'], function (input, array, config) {
    var configLocal = config;
    configLocal[fieldDayOfYear] = toInt(input);
});

/* units/quarter.js */

// FORMATTING

addFormatToken('Q', 0, 'Qo', 'quarter');

// PARSING

addRegexToken('Q', match1);

addParseToken('Q', function (input, array) {
    var arrayLocal = array;
    arrayLocal[MONTH] = (toInt(input) - 1) * 3;
});

/* units/timestamp.js */

// FORMATTING

addFormatToken('X', 0, 0, 'unix');

addFormatToken('x', 0, 0, 'valueOf');

// PARSING

addRegexToken('x', matchSigned);

addRegexToken('X', matchTimestamp);

addParseToken('X', function (input, array, config) {
    var configLocal = config;
    configLocal[fieldD] = new Date(parseFloat(input) * 1000);
});

addParseToken('x', function (input, array, config) {
    var configLocal = config;
    configLocal[fieldD] = new Date(toInt(input));
});

/* units/timezone.js */

// FORMATTING

addFormatToken('z', 0, 0, 'zoneAbbr');

addFormatToken('zz', 0, 0, 'zoneName');

hooks.suppressDeprecationWarnings = false;

hooks.deprecationHandler = null;

hooks[fieldGetDefaultDateParts] = getDefaultDateParts;

// date and time from ref 2822 format

// date from 1) ASP.NET, 2) ISO, 3) RFC 2822 formats, or 4) optional fallback if parsing isn't strict

hooks.createFromInputFallback = deprecate(
    'value provided is not in a recognized RFC2822 or ISO format. moment construction falls back to js Date(), '
        + 'which is not reliable across all browsers and versions. Non RFC2822/ISO date formats are '
        + 'discouraged. Please refer to http://momentjs.com/guides/#/warnings/js-date/ for more info.',
    function (config) {
        var configLocal = config;
        configLocal[fieldD] = new Date(configLocal[fieldI] + (configLocal[fieldUseUTC] ? ' UTC' : ''));
    }
);

/* locale/locale.js */
// Side effect imports

hooks.lang = deprecate(
    'moment.lang is deprecated. Use moment.locale instead.',
    getSetGlobalLocale
);

hooks.langData = deprecate(
    'moment.langData is deprecated. Use moment.localeData instead.',
    getLocale
);

localeProto.calendar = calendar;

localeProto.longDateFormat = longDateFormat;

localeProto.invalidDate = invalidDate;

localeProto.ordinal = ordinal;

localeProto.preparse = preParsePostFormat;

localeProto.postformat = preParsePostFormat;

localeProto.relativeTime = relativeTime;

localeProto.pastFuture = pastFuture;

localeProto.set = setLocaleConfig;

// Eras

localeProto.eras = lazyLocaleEras;

localeProto.erasParse = lazyLocaleErasParse;

localeProto.erasConvertYear = lazyLocaleErasConvertYear;

localeProto.erasAbbrRegex = lazyErasAbbrRegex;

localeProto.erasNameRegex = lazyErasNameRegex;

localeProto.erasNarrowRegex = lazyErasNarrowRegex;

// Month

localeProto.months = localeMonths;

localeProto.monthsShort = localeMonthsShort;

localeProto.monthsParse = localeMonthsParse;

localeProto.monthsRegex = monthsRegex;

localeProto.monthsShortRegex = monthsShortRegex;

// Week

localeProto.week = lazyLocaleWeek;

localeProto.firstDayOfYear = lazyFirstDayOfYear;

localeProto.firstDayOfWeek = lazyFirstDayOfWeek;

// Day of Week

localeProto.weekdays = lazyLocaleWeekdays;

localeProto.weekdaysMin = lazyLocaleWeekdaysMin;

localeProto.weekdaysShort = lazyLocaleWeekdaysShort;

localeProto.weekdaysParse = lazyLocaleWeekdaysParse;

localeProto.weekdaysRegex = lazyWeekdaysRegex;

localeProto.weekdaysShortRegex = lazyWeekdaysShortRegex;

localeProto.weekdaysMinRegex = lazyWeekdaysMinRegex;

// Hours

localeProto.isPM = localeIsPM;

localeProto.meridiem = localeMeridiem;

offset('Z', ':');

offset('ZZ', '');

// PARSING

addRegexToken('Z', matchShortOffset);

addRegexToken('ZZ', matchShortOffset);

addParseToken(['Z', 'ZZ'], function (input, array, config) {
    var configLocal = config;
    var offsetInner = offsetFromString(matchShortOffset, input);
    configLocal[fieldUseUTC] = true;
    configLocal[fieldTzm] = offsetInner;
    if (offsetInner === null) {
        getParsingFlags(configLocal).invalidOffset = input;
    }
});

// HOOKS

// This function will be called whenever a moment is mutated.
// It is intended to keep the offset in sync with the timezone.
hooks.updateOffset = function () {};

/* units/day-of-month.js */

// FORMATTING

addFormatToken('D', ['DD', 2], 'Do', 'date');

// PARSING

addRegexToken('D', match1to2, match1to2NoLeadingZero);

addRegexToken('DD', match1to2, match2);

addRegexToken('Do', function (isStrict, localeInner) {
    // TODO: Remove "ordinalParse" fallback in next major release.
    return isStrict
        ? localeInner[fieldDayOfMonthOrdinalParse] || localeInner[fieldOrdinalParse]
        : localeInner[fieldDayOfMonthOrdinalParseLenient];
});

addParseToken(['D', 'DD'], DATE);

addParseToken('Do', function (input, array) {
    var arrayLocal = array;
    arrayLocal[DATE] = toInt(input.match(match1to2)[0]);
});

addFormatToken('H', ['HH', 2], 0, 'hour');

addFormatToken('h', ['hh', 2], 0, hFormat);

addFormatToken('k', ['kk', 2], 0, kFormat);

addFormatToken('hmm', 0, 0, function () {
    return '' + hFormat.apply(this) + zeroFill(this.minutes(), 2);
});

addFormatToken('hmmss', 0, 0, function () {
    return (
        ''
        + hFormat.apply(this)
        + zeroFill(this.minutes(), 2)
        + zeroFill(this.seconds(), 2)
    );
});

addFormatToken('Hmm', 0, 0, function () {
    return '' + this.hours() + zeroFill(this.minutes(), 2);
});

addFormatToken('Hmmss', 0, 0, function () {
    return (
        ''
        + this.hours()
        + zeroFill(this.minutes(), 2)
        + zeroFill(this.seconds(), 2)
    );
});

meridiem('a', true);

meridiem('A', false);

addRegexToken('a', matchMeridiem);

addRegexToken('A', matchMeridiem);

addRegexToken('H', match1to2, match1to2HasZero);

addRegexToken('h', match1to2, match1to2NoLeadingZero);

addRegexToken('k', match1to2, match1to2NoLeadingZero);

addRegexToken('HH', match1to2, match2);

addRegexToken('hh', match1to2, match2);

addRegexToken('kk', match1to2, match2);

addRegexToken('hmm', match3to4);

addRegexToken('hmmss', match5to6);

addRegexToken('Hmm', match3to4);

addRegexToken('Hmmss', match5to6);

addParseToken(['H', 'HH'], HOUR);

addParseToken(['k', 'kk'], function (input, array) {
    var arrayLocal = array;
    var kInput = toInt(input);
    arrayLocal[HOUR] = kInput === 24 ? 0 : kInput;
});

addParseToken(['a', 'A'], function (input, array, config) {
    var configLocal = config;
    configLocal[fieldIsPm] = configLocal[fieldLocale].isPM(input);
    configLocal[fieldMeridiem] = input;
});

addParseToken(['h', 'hh'], function (input, array, config) {
    var arrayLocal = array;
    arrayLocal[HOUR] = toInt(input);
    getParsingFlags(config).bigHour = true;
});

addParseToken('hmm', function (input, array, config) {
    var arrayLocal = array;
    var pos = input.length - 2;
    arrayLocal[HOUR] = toInt(input.substr(0, pos));
    arrayLocal[MINUTE] = toInt(input.substr(pos));
    getParsingFlags(config).bigHour = true;
});

addParseToken('hmmss', function (input, array, config) {
    var arrayLocal = array;
    var pos1 = input.length - 4;
    var pos2 = input.length - 2;
    arrayLocal[HOUR] = toInt(input.substr(0, pos1));
    arrayLocal[MINUTE] = toInt(input.substr(pos1, 2));
    arrayLocal[SECOND] = toInt(input.substr(pos2));
    getParsingFlags(config).bigHour = true;
});

addParseToken('Hmm', function (input, array) {
    var arrayLocal = array;
    var pos = input.length - 2;
    arrayLocal[HOUR] = toInt(input.substr(0, pos));
    arrayLocal[MINUTE] = toInt(input.substr(pos));
});

addParseToken('Hmmss', function (input, array) {
    var arrayLocal = array;
    var pos1 = input.length - 4;
    var pos2 = input.length - 2;
    arrayLocal[HOUR] = toInt(input.substr(0, pos1));
    arrayLocal[MINUTE] = toInt(input.substr(pos1, 2));
    arrayLocal[SECOND] = toInt(input.substr(pos2));
});

/* units/millisecond.js */

// FORMATTING

addFormatToken('S', 0, 0, function () {
    return ~~(this.millisecond() / 100);
});

addFormatToken(0, ['SS', 2], 0, function () {
    return ~~(this.millisecond() / 10);
});

addFormatToken(0, ['SSS', 3], 0, 'millisecond');

addFormatToken(0, ['SSSS', 4], 0, function () {
    return this.millisecond() * 10;
});

addFormatToken(0, ['SSSSS', 5], 0, function () {
    return this.millisecond() * 100;
});

addFormatToken(0, ['SSSSSS', 6], 0, function () {
    return this.millisecond() * 1000;
});

addFormatToken(0, ['SSSSSSS', 7], 0, function () {
    return this.millisecond() * 10000;
});

addFormatToken(0, ['SSSSSSSS', 8], 0, function () {
    return this.millisecond() * 100000;
});

addFormatToken(0, ['SSSSSSSSS', 9], 0, function () {
    return this.millisecond() * 1000000;
});

// PARSING

addRegexToken('S', match1to3, match1);

addRegexToken('SS', match1to3, match2);

addRegexToken('SSS', match1to3, match3);

for (token = 'SSSS'; token.length <= 9; token += 'S') {
    addRegexToken(token, matchUnsigned);
}

for (token = 'S'; token.length <= 9; token += 'S') {
    addParseToken(token, parseMs);
}

getSetMillisecond = makeGetSet('Milliseconds', false);

/* units/minute.js */

// FORMATTING

addFormatToken('m', ['mm', 2], 0, 'minute');

// PARSING

addRegexToken('m', match1to2, match1to2HasZero);

addRegexToken('mm', match1to2, match2);

addParseToken(['m', 'mm'], MINUTE);

/* units/month.js */

// FORMATTING

addFormatToken('M', ['MM', 2], 'Mo', function () {
    return this.month() + 1;
});

addFormatToken('MMM', 0, 0, function (formatInner) {
    return this.localeData().monthsShort(this, formatInner);
});

addFormatToken('MMMM', 0, 0, function (formatInner) {
    return this.localeData().months(this, formatInner);
});

// PARSING

addRegexToken('M', match1to2, match1to2NoLeadingZero);

addRegexToken('MM', match1to2, match2);

addRegexToken('MMM', function (isStrict, localeInner) {
    return localeInner.monthsShortRegex(isStrict);
});

addRegexToken('MMMM', function (isStrict, localeInner) {
    return localeInner.monthsRegex(isStrict);
});

addParseToken(['M', 'MM'], function (input, array) {
    var arrayLocal = array;
    arrayLocal[MONTH] = toInt(input) - 1;
});

addParseToken(['MMM', 'MMMM'], function (input, array, config, tokenInner) {
    var arrayLocal = array;
    var month = config[fieldLocale].monthsParse(input, tokenInner, config[fieldStrict]);
    // if we didn't find a month name, mark the date as invalid.
    if (month != null) {
        arrayLocal[MONTH] = month;
    } else {
        getParsingFlags(config).invalidMonth = input;
    }
});

defaultLocaleMonthsShort = 'Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec'.split('_');

/* units/second.js */

// FORMATTING

addFormatToken('s', ['ss', 2], 0, 'second');

// PARSING

addRegexToken('s', match1to2, match1to2HasZero);

addRegexToken('ss', match1to2, match2);

addParseToken(['s', 'ss'], SECOND);

/* units/year.js */

// FORMATTING

addFormatToken('Y', 0, 0, function () {
    var y = this.year();
    return y <= 9999 ? zeroFill(y, 4) : '+' + y;
});

addFormatToken(0, ['YY', 2], 0, function () {
    return this.year() % 100;
});

addFormatToken(0, ['YYYY', 4], 0, 'year');

addFormatToken(0, ['YYYYY', 5], 0, 'year');

addFormatToken(0, ['YYYYYY', 6, true], 0, 'year');

// PARSING

addRegexToken('Y', matchSigned);

addRegexToken('YY', match1to2, match2);

addRegexToken('YYYY', match1to4, match4);

addRegexToken('YYYYY', match1to6, match6);

addRegexToken('YYYYYY', match1to6, match6);

addParseToken(['YYYYY', 'YYYYYY'], YEAR);

addParseToken('YYYY', function (input, array) {
    var arrayLocal = array;
    arrayLocal[YEAR] = input.length === 2 ? hooks.parseTwoDigitYear(input) : toInt(input);
});

addParseToken('YY', function (input, array) {
    var arrayLocal = array;
    arrayLocal[YEAR] = hooks.parseTwoDigitYear(input);
});

addParseToken('Y', function (input, array) {
    var arrayLocal = array;
    arrayLocal[YEAR] = parseInt(input, 10);
});

// HELPERS

/* HOOKS */

hooks.parseTwoDigitYear = function (input) {
    return toInt(input) + (toInt(input) > 68 ? 1900 : 2000);
};

proto.add = add;

proto.calendar = lazyCalendar;

proto.clone = clone;

proto.diff = diff;

proto.endOf = endOf;

proto.format = format;

proto.from = lazyFrom;

proto.fromNow = lazyFromNow;

proto.to = lazyTo;

proto.toNow = lazyToNow;

proto.get = stringGet;

proto.invalidAt = invalidAt;

proto.isAfter = isAfter;

proto.isBefore = isBefore;

proto.isBetween = isBetween;

proto.isSame = isSame;

proto.isSameOrAfter = isSameOrAfter;

proto.isSameOrBefore = isSameOrBefore;

proto.isValid = momentIsValid;

proto.lang = lang;

proto.locale = locale;

proto.localeData = localeData;

proto.max = prototypeMax;

proto.min = prototypeMin;

proto.parsingFlags = parsingFlags;

proto.set = stringSet;

proto.startOf = startOf;

proto.subtract = subtract;

proto.toArray = toArray;

proto.toObject = toObject;

proto.toDate = toDate;

proto.toISOString = toISOString;

proto.inspect = inspect;

if (typeof Symbol !== 'undefined' && Symbol.for != null) {
    proto[Symbol.for('nodejs.util.inspect.custom')] = function () {
        return 'Moment<' + this.format() + '>';
    };
}

proto.toJSON = toJSON;

proto.toString = toString;

proto.unix = unix;

proto.valueOf = valueOf;

proto.creationData = creationData;

// Era

proto.eraName = lazyEraName;

proto.eraNarrow = lazyEraNarrow;

proto.eraAbbr = lazyEraAbbr;

proto.eraYear = lazyEraYear;

// Year

proto.year = getSetYear;

proto.isLeapYear = getIsLeapYear;

// Week Year

proto.weekYear = lazyWeekYear;

proto.isoWeekYear = lazyIsoWeekYear;

// Quarter

proto.quarter = proto.quarters = getSetQuarter;

// Month

proto.month = getSetMonth;

proto.daysInMonth = getDaysInMonth;

// Week

proto.week = proto.weeks = lazyWeek;

proto.isoWeek = proto.isoWeeks = lazyIsoWeek;

proto.weeksInYear = lazyWeeksInYear;

proto.weeksInWeekYear = lazyWeeksInWeekYear;

proto.isoWeeksInYear = lazyIsoWeeksInYear;

proto.isoWeeksInISOWeekYear = lazyIsoWeeksInISOWeekYear;

// Day

proto.date = getSetDayOfMonth;

proto.day = proto.days = lazyDay;

proto.weekday = lazyWeekday;

proto.isoWeekday = lazyIsoWeekday;

proto.dayOfYear = getSetDayOfYear;

// Hour

proto.hour = proto.hours = getSetHour;

// Minute

proto.minute = proto.minutes = getSetMinute;

// Second

proto.second = proto.seconds = getSetSecond;

// Millisecond

proto.millisecond = proto.milliseconds = getSetMillisecond;

// Offset

proto.utcOffset = getSetOffset;

proto.utc = setOffsetToUTC;

proto.local = setOffsetToLocal;

proto.parseZone = setOffsetToParsedOffset;

proto.hasAlignedHourOffset = hasAlignedHourOffset;

proto.isDST = isDaylightSavingTime;

proto.isLocal = isLocal;

proto.isUtcOffset = isUtcOffset;

proto.isUtc = isUtc;

proto.isUTC = isUtc;

// Timezone

proto.zoneAbbr = getZoneAbbr;

proto.zoneName = getZoneName;

// Deprecations

proto.dates = deprecate(
    'dates accessor is deprecated. Use date instead.',
    getSetDayOfMonth
);

proto.months = deprecate(
    'months accessor is deprecated. Use month instead',
    getSetMonth
);

proto.years = deprecate(
    'years accessor is deprecated. Use year instead',
    getSetYear
);

proto.zone = deprecate(
    'moment().zone is deprecated, use moment().utcOffset instead. http://momentjs.com/guides/#/warnings/zone/',
    getSetZone
);

proto.isDSTShifted = deprecate(
    'isDSTShifted is deprecated. See http://momentjs.com/guides/#/warnings/dst-shifted/ for more information',
    isDaylightSavingTimeShifted
);

/* locale/base-config.js */

// months

// week

// weekdays

// meridiem

baseConfig = {
    calendar: defaultCalendar,
    longDateFormat: defaultLongDateFormat,
    invalidDate: defaultInvalidDate,
    ordinal: defaultOrdinal,
    dayOfMonthOrdinalParse: defaultDayOfMonthOrdinalParse,
    relativeTime: defaultRelativeTime,

    months: defaultLocaleMonths,
    monthsShort: defaultLocaleMonthsShort,

    week: defaultLocaleWeek,

    weekdays: defaultLocaleWeekdays,
    weekdaysMin: defaultLocaleWeekdaysMin,
    weekdaysShort: defaultLocaleWeekdaysShort,

    meridiemParse: defaultLocaleMeridiemParse
};

/* locale/en.js */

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
            return ((function () {
                if (b === 1) {
                    return ('st');
                }
                return ((function () {
                    if (b === 2) {
                        return ('nd');
                    }
                    return (b === 3
                        ? 'rd'
                        : 'th');
                }.call(this)));
            }.call(this)));
        }.call(this));
        return number + output;
    }
});

/**
 * Apply a matched ISO-8601 string without the custom-format parser.
 * @param {Object} config - creation config
 * @returns {void}
 */
configIsValid = isValid;

hooks.ISO_8601 = function () {};

hooks.RFC_2822 = function () {};

setHookCallback(createLocal);

hooks.version = '2.31.0';

hooks.fn = proto;

hooks.min = min;

hooks.max = max;

hooks.now = now;

hooks.utc = createUTC;

hooks.unix = createUnix;

hooks.months = listMonths;

hooks.isDate = isDate;

hooks.locale = getSetGlobalLocale;

hooks.invalid = createInvalid;

hooks.isMoment = isMoment;

hooks.weekdays = listWeekdays;

hooks.parseZone = createInZone;

hooks.localeData = getLocale;

hooks.monthsShort = listMonthsShort;

hooks.weekdaysMin = listWeekdaysMin;

hooks.defineLocale = defineLocale;

hooks.updateLocale = updateLocale;

hooks.locales = listLocales;

hooks.weekdaysShort = listWeekdaysShort;

hooks.normalizeUnits = normalizeUnits;

hooks.prototype = proto;

hooks.HTML5_FMT = {
    DATETIME_LOCAL: 'YYYY-MM-DDTHH:mm',
    DATETIME_LOCAL_SECONDS: 'YYYY-MM-DDTHH:mm:ss',
    DATETIME_LOCAL_MS: 'YYYY-MM-DDTHH:mm:ss.SSS',
    DATE: 'YYYY-MM-DD',
    TIME: 'HH:mm',
    TIME_SECONDS: 'HH:mm:ss',
    TIME_MS: 'HH:mm:ss.SSS',
    WEEK: 'GGGG-[W]WW',
    MONTH: 'YYYY-MM'
};

hooks.duration = duration;

hooks.isDuration = isDuration;

hooks.relativeTimeRounding = relativeTimeRounding;

hooks.relativeTimeThreshold = relativeTimeThreshold;

hooks.calendarFormat = calendarFormat;

Object.defineProperty(hooks, 'momentInternals', {
    value: momentInternals,
    enumerable: false
});

module.exports = hooks;
