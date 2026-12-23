'use strict';

var server = require('server');

/** Runs the fixed-input cases and returns the summary first. */
server.get('Test', function (req, res, next) {
    res.json(require('../scripts/fastJsonPatchCases/run').run().body);
    next();
});

module.exports = server.exports();
