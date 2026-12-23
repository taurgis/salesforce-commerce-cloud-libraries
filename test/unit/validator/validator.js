'use strict';

var fs = require('fs');
var path = require('path');
var dir = path.join(__dirname, '../../../cartridges/validator');
var validator = { version: require('../../../cartridges/validator/package.json').version };
fs.readdirSync(dir).forEach(function (name) {
    var mod;
    if (name.slice(-3) !== '.js') return;
    mod = require(path.join(dir, name));
    validator[name.slice(0, -3)] = mod;
    if (mod && mod.locales) {
        if (name === 'isPassportNumber.js') validator.passportNumberLocales = mod.locales;
        else if (name === 'isIBAN.js') validator.ibanLocales = mod.locales;
        else validator[name.slice(0, -3) + 'Locales'] = mod.locales;
    }
});
validator.isFreightContainerID = require('../../../cartridges/validator/isISO6346').isFreightContainerID;
module.exports = validator;
