'use strict';

var assertString = require('./lib/util/assertString');

/**
 * The most commonly used EAN standard is
 * the thirteen-digit EAN-13, while the
 * less commonly used 8-digit EAN-8 barcode was
 * introduced for use on small packages.
 * Also EAN/UCC-14 is used for Grouping of individual
 * trade items above unit level(Intermediate, Carton or Pallet).
 * For more info about EAN-14 checkout: https://www.gtin.info/itf-14-barcodes/
 * EAN consists of:
 * GS1 prefix, manufacturer code, product code and check digit
 * Reference: https://en.wikipedia.org/wiki/International_Article_Number
 * Reference: https://www.gtin.info/
 */

/**
 * Define EAN Lengths; 8 for EAN-8; 13 for EAN-13; 14 for EAN-14
 * and Regular Expression for valid EANs (EAN-8, EAN-13, EAN-14),
 * with exact numeric matching of 8 or 13 or 14 digits [0-9]
 */
var LENGTHEAN8 = 8;
var LENGTHEAN14 = 14;
var validEanRegex = /^(\d{8}|\d{13}|\d{14})$/;

/**
 * getPositionWeightThroughLengthAndIndex.
 *
 * @param {*} length - length value
 * @param {*} index - index value
 * @returns {*} Result of getPositionWeightThroughLengthAndIndex
 */
function getPositionWeightThroughLengthAndIndex(length, index) {
    if (length === LENGTHEAN8 || length === LENGTHEAN14) {
        return index % 2 === 0 ? 3 : 1;
    }
    return index % 2 === 0 ? 1 : 3;
}

/**
 * calculateCheckDigit.
 *
 * @param {*} ean - ean value
 * @returns {*} Result of calculateCheckDigit
 */
function calculateCheckDigit(ean) {
    var checksum = ean.slice(0, -1).split('').map(function (char, index) { return Number(char) * getPositionWeightThroughLengthAndIndex(ean.length, index); }).reduce(function (acc, partialSum) { return acc + partialSum; }, 0);
    var remainder = 10 - (checksum % 10);
    return remainder < 10 ? remainder : 0;
}

/**
 * isEAN.
 *
 * @param {*} str - str value
 * @returns {*} Result of isEAN
 */
function isEAN(str) {
    assertString(str);
    var actualCheckDigit = Number(str.slice(-1));
    return validEanRegex.test(str) && actualCheckDigit === calculateCheckDigit(str);
}
module.exports = isEAN;
