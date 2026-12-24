'use strict';

var server = require('server');

var libraries = [
    ['dateFns', 'dateFnsCases'],
    ['lodash', 'lodashCases'],
    ['ramda', 'ramdaCases'],
    ['moment', 'momentCases'],
    ['chance', 'chanceCases'],
    ['fastXml', 'fastXmlCases'],
    ['jsPDF', 'jsPdfCases'],
    ['validator', 'validatorCases'],
    ['semver', 'semverCases'],
    ['bigJs', 'bigJsCases'],
    ['slugify', 'slugifyCases'],
    ['jsonLogic', 'jsonLogicCases'],
    ['fastJsonPatch', 'fastJsonPatchCases'],
    ['jsonPathPlus', 'jsonPathPlusCases'],
    ['rhinodb', 'rhinoDbCases']
];

/** Runs every library suite and returns one summary plus each library summary. */
server.get('Test', function (req, res, next) {
    var report = {};
    var failures = [];
    var total = 0;
    var passed = 0;
    var failed = 0;
    var index;
    var name;
    var summary;
    var cursor;
    var failure;
    for (index = 0; index < libraries.length; index += 1) {
        name = libraries[index][0];
        summary = require('../scripts/' + libraries[index][1] + '/run').run().summary;
        report[name] = summary;
        total += summary.total;
        passed += summary.passed;
        failed += summary.failed;
        for (cursor = 0; cursor < summary.failures.length; cursor += 1) {
            failure = summary.failures[cursor];
            failures.push({
                library: name,
                name: failure.name,
                label: failure.label,
                input: failure.input,
                expected: failure.expected,
                actual: failure.actual,
                message: failure.message
            });
        }
    }
    res.json({
        summary: {
            total: total,
            passed: passed,
            failed: failed,
            failures: failures
        },
        libraries: report
    });
    next();
});

module.exports = server.exports();
