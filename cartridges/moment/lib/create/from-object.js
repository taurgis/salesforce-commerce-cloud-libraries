'use strict';

var normalizeObjectUnits = require('../units/aliases.js').normalizeObjectUnits;

var map = require('../utils/map.js');

var configFromArray;

/**
 * configFromObject.
 * @param {*} config - config value
 */
function configFromObject(config) {
    var configLocal = config;
    if (configLocal.uD) {
        return;
    }

    var i = normalizeObjectUnits(configLocal.uI);
    var dayOrDate = i.day === undefined ? i.date : i.day;
    configLocal.uA = map(
        [i.year, i.month, dayOrDate, i.hour, i.minute, i.second, i.millisecond],
        /**
         * helper.
         * @param {*} obj - obj value
         * @returns {*} result
         */
        function (obj) {
            return obj && parseInt(obj, 10);
        }
    );

    configFromArray(configLocal);
}

exports.configFromObject = configFromObject;

configFromArray = require('./from-array.js').configFromArray;

exports.configFromObject = configFromObject;
