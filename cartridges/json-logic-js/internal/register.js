'use strict';

var operations = require('./operations.js');
var ready = false;

/**
 * Install the built-in operations once.
 *
 * @returns {void}
 */
function register() {
    if (ready) {
        return;
    }
    operations['=='] = require('../ops/equal.js');
    operations['==='] = require('../ops/strictEqual.js');
    operations['!='] = require('../ops/notEqual.js');
    operations['!=='] = require('../ops/strictNotEqual.js');
    operations['>'] = require('../ops/greater.js');
    operations['>='] = require('../ops/greaterOrEqual.js');
    operations['<'] = require('../ops/less.js');
    operations['<='] = require('../ops/lessOrEqual.js');
    operations['!!'] = require('../ops/doubleNegation.js');
    operations['!'] = require('../ops/negation.js');
    operations['%'] = require('../ops/modulo.js');
    operations.log = require('../ops/log.js');
    operations.in = require('../ops/contains.js');
    operations.cat = require('../ops/concatenate.js');
    operations.substr = require('../ops/substring.js');
    operations['+'] = require('../ops/add.js');
    operations['*'] = require('../ops/multiply.js');
    operations['-'] = require('../ops/subtract.js');
    operations['/'] = require('../ops/divide.js');
    operations.min = require('../ops/minimum.js');
    operations.max = require('../ops/maximum.js');
    operations.merge = require('../ops/merge.js');
    operations.var = require('../ops/getVar.js');
    operations.missing = require('../ops/missing.js');
    operations.missing_some = require('../ops/missingSome.js');
    ready = true;
}

module.exports = register;
