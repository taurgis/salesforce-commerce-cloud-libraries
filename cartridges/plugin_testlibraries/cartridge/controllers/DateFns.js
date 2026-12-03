'use strict';

var server = require('server');

var LEGACY_ORDER = [
    'currentDate',
    'addBusinessDays',
    'isWeekend',
    'addDays',
    'startOfYear',
    'subYears',
    'addYears',
    'subWeeks',
    'addSeconds',
    'addQuarters',
    'addHours',
    'subMonths',
    'addISOWeekYears',
    'setISOWeek',
    'startOfDay',
    'differenceInBusinessDays',
    'differenceInSeconds',
    'differenceInCalendarQuarters',
    'lightFormat',
    'closestTo',
    'setDay',
    'startOfHour',
    'roundToNearestMinutes',
    'parseISO',
    'parse',
    'max',
    'areIntervalsOverlapping',
    'eachDayOfInterval',
    'isWithinInterval',
    'getDaysInYear',
    'format',
    'formatRelative',
    'formatDistance',
    'formatDistanceStrict',
    'endOfToday',
    'eachWeekendOfYear',
    'formatBE'
];

/** Exercises every public date-fns function with a fixed input and an expected result. */
server.get('Test', function (req, res, next) {
    var report = require('../scripts/dateFnsCases/run').run();
    var body = { summary: report.summary };
    var index;
    var key;
    body.currentDate = report.currentDate;
    for (index = 1; index < LEGACY_ORDER.length; index += 1) {
        key = LEGACY_ORDER[index];
        body[key] = report.legacy[key];
    }
    body.cases = report.cases;
    res.json(body);
    next();
});

module.exports = server.exports();
