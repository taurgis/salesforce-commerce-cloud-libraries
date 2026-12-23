'use strict';

/**
 * zeroFill.
 * @param {*} number - number value
 * @param {*} targetLength - targetLength value
 * @param {*} forceSign - forceSign value
 * @returns {*} result
 */
function zeroFill(number, targetLength, forceSign) {
    var absNumber = '' + Math.abs(number);
    var zerosToFill = targetLength - absNumber.length;
    var sign = number >= 0;
    var power = 1;
    var i;
    for (i = 0; i < Math.max(0, zerosToFill); i++) {
        power *= 10;
    }
    return (
        ((function () {
            if (sign) {
                return (forceSign ? '+' : '');
            }
            return ('-');
        }.call(this)))
        + power.toString().substr(1)
        + absNumber
    );
}

module.exports = zeroFill;
