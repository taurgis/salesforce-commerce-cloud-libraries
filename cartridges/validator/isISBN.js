'use strict';

var assertString = require('./lib/util/assertString');
var possibleIsbn10 = /^(?:[0-9]{9}X|[0-9]{10})$/;
var possibleIsbn13 = /^(?:[0-9]{13})$/;
var factor = [1, 3];
/**
 * isISBN.
 *
 * @param {*} isbn - isbn value
 * @param {*} options - options value
 * @returns {*} Result of isISBN
 */
function isISBN(isbn, options) {
    assertString(isbn);

    // For backwards compatibility:
    // isISBN(str [, version]), i.e. `options` could be used as argument for the legacy `version`
    var version = String((options == null ? undefined : options.version) || options);
    if (!(((options != null) && options.version) || options)) {
        return isISBN(isbn, {
            version: 10
        }) || isISBN(isbn, {
            version: 13
        });
    }
    var sanitizedIsbn = isbn.replace(/[\s-]+/g, '');
    var checksum = 0;
    if (version === '10') {
        if (!possibleIsbn10.test(sanitizedIsbn)) {
            return false;
        }
        for (var i = 0; i < (version - 1); i++) {
            checksum += ((i + 1)) * sanitizedIsbn.charAt(i);
        }
        if (sanitizedIsbn.charAt(9) === 'X') {
            checksum += 10 * 10;
        } else {
            checksum += 10 * sanitizedIsbn.charAt(9);
        }
        if ((checksum % 11) === 0) {
            return true;
        }
    } else if (version === '13') {
        if (!possibleIsbn13.test(sanitizedIsbn)) {
            return false;
        }
        for (var iAgain1 = 0; iAgain1 < 12; iAgain1++) {
            checksum += factor[iAgain1 % 2] * sanitizedIsbn.charAt(iAgain1);
        }
        if ((sanitizedIsbn.charAt(12) - (((10 - (checksum % 10))) % 10)) === 0) {
            return true;
        }
    }
    return false;
}
module.exports = isISBN;
