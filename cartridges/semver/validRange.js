'use strict';

var Range = require('./Range.js');
var validRange = function (range, options) {
    try {
    // Return '*' instead of '' so that truthiness works.
    // This will throw if it's invalid anyway
        return new Range(range, options).range || '*';
    } catch (er) {
        return null;
    }
};
module.exports = validRange;
