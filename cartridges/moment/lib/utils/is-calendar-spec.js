'use strict';

var isObjectEmpty = require('./is-object-empty.js');

var hasOwnProp = require('./has-own-prop.js');

var isObject = require('./is-object.js');

/**
 * isCalendarSpec.
 * @param {*} input - input value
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

module.exports = isCalendarSpec;
