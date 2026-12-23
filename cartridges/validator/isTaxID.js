'use strict';

/**
 * callSpread.
 *
 * @param {*} a - a value
 * @param {*} e - e value
 * @param {*} l - l value
 * @returns {*} Result of callSpread
 */
function callSpread(a, e, l) {
    return a.apply(e, l);
}
var algorithms = require('./lib/util/algorithms');
var assertString = require('./lib/util/assertString');
var isDate = require('./isDate');

/**
 * bgBgCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of bgBgCheck
 */
function bgBgCheck(tin) {
    // Extract full year, normalize month and check birth date validity
    var centuryYear = tin.slice(0, 2);
    var month = parseInt(tin.slice(2, 4), 10);
    if (month > 40) {
        month -= 40;
        centuryYear = ('20' + (centuryYear));
    } else if (month > 20) {
        month -= 20;
        centuryYear = ('18' + (centuryYear));
    } else {
        centuryYear = ('19' + (centuryYear));
    }
    if (month < 10) {
        month = ('0' + (month));
    }
    var date = ((('' + (centuryYear) + ('/')) + (month) + ('/')) + (tin.slice(4, 6)));
    if (!isDate(date, 'YYYY/MM/DD')) {
        return false;
    }

    // split digits into an array for further processing
    var digits = tin.split('').map(function (a) { return parseInt(a, 10); });

    // Calculate checksum by multiplying digits with fixed values
    var multipLookup = [2, 4, 8, 5, 10, 9, 7, 3, 6];
    var checksum = 0;
    for (var i = 0; i < multipLookup.length; i++) {
        checksum += digits[i] * multipLookup[i];
    }
    checksum = checksum % 11 === 10 ? 0 : checksum % 11;
    return checksum === digits[9];
}

/**
 * isCanadianSIN.
 *
 * @param {*} input - input value
 * @returns {*} Result of isCanadianSIN
 */
function isCanadianSIN(input) {
    var digitsArray = input.split('');
    var even = digitsArray.filter(function (value, idx) { return idx % 2; }).map(function (i) { return Number(i) * 2; }).join('').split('');
    var total = digitsArray.filter(function (value, idx) { return !(idx % 2); }).concat(even).map(function (i) { return Number(i); }).reduce(function (acc, cur) { return acc + cur; });
    return total % 10 === 0;
}

/*
 * cs-CZ validation function
 * (Rodné číslo (RČ), persons only)
 * Checks if birth date (first six digits) is valid and divisibility by 11
 * Material not in DG TAXUD document sourced from:
 * -'https://lorenc.info/3MA381/overeni-spravnosti-rodneho-cisla.htm'
 * -'https://www.mvcr.cz/clanek/rady-a-sluzby-dokumenty-rodne-cislo.aspx'
 */
/**
 * csCzCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of csCzCheck
 */
function csCzCheck(tin) {
    var tinValue = tin;
    tinValue = tinValue.replace(/\W/, '');

    // Extract full year from TIN length
    var fullYear = parseInt(tinValue.slice(0, 2), 10);
    if (tinValue.length === 10) {
        if (fullYear < 54) {
            fullYear = ('20' + (fullYear));
        } else {
            fullYear = ('19' + (fullYear));
        }
    } else {
        if (tinValue.slice(6) === '000') {
            return false;
        } // Three-zero serial not assigned before 1954
        if (fullYear < 54) {
            fullYear = ('19' + (fullYear));
        } else {
            return false; // No 18XX years seen in any of the resources
        }
    }
    // Add missing zero if needed
    if (fullYear.length === 3) {
        fullYear = [fullYear.slice(0, 2), '0', fullYear.slice(2)].join('');
    }

    // Extract month from TIN and normalize
    var month = parseInt(tinValue.slice(2, 4), 10);
    if (month > 50) {
        month -= 50;
    }
    if (month > 20) {
    // Month-plus-twenty was only introduced in 2004
        if (parseInt(fullYear, 10) < 2004) {
            return false;
        }
        month -= 20;
    }
    if (month < 10) {
        month = ('0' + (month));
    }

    // Check date validity
    var date = ((('' + (fullYear) + ('/')) + (month) + ('/')) + (tinValue.slice(4, 6)));
    if (!isDate(date, 'YYYY/MM/DD')) {
        return false;
    }

    // Verify divisibility by 11
    if (tinValue.length === 10) {
        if (parseInt(tinValue, 10) % 11 !== 0) {
            // Some numbers up to and including 1985 are still valid if
            // check (last) digit equals 0 and modulo of first 9 digits equals 10
            var checkdigit = parseInt(tinValue.slice(0, 9), 10) % 11;
            if (parseInt(fullYear, 10) < 1986 && checkdigit === 10) {
                if (parseInt(tinValue.slice(9), 10) !== 0) {
                    return false;
                }
            } else {
                return false;
            }
        }
    }
    return true;
}

/*
 * de-AT validation function
 * (Abgabenkontonummer, persons/entities)
 * Verify TIN validity by calling luhnCheck()
 */
/**
 * deAtCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of deAtCheck
 */
function deAtCheck(tin) {
    return algorithms.luhnCheck(tin);
}

/*
 * de-DE validation function
 * (Steueridentifikationsnummer (Steuer-IdNr.), persons only)
 * Tests for single duplicate/triplicate value, then calculates ISO 7064 check (last) digit
 * Partial implementation of spec (same result with both algorithms always)
 */
/**
 * deDeCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of deDeCheck
 */
function deDeCheck(tin) {
    // Split digits into an array for further processing
    var digits = tin.split('').map(function (a) { return parseInt(a, 10); });

    // Fill array with strings of number positions
    var occurrences = [];
    for (var i = 0; i < digits.length - 1; i++) {
        occurrences.push('');
        for (var j = 0; j < digits.length - 1; j++) {
            if (digits[i] === digits[j]) {
                occurrences[i] += j;
            }
        }
    }

    // Remove digits with one occurrence and test for only one duplicate/triplicate
    occurrences = occurrences.filter(function (a) { return a.length > 1; });
    if (occurrences.length !== 2 && occurrences.length !== 3) {
        return false;
    }

    // In case of triplicate value only two digits are allowed next to each other
    if (occurrences[0].length === 3) {
        var tripLocations = occurrences[0].split('').map(function (a) { return parseInt(a, 10); });
        var recurrent = 0; // Amount of neighbor occurrences
        for (var iAgain1 = 0; iAgain1 < tripLocations.length - 1; iAgain1++) {
            if (tripLocations[iAgain1] + 1 === tripLocations[iAgain1 + 1]) {
                recurrent += 1;
            }
        }
        if (recurrent === 2) {
            return false;
        }
    }
    return algorithms.iso7064Check(tin);
}

/*
 * dk-DK validation function
 * (CPR-nummer (personnummer), persons only)
 * Checks if birth date (first six digits) is valid and assigned to century (seventh) digit,
 * and calculates check (last) digit
 */
/**
 * dkDkCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of dkDkCheck
 */
function dkDkCheck(tin) {
    var tinValue = tin;
    tinValue = tinValue.replace(/\W/, '');

    // Extract year, check if valid for given century digit and add century
    var year = parseInt(tinValue.slice(4, 6), 10);
    var centuryDigit = tinValue.slice(6, 7);
    switch (centuryDigit) {
        case '0':
        case '1':
        case '2':
        case '3':
            year = ('19' + (year));
            break;
        case '4':
        case '9':
            if (year < 37) {
                year = ('20' + (year));
            } else {
                year = ('19' + (year));
            }
            break;
        default:
            if (year < 37) {
                year = ('20' + (year));
            } else if (year > 58) {
                year = ('18' + (year));
            } else {
                return false;
            }
            break;
    }
    // Add missing zero if needed
    if (year.length === 3) {
        year = [year.slice(0, 2), '0', year.slice(2)].join('');
    }
    // Check date validity
    var date = ((('' + (year) + ('/')) + (tinValue.slice(2, 4)) + ('/')) + (tinValue.slice(0, 2)));
    if (!isDate(date, 'YYYY/MM/DD')) {
        return false;
    }

    // Split digits into an array for further processing
    var digits = tinValue.split('').map(function (a) { return parseInt(a, 10); });
    var checksum = 0;
    var weight = 4;
    // Multiply by weight and add to checksum
    for (var i = 0; i < 9; i++) {
        checksum += digits[i] * weight;
        weight -= 1;
        if (weight === 1) {
            weight = 7;
        }
    }
    checksum %= 11;
    if (checksum === 1) {
        return false;
    }
    return checksum === 0 ? digits[9] === 0 : digits[9] === 11 - checksum;
}

/*
 * el-CY validation function
 * (Arithmos Forologikou Mitroou (AFM/ΑΦΜ), persons only)
 * Verify TIN validity by calculating ASCII value of check (last) character
 */
/**
 * elCyCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of elCyCheck
 */
function elCyCheck(tin) {
    // split digits into an array for further processing
    var digits = tin.slice(0, 8).split('').map(function (a) { return parseInt(a, 10); });
    var checksum = 0;
    // add digits in even places
    for (var i = 1; i < digits.length; i += 2) {
        checksum += digits[i];
    }

    // add digits in odd places
    for (var i2 = 0; i2 < digits.length; i2 += 2) {
        if (digits[i2] < 2) {
            checksum += 1 - digits[i2];
        } else {
            checksum += 2 * (digits[i2] - 2) + 5;
            if (digits[i2] > 4) {
                checksum += 2;
            }
        }
    }
    return String.fromCharCode((checksum % 26) + 65) === tin.charAt(8);
}

/*
 * el-GR validation function
 * (Arithmos Forologikou Mitroou (AFM/ΑΦΜ), persons/entities)
 * Verify TIN validity by calculating check (last) digit
 * Algorithm not in DG TAXUD document- sourced from:
 * - 'http://epixeirisi.gr/%CE%9A%CE%A1%CE%99%CE%A3%CE%99%CE%9C%CE%91-%CE%98%CE%95%CE%9C%CE%91%CE%A4%CE%91-%CE%A6%CE%9F%CE%A1%CE%9F%CE%9B%CE%9F%CE%93%CE%99%CE%91%CE%A3-%CE%9A%CE%91%CE%99-%CE%9B%CE%9F%CE%93%CE%99%CE%A3%CE%A4%CE%99%CE%9A%CE%97%CE%A3/23791/%CE%91%CF%81%CE%B9%CE%B8%CE%BC%CF%8C%CF%82-%CE%A6%CE%BF%CF%81%CE%BF%CE%BB%CE%BF%CE%B3%CE%B9%CE%BA%CE%BF%CF%8D-%CE%9C%CE%B7%CF%84%CF%81%CF%8E%CE%BF%CF%85'
 */
/**
 * elGrCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of elGrCheck
 */
function elGrCheck(tin) {
    // split digits into an array for further processing
    var digits = tin.split('').map(function (a) { return parseInt(a, 10); });
    var checksum = 0;
    for (var i = 0; i < 8; i++) {
        checksum += digits[i] * 2 ** (8 - i);
    }
    return checksum % 11 % 10 === digits[8];
}

/*
 * en-GB validation function (should go here if needed)
 * (National Insurance Number (NINO) or Unique Taxpayer Reference (UTR),
 * persons/entities respectively)
 */

/*
 * en-IE validation function
 * (Personal Public Service Number (PPS No), persons only)
 * Verify TIN validity by calculating check (second to last) character
 */
/**
 * enIeCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of enIeCheck
 */
function enIeCheck(tin) {
    var checksum = algorithms.reverseMultiplyAndSum(tin.split('').slice(0, 7).map(function (a) { return parseInt(a, 10); }), 8);
    if (tin.length === 9 && tin[8] !== 'W') {
        checksum += (tin[8].charCodeAt(0) - 64) * 9;
    }
    checksum %= 23;
    if (checksum === 0) {
        return tin[7].toUpperCase() === 'W';
    }
    return tin[7].toUpperCase() === String.fromCharCode(64 + checksum);
}

// Valid US IRS campus prefixes
var enUsCampusPrefix = {
    andover: ['10', '12'],
    atlanta: ['60', '67'],
    austin: ['50', '53'],
    brookhaven: ['01', '02', '03', '04', '05', '06', '11', '13', '14', '16', '21', '22', '23', '25', '34', '51', '52', '54', '55', '56', '57', '58', '59', '65'],
    cincinnati: ['30', '32', '35', '36', '37', '38', '61'],
    fresno: ['15', '24'],
    internet: ['20', '26', '27', '45', '46', '47'],
    kansas: ['40', '44'],
    memphis: ['94', '95'],
    ogden: ['80', '90'],
    philadelphia: ['33', '39', '41', '42', '43', '46', '48', '62', '63', '64', '66', '68', '71', '72', '73', '74', '75', '76', '77', '81', '82', '83', '84', '85', '86', '87', '88', '91', '92', '93', '98', '99'],
    sba: ['31']
};

// Return an array of all US IRS campus prefixes
/**
 * enUsGetPrefixes.
 *
 * @returns {*} Result of enUsGetPrefixes
 */
function enUsGetPrefixes() {
    var prefixes = [];
    var forInKeys = Object.keys(enUsCampusPrefix);
    for (var forInIndex = 0; forInIndex < forInKeys.length; forInIndex += 1) {
        var location = forInKeys[forInIndex];
        // https://github.com/gotwarlost/istanbul/blob/master/ignoring-code-for-coverage.md#ignoring-code-for-coverage-purposes
        // istanbul ignore else
        if (Object.prototype.hasOwnProperty.call(enUsCampusPrefix, location)) {
            callSpread(prefixes.push, prefixes, enUsCampusPrefix[location]);
        }
    }
    return prefixes;
}

/*
 * en-US validation function
 * Verify that the TIN starts with a valid IRS campus prefix
 */
/**
 * enUsCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of enUsCheck
 */
function enUsCheck(tin) {
    return enUsGetPrefixes().indexOf(tin.slice(0, 2)) !== -1;
}

/*
 * es-AR validation function
 * Clave Única de Identificación Tributaria (CUIT/CUIL)
 * Sourced from:
 * - https://servicioscf.afip.gob.ar/publico/abc/ABCpaso2.aspx?id_nivel1=3036&id_nivel2=3040&p=Conceptos%20b%C3%A1sicos
 * - https://es.wikipedia.org/wiki/Clave_%C3%9Anica_de_Identificaci%C3%B3n_Tributaria
 */

/**
 * esArCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of esArCheck
 */
function esArCheck(tin) {
    var accum = 0;
    var digits = tin.split('');
    var digit = parseInt(digits.pop(), 10);
    for (var i = 0; i < digits.length; i++) {
        accum += digits[9 - i] * ((2 + (i % 6)));
    }
    var verif = 11 - (accum % 11);
    if (verif === 11) {
        verif = 0;
    } else if (verif === 10) {
        verif = 9;
    }
    return digit === verif;
}

/*
 * es-ES validation function
 * (Documento Nacional de Identidad (DNI)
 * or Número de Identificación de Extranjero (NIE), persons only)
 * Verify TIN validity by calculating check (last) character
 */
/**
 * esEsCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of esEsCheck
 */
function esEsCheck(tin) {
    // Split characters into an array for further processing
    var chars = tin.toUpperCase().split('');

    // Replace initial letter if needed
    if (isNaN(parseInt(chars[0], 10)) && chars.length > 1) {
        var leadReplace = 0;
        switch (chars[0]) {
            case 'Y':
                leadReplace = 1;
                break;
            case 'Z':
                leadReplace = 2;
                break;
            default:
        }
        chars.splice(0, 1, leadReplace);
    // Fill with zeros if smaller than proper
    } else {
        while (chars.length < 9) {
            chars.unshift(0);
        }
    }

    // Calculate checksum and check according to lookup
    var lookup = ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B', 'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E'];
    chars = chars.join('');
    var checksum = parseInt(chars.slice(0, 8), 10) % 23;
    return chars[8] === lookup[checksum];
}

/*
 * et-EE validation function
 * (Isikukood (IK), persons only)
 * Checks if birth date (century digit and six following) is valid and calculates check (last) digit
 * Material not in DG TAXUD document sourced from:
 * - 'https://www.oecd.org/tax/automatic-exchange/crs-implementation-and-assistance/tax-identification-numbers/Estonia-TIN.pdf'
 */
/**
 * etEeCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of etEeCheck
 */
function etEeCheck(tin) {
    // Extract year and add century
    var fullYear = tin.slice(1, 3);
    var centuryDigit = tin.slice(0, 1);
    switch (centuryDigit) {
        case '1':
        case '2':
            fullYear = ('18' + (fullYear));
            break;
        case '3':
        case '4':
            fullYear = ('19' + (fullYear));
            break;
        default:
            fullYear = ('20' + (fullYear));
            break;
    }
    // Check date validity
    var date = ((('' + (fullYear) + ('/')) + (tin.slice(3, 5)) + ('/')) + (tin.slice(5, 7)));
    if (!isDate(date, 'YYYY/MM/DD')) {
        return false;
    }

    // Split digits into an array for further processing
    var digits = tin.split('').map(function (a) { return parseInt(a, 10); });
    var checksum = 0;
    var weight = 1;
    // Multiply by weight and add to checksum
    for (var i = 0; i < 10; i++) {
        checksum += digits[i] * weight;
        weight += 1;
        if (weight === 10) {
            weight = 1;
        }
    }
    // Do again if modulo 11 of checksum is 10
    if (checksum % 11 === 10) {
        checksum = 0;
        weight = 3;
        for (var i3 = 0; i3 < 10; i3++) {
            checksum += digits[i3] * weight;
            weight += 1;
            if (weight === 10) {
                weight = 1;
            }
        }
        if (checksum % 11 === 10) {
            return digits[10] === 0;
        }
    }
    return checksum % 11 === digits[10];
}

/*
 * fi-FI validation function
 * (Henkilötunnus (HETU), persons only)
 * Checks if birth date (first six digits plus century symbol) is valid
 * and calculates check (last) digit
 */
/**
 * fiFiCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of fiFiCheck
 */
function fiFiCheck(tin) {
    // Extract year and add century
    var fullYear = tin.slice(4, 6);
    var centurySymbol = tin.slice(6, 7);
    switch (centurySymbol) {
        case '+':
            fullYear = ('18' + (fullYear));
            break;
        case '-':
            fullYear = ('19' + (fullYear));
            break;
        default:
            fullYear = ('20' + (fullYear));
            break;
    }
    // Check date validity
    var date = ((('' + (fullYear) + ('/')) + (tin.slice(2, 4)) + ('/')) + (tin.slice(0, 2)));
    if (!isDate(date, 'YYYY/MM/DD')) {
        return false;
    }

    // Calculate check character
    var checksum = parseInt(tin.slice(0, 6) + tin.slice(7, 10), 10) % 31;
    if (checksum < 10) {
        return checksum === parseInt(tin.slice(10), 10);
    }
    checksum -= 10;
    var lettersLookup = ['A', 'B', 'C', 'D', 'E', 'F', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y'];
    return lettersLookup[checksum] === tin.slice(10);
}

/*
 * fr/nl-BE validation function
 * (Numéro national (N.N.), persons only)
 * Checks if birth date (first six digits) is valid and calculates check (last two) digits
 */
/**
 * frBeCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of frBeCheck
 */
function frBeCheck(tin) {
    // Zero month/day value is acceptable
    if (tin.slice(2, 4) !== '00' || tin.slice(4, 6) !== '00') {
    // Extract date from first six digits of TIN
        var date = ((('' + (tin.slice(0, 2)) + ('/')) + (tin.slice(2, 4)) + ('/')) + (tin.slice(4, 6)));
        if (!isDate(date, 'YY/MM/DD')) {
            return false;
        }
    }
    var checksum = 97 - (parseInt(tin.slice(0, 9), 10) % 97);
    var checkdigits = parseInt(tin.slice(9, 11), 10);
    if (checksum !== checkdigits) {
        checksum = 97 - (parseInt('2' + tin.slice(0, 9), 10) % 97);
        if (checksum !== checkdigits) {
            return false;
        }
    }
    return true;
}

/*
 * fr-FR validation function
 * (Numéro fiscal de référence (numéro SPI), persons only)
 * Verify TIN validity by calculating check (last three) digits
 */
/**
 * frFrCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of frFrCheck
 */
function frFrCheck(tin) {
    var tinValue = tin;
    tinValue = tinValue.replace(/\s/g, '');
    var checksum = parseInt(tinValue.slice(0, 10), 10) % 511;
    var checkdigits = parseInt(tinValue.slice(10, 13), 10);
    return checksum === checkdigits;
}

/*
 * fr/lb-LU validation function
 * (numéro d’identification personnelle, persons only)
 * Verify birth date validity and run Luhn and Verhoeff checks
 */
/**
 * frLuCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of frLuCheck
 */
function frLuCheck(tin) {
    // Extract date and check validity
    var date = ((('' + (tin.slice(0, 4)) + ('/')) + (tin.slice(4, 6)) + ('/')) + (tin.slice(6, 8)));
    if (!isDate(date, 'YYYY/MM/DD')) {
        return false;
    }

    // Run Luhn check
    if (!algorithms.luhnCheck(tin.slice(0, 12))) {
        return false;
    }
    // Remove Luhn check digit and run Verhoeff check
    return algorithms.verhoeffCheck((('' + (tin.slice(0, 11))) + (tin[12])));
}

/*
 * hr-HR validation function
 * (Osobni identifikacijski broj (OIB), persons/entities)
 * Verify TIN validity by calling iso7064Check(digits)
 */
/**
 * hrHrCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of hrHrCheck
 */
function hrHrCheck(tin) {
    return algorithms.iso7064Check(tin);
}

/*
 * hu-HU validation function
 * (Adóazonosító jel, persons only)
 * Verify TIN validity by calculating check (last) digit
 */
/**
 * huHuCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of huHuCheck
 */
function huHuCheck(tin) {
    // split digits into an array for further processing
    var digits = tin.split('').map(function (a) { return parseInt(a, 10); });
    var checksum = 8;
    for (var i = 1; i < 9; i++) {
        checksum += digits[i] * (i + 1);
    }
    return checksum % 11 === digits[9];
}

/*
 * lt-LT validation function (should go here if needed)
 * (Asmens kodas, persons/entities respectively)
 * Current validation check is alias of etEeCheck- same format applies
 */

/*
 * it-IT first/last name validity check
 * Accepts it-IT TIN-encoded names as a three-element character array and checks their validity
 * Due to lack of clarity between resources ("Are only Italian consonants used?
 * What happens if a person has X in their name?" etc.) only two test conditions
 * have been implemented:
 * Vowels may only be followed by other vowels or an X character
 * and X characters after vowels may only be followed by other X characters.
 */
/**
 * itItNameCheck.
 *
 * @param {*} name - name value
 * @returns {*} Result of itItNameCheck
 */
function itItNameCheck(name) {
    // true at the first occurrence of a vowel
    var vowelflag = false;

    // true at the first occurrence of an X AFTER vowel
    // (to properly handle last names with X as consonant)
    var xflag = false;
    for (var i = 0; i < 3; i++) {
        if (!vowelflag && /[AEIOU]/.test(name[i])) {
            vowelflag = true;
        } else if (!xflag && vowelflag && name[i] === 'X') {
            xflag = true;
        } else if (i > 0) {
            if (vowelflag && !xflag) {
                if (!/[AEIOU]/.test(name[i])) {
                    return false;
                }
            }
            if (xflag) {
                if (!/X/.test(name[i])) {
                    return false;
                }
            }
        }
    }
    return true;
}

/*
 * it-IT validation function
 * (Codice fiscale (TIN-IT), persons only)
 * Verify name, birth date and codice catastale validity
 * and calculate check character.
 * Material not in DG-TAXUD document sourced from:
 * 'https://en.wikipedia.org/wiki/Italian_fiscal_code'
 */
/**
 * itItCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of itItCheck
 */
function itItCheck(tin) {
    // Capitalize and split characters into an array for further processing
    var chars = tin.toUpperCase().split('');

    // Check first and last name validity calling itItNameCheck()
    if (!itItNameCheck(chars.slice(0, 3))) {
        return false;
    }
    if (!itItNameCheck(chars.slice(3, 6))) {
        return false;
    }

    // Convert letters in number spaces back to numbers if any
    var numberLocations = [6, 7, 9, 10, 12, 13, 14];
    var numberReplace = {
        L: '0',
        M: '1',
        N: '2',
        P: '3',
        Q: '4',
        R: '5',
        S: '6',
        T: '7',
        U: '8',
        V: '9'
    };
    for (var forOfIndex = 0; forOfIndex < numberLocations.length; forOfIndex += 1) {
        var i = numberLocations[forOfIndex];
        if (chars[i] in numberReplace) {
            chars.splice(i, 1, numberReplace[chars[i]]);
        }
    }

    // Extract month and day, and check date validity
    var monthReplace = {
        A: '01',
        B: '02',
        C: '03',
        D: '04',
        E: '05',
        H: '06',
        L: '07',
        M: '08',
        P: '09',
        R: '10',
        S: '11',
        T: '12'
    };
    var month = monthReplace[chars[8]];
    var day = parseInt(chars[9] + chars[10], 10);
    if (day > 40) {
        day -= 40;
    }
    if (day < 10) {
        day = ('0' + (day));
    }
    var date = (((('' + (chars[6])) + (chars[7]) + ('/')) + (month) + ('/')) + (day));
    if (!isDate(date, 'YY/MM/DD')) {
        return false;
    }

    // Calculate check character by adding up even and odd characters as numbers
    var checksum = 0;
    for (var i4 = 1; i4 < chars.length - 1; i4 += 2) {
        var charToInt = parseInt(chars[i4], 10);
        if (isNaN(charToInt)) {
            charToInt = chars[i4].charCodeAt(0) - 65;
        }
        checksum += charToInt;
    }
    var oddConvert = {
    // Maps of characters at odd places
        A: 1,
        B: 0,
        C: 5,
        D: 7,
        E: 9,
        F: 13,
        G: 15,
        H: 17,
        I: 19,
        J: 21,
        K: 2,
        L: 4,
        M: 18,
        N: 20,
        O: 11,
        P: 3,
        Q: 6,
        R: 8,
        S: 12,
        T: 14,
        U: 16,
        V: 10,
        W: 22,
        X: 25,
        Y: 24,
        Z: 23,
        0: 1,
        1: 0
    };
    for (var i5 = 0; i5 < chars.length - 1; i5 += 2) {
        var charToIntAgain2 = 0;
        if (chars[i5] in oddConvert) {
            charToIntAgain2 = oddConvert[chars[i5]];
        } else {
            var multiplier = parseInt(chars[i5], 10);
            charToIntAgain2 = 2 * multiplier + 1;
            if (multiplier > 4) {
                charToIntAgain2 += 2;
            }
        }
        checksum += charToIntAgain2;
    }
    if (String.fromCharCode(65 + (checksum % 26)) !== chars[15]) {
        return false;
    }
    return true;
}

/*
 * lv-LV validation function
 * (Personas kods (PK), persons only)
 * Check validity of birth date and calculate check (last) digit
 * Support only for old format numbers (not starting with '32', issued before 2017/07/01)
 * Material not in DG TAXUD document sourced from:
 * 'https://boot.ritakafija.lv/forums/index.php?/topic/88314-personas-koda-algoritms-%C4%8Deksumma/'
 */
/**
 * lvLvCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of lvLvCheck
 */
function lvLvCheck(tin) {
    var tinValue = tin;
    tinValue = tinValue.replace(/\W/, '');
    // Extract date from TIN
    var day = tinValue.slice(0, 2);
    if (day !== '32') {
    // No date/checksum check if new format
        var month = tinValue.slice(2, 4);
        if (month !== '00') {
            // No date check if unknown month
            var fullYear = tinValue.slice(4, 6);
            switch (tinValue[6]) {
                case '0':
                    fullYear = ('18' + (fullYear));
                    break;
                case '1':
                    fullYear = ('19' + (fullYear));
                    break;
                default:
                    fullYear = ('20' + (fullYear));
                    break;
            }
            // Check date validity
            var date = ((('' + (fullYear) + ('/')) + (tinValue.slice(2, 4)) + ('/')) + (day));
            if (!isDate(date, 'YYYY/MM/DD')) {
                return false;
            }
        }

        // Calculate check digit
        var checksum = 1101;
        var multipLookup = [1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
        for (var i = 0; i < tinValue.length - 1; i++) {
            checksum -= parseInt(tinValue[i], 10) * multipLookup[i];
        }
        return parseInt(tinValue[10], 10) === checksum % 11;
    }
    return true;
}

/*
 * mt-MT validation function
 * (Identity Card Number or Unique Taxpayer Reference, persons/entities)
 * Verify Identity Card Number structure (no other tests found)
 */
/**
 * mtMtCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of mtMtCheck
 */
function mtMtCheck(tin) {
    if (tin.length !== 9) {
    // No tests for UTR
        var chars = tin.toUpperCase().split('');
        // Fill with zeros if smaller than proper
        while (chars.length < 8) {
            chars.unshift(0);
        }
        // Validate format according to last character
        switch (tin[7]) {
            case 'A':
            case 'P':
                if (parseInt(chars[6], 10) === 0) {
                    return false;
                }
                break;
            default:
            {
                var firstPart = parseInt(chars.join('').slice(0, 5), 10);
                if (firstPart > 32000) {
                    return false;
                }
                var secondPart = parseInt(chars.join('').slice(5, 7), 10);
                if (firstPart === secondPart) {
                    return false;
                }
            }
        }
    }
    return true;
}

/*
 * nl-NL validation function
 * (Burgerservicenummer (BSN) or Rechtspersonen Samenwerkingsverbanden Informatie Nummer (RSIN),
 * persons/entities respectively)
 * Verify TIN validity by calculating check (last) digit (variant of MOD 11)
 */
/**
 * nlNlCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of nlNlCheck
 */
function nlNlCheck(tin) {
    return algorithms.reverseMultiplyAndSum(tin.split('').slice(0, 8).map(function (a) { return parseInt(a, 10); }), 9) % 11 === parseInt(tin[8], 10);
}

/*
 * pl-PL validation function
 * (Powszechny Elektroniczny System Ewidencji Ludności (PESEL)
 * or Numer identyfikacji podatkowej (NIP), persons/entities)
 * Verify TIN validity by validating birth date (PESEL) and calculating check (last) digit
 */
/**
 * plPlCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of plPlCheck
 */
function plPlCheck(tin) {
    // NIP
    if (tin.length === 10) {
    // Calculate last digit by multiplying with lookup
        var lookup = [6, 5, 7, 2, 3, 4, 5, 6, 7];
        var checksum = 0;
        for (var i = 0; i < lookup.length; i++) {
            checksum += parseInt(tin[i], 10) * lookup[i];
        }
        checksum %= 11;
        if (checksum === 10) {
            return false;
        }
        return checksum === parseInt(tin[9], 10);
    }

    // PESEL
    // Extract full year using month
    var fullYear = tin.slice(0, 2);
    var month = parseInt(tin.slice(2, 4), 10);
    if (month > 80) {
        fullYear = ('18' + (fullYear));
        month -= 80;
    } else if (month > 60) {
        fullYear = ('22' + (fullYear));
        month -= 60;
    } else if (month > 40) {
        fullYear = ('21' + (fullYear));
        month -= 40;
    } else if (month > 20) {
        fullYear = ('20' + (fullYear));
        month -= 20;
    } else {
        fullYear = ('19' + (fullYear));
    }
    // Add leading zero to month if needed
    if (month < 10) {
        month = ('0' + (month));
    }
    // Check date validity
    var date = ((('' + (fullYear) + ('/')) + (month) + ('/')) + (tin.slice(4, 6)));
    if (!isDate(date, 'YYYY/MM/DD')) {
        return false;
    }

    // Calculate last digit by multiplying with odd one-digit numbers except 5
    var checksumAgain3 = 0;
    var multiplier = 1;
    for (var i6 = 0; i6 < tin.length - 1; i6++) {
        checksumAgain3 += (parseInt(tin[i6], 10) * multiplier) % 10;
        multiplier += 2;
        if (multiplier > 10) {
            multiplier = 1;
        } else if (multiplier === 5) {
            multiplier += 2;
        }
    }
    checksumAgain3 = 10 - (checksumAgain3 % 10);
    return checksumAgain3 === parseInt(tin[10], 10);
}

/*
 * pt-BR validation function
 * (Cadastro de Pessoas Físicas (CPF, persons)
 * Cadastro Nacional de Pessoas Jurídicas (CNPJ, entities)
 * Both inputs will be validated.
 * CPF accepts formatted (XXX.XXX.XXX-XX) and unformatted input;
 * formatting is stripped before validation.
 * CNPJ supports both numeric (legacy) and alphanumeric format (starting July 2026).
 */

/**
 * cnpjCharToValue.
 *
 * @param {*} char - char value
 * @returns {*} Result of cnpjCharToValue
 */
function cnpjCharToValue(char) {
    return char.charCodeAt(0) - 48;
}

/**
 * validateCnpj.
 *
 * @param {*} cnpj - cnpj value
 * @returns {*} Result of validateCnpj
 */
function validateCnpj(cnpj) {
    // Get the 12 identifier characters and 2 check digits
    var identifiers = cnpj.substring(0, 12).toUpperCase();
    var checkDigits = cnpj.substring(12);

    // Reject CNPJs with all same characters (e.g., '00000000000000', 'AAAAAAAAAAAAAA')
    if (/^(.)\1+$/.test(cnpj.toUpperCase())) {
        return false;
    }

    // Calculate first check digit
    var sum = 0;
    var weight = 5;
    for (var i = 0; i < 12; i++) {
        sum += cnpjCharToValue(identifiers.charAt(i)) * weight;
        weight = weight === 2 ? 9 : weight - 1;
    }
    var remainder = sum % 11;
    var firstDV = remainder < 2 ? 0 : 11 - remainder;
    if (firstDV !== parseInt(checkDigits.charAt(0), 10)) {
        return false;
    }

    // Calculate second check digit (includes first check digit)
    sum = 0;
    weight = 6;
    for (var i7 = 0; i7 < 12; i7++) {
        sum += cnpjCharToValue(identifiers.charAt(i7)) * weight;
        weight = weight === 2 ? 9 : weight - 1;
    }
    sum += firstDV * 2;
    remainder = sum % 11;
    var secondDV = remainder < 2 ? 0 : 11 - remainder;
    return secondDV === parseInt(checkDigits.charAt(1), 10);
}
/**
 * ptBrCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of ptBrCheck
 */
function ptBrCheck(tin) {
    var tinValue = tin;
    // Strip CPF formatting (XXX.XXX.XXX-XX)
    tinValue = tinValue.replace(/[.\-/]/g, '');
    if (tinValue.length === 11) {
        var sum;
        var remainder;
        sum = 0;
        if (
        // Reject known invalid CPFs
            tinValue === '11111111111' || tinValue === '22222222222' || tinValue === '33333333333' || tinValue === '44444444444' || tinValue === '55555555555' || tinValue === '66666666666' || tinValue === '77777777777' || tinValue === '88888888888' || tinValue === '99999999999' || tinValue === '00000000000') return false;
        for (var i = 1; i <= 9; i++) sum += parseInt(tinValue.substring(i - 1, i), 10) * (11 - i);
        remainder = (sum * 10) % 11;
        if (remainder === 10) remainder = 0;
        if (remainder !== parseInt(tinValue.substring(9, 10), 10)) return false;
        sum = 0;
        for (var i8 = 1; i8 <= 10; i8++) sum += parseInt(tinValue.substring(i8 - 1, i8), 10) * (12 - i8);
        remainder = (sum * 10) % 11;
        if (remainder === 10) remainder = 0;
        if (remainder !== parseInt(tinValue.substring(10, 11), 10)) return false;
        return true;
    }

    // CNPJ validation (supports both numeric and alphanumeric formats)
    return validateCnpj(tinValue);
}

/*
 * pt-PT validation function
 * (Número de identificação fiscal (NIF), persons/entities)
 * Verify TIN validity by calculating check (last) digit (variant of MOD 11)
 */
/**
 * ptPtCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of ptPtCheck
 */
function ptPtCheck(tin) {
    var checksum = 11 - (algorithms.reverseMultiplyAndSum(tin.split('').slice(0, 8).map(function (a) { return parseInt(a, 10); }), 9) % 11);
    if (checksum > 9) {
        return parseInt(tin[8], 10) === 0;
    }
    return checksum === parseInt(tin[8], 10);
}

/*
 * ro-RO validation function
 * (Cod Numeric Personal (CNP) or Cod de înregistrare fiscală (CIF),
 * persons only)
 * Verify CNP validity by calculating check (last) digit (test not found for CIF)
 * Material not in DG TAXUD document sourced from:
 * 'https://en.wikipedia.org/wiki/National_identification_number#Romania'
 */
/**
 * roRoCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of roRoCheck
 */
function roRoCheck(tin) {
    if (tin.slice(0, 4) !== '9000') {
    // No test found for this format
    // Extract full year using century digit if possible
        var fullYear = tin.slice(1, 3);
        switch (tin[0]) {
            case '1':
            case '2':
                fullYear = ('19' + (fullYear));
                break;
            case '3':
            case '4':
                fullYear = ('18' + (fullYear));
                break;
            case '5':
            case '6':
                fullYear = ('20' + (fullYear));
                break;
            default:
        }

        // Check date validity
        var date = ((('' + (fullYear) + ('/')) + (tin.slice(3, 5)) + ('/')) + (tin.slice(5, 7)));
        if (date.length === 8) {
            if (!isDate(date, 'YY/MM/DD')) {
                return false;
            }
        } else if (!isDate(date, 'YYYY/MM/DD')) {
            return false;
        }

        // Calculate check digit
        var digits = tin.split('').map(function (a) { return parseInt(a, 10); });
        var multipliers = [2, 7, 9, 1, 4, 6, 3, 5, 8, 2, 7, 9];
        var checksum = 0;
        for (var i = 0; i < multipliers.length; i++) {
            checksum += digits[i] * multipliers[i];
        }
        if (checksum % 11 === 10) {
            return digits[12] === 1;
        }
        return digits[12] === checksum % 11;
    }
    return true;
}

/*
 * sk-SK validation function
 * (Rodné číslo (RČ) or bezvýznamové identifikačné číslo (BIČ), persons only)
 * Checks validity of pre-1954 birth numbers (rodné číslo) only
 * Due to the introduction of the pseudo-random BIČ it is not possible to test
 * post-1954 birth numbers without knowing whether they are BIČ or RČ beforehand
 */
/**
 * skSkCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of skSkCheck
 */
function skSkCheck(tin) {
    var tinValue = tin;
    if (tinValue.length === 9) {
        tinValue = tinValue.replace(/\W/, '');
        if (tinValue.slice(6) === '000') {
            return false;
        } // Three-zero serial not assigned before 1954

        // Extract full year from TIN length
        var fullYear = parseInt(tinValue.slice(0, 2), 10);
        if (fullYear > 53) {
            return false;
        }
        if (fullYear < 10) {
            fullYear = ('190' + (fullYear));
        } else {
            fullYear = ('19' + (fullYear));
        }

        // Extract month from TIN and normalize
        var month = parseInt(tinValue.slice(2, 4), 10);
        if (month > 50) {
            month -= 50;
        }
        if (month < 10) {
            month = ('0' + (month));
        }

        // Check date validity
        var date = ((('' + (fullYear) + ('/')) + (month) + ('/')) + (tinValue.slice(4, 6)));
        if (!isDate(date, 'YYYY/MM/DD')) {
            return false;
        }
    }
    return true;
}

/*
 * sl-SI validation function
 * (Davčna številka, persons/entities)
 * Verify TIN validity by calculating check (last) digit (variant of MOD 11)
 */
/**
 * slSiCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of slSiCheck
 */
function slSiCheck(tin) {
    var checksum = 11 - (algorithms.reverseMultiplyAndSum(tin.split('').slice(0, 7).map(function (a) { return parseInt(a, 10); }), 8) % 11);
    if (checksum === 10) {
        return parseInt(tin[7], 10) === 0;
    }
    return checksum === parseInt(tin[7], 10);
}

/*
 * sv-SE validation function
 * (Personnummer or samordningsnummer, persons only)
 * Checks validity of birth date and calls luhnCheck() to validate check (last) digit
 */
/**
 * svSeCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of svSeCheck
 */
function svSeCheck(tin) {
    // Make copy of TIN and normalize to two-digit year form
    var tinCopy = tin.slice(0);
    if (tin.length > 11) {
        tinCopy = tinCopy.slice(2);
    }

    // Extract date of birth
    var fullYear = '';
    var month = tinCopy.slice(2, 4);
    var day = parseInt(tinCopy.slice(4, 6), 10);
    if (tin.length > 11) {
        fullYear = tin.slice(0, 4);
    } else {
        fullYear = tin.slice(0, 2);
        if (tin.length === 11 && day < 60) {
            // Extract full year from centenarian symbol
            // Should work just fine until year 10000 or so
            var currentYear = new Date().getFullYear().toString();
            var currentCentury = parseInt(currentYear.slice(0, 2), 10);
            currentYear = parseInt(currentYear, 10);
            if (tin[6] === '-') {
                if (parseInt((('' + (currentCentury)) + (fullYear)), 10) > currentYear) {
                    fullYear = (('' + (currentCentury - 1)) + (fullYear));
                } else {
                    fullYear = (('' + (currentCentury)) + (fullYear));
                }
            } else {
                fullYear = (('' + (currentCentury - 1)) + (fullYear));
                if (currentYear - parseInt(fullYear, 10) < 100) {
                    return false;
                }
            }
        }
    }

    // Normalize day and check date validity
    if (day > 60) {
        day -= 60;
    }
    if (day < 10) {
        day = ('0' + (day));
    }
    var date = ((('' + (fullYear) + ('/')) + (month) + ('/')) + (day));
    if (date.length === 8) {
        if (!isDate(date, 'YY/MM/DD')) {
            return false;
        }
    } else if (!isDate(date, 'YYYY/MM/DD')) {
        return false;
    }
    return algorithms.luhnCheck(tin.replace(/\W/, ''));
}

/**
 * ukUaCheck.
 *
 * @param {*} tin - tin value
 * @returns {*} Result of ukUaCheck
 */
function ukUaCheck(tin) {
    // Calculate check digit
    var digits = tin.split('').map(function (a) { return parseInt(a, 10); });
    var multipliers = [-1, 5, 7, 9, 4, 6, 10, 5, 7];
    var checksum = 0;
    for (var i = 0; i < multipliers.length; i++) {
        checksum += digits[i] * multipliers[i];
    }
    return checksum % 11 === 10 ? digits[9] === 0 : digits[9] === checksum % 11;
}

// Locale lookup objects

/*
 * Tax id regex formats for various locales
 *
 * Where not explicitly specified in DG-TAXUD document both
 * uppercase and lowercase letters are acceptable.
 */
var taxIdFormat = {
    'bg-BG': /^\d{10}$/,
    'cs-CZ': /^\d{6}\/{0,1}\d{3,4}$/,
    'de-AT': /^\d{9}$/,
    'de-DE': /^[1-9]\d{10}$/,
    'dk-DK': /^\d{6}-{0,1}\d{4}$/,
    'el-CY': /^[09]\d{7}[A-Z]$/,
    'el-GR': /^([0-4]|[7-9])\d{8}$/,
    'en-CA': /^\d{9}$/,
    'en-GB': /^\d{10}$|^(?!GB|NK|TN|ZZ)(?![DFIQUV])[A-Z](?![DFIQUVO])[A-Z]\d{6}[ABCD ]$/i,
    'en-IE': /^\d{7}[A-W][A-IW]{0,1}$/i,
    'en-US': /^\d{2}[- ]{0,1}\d{7}$/,
    'es-AR': /(20|23|24|27|30|33|34)[0-9]{8}[0-9]/,
    'es-ES': /^(\d{0,8}|[XYZKLM]\d{7})[A-HJ-NP-TV-Z]$/i,
    'et-EE': /^[1-6]\d{6}(00[1-9]|0[1-9][0-9]|[1-6][0-9]{2}|70[0-9]|710)\d$/,
    'fi-FI': /^\d{6}[-+A]\d{3}[0-9A-FHJ-NPR-Y]$/i,
    'fr-BE': /^\d{11}$/,
    'fr-FR': /^[0-3]\d{12}$|^[0-3]\d\s\d{2}(\s\d{3}){3}$/,
    // Conforms both to official spec and provided example
    'fr-LU': /^\d{13}$/,
    'hr-HR': /^\d{11}$/,
    'hu-HU': /^8\d{9}$/,
    'it-IT': /^[A-Z]{6}[L-NP-V0-9]{2}[A-EHLMPRST][L-NP-V0-9]{2}[A-ILMZ][L-NP-V0-9]{3}[A-Z]$/i,
    'lv-LV': /^\d{6}-{0,1}\d{5}$/,
    // Conforms both to DG TAXUD spec and original research
    'mt-MT': /^\d{3,7}[APMGLHBZ]$|^([1-8])\1\d{7}$/i,
    'nl-NL': /^\d{9}$/,
    'pl-PL': /^\d{10,11}$/,
    'pt-BR': /(?:^\d{3}\.\d{3}\.\d{3}-\d{2}$)|(?:^\d{11}$)|(?:^[A-Z0-9]{12}\d{2}$)/i,
    'pt-PT': /^\d{9}$/,
    'ro-RO': /^\d{13}$/,
    'sk-SK': /^\d{6}\/{0,1}\d{3,4}$/,
    'sl-SI': /^[1-9]\d{7}$/,
    'sv-SE': /^(\d{6}[-+]{0,1}\d{4}|(18|19|20)\d{6}[-+]{0,1}\d{4})$/,
    'uk-UA': /^\d{10}$/
};
// taxIdFormat locale aliases
taxIdFormat['lb-LU'] = taxIdFormat['fr-LU'];
taxIdFormat['lt-LT'] = taxIdFormat['et-EE'];
taxIdFormat['nl-BE'] = taxIdFormat['fr-BE'];
taxIdFormat['fr-CA'] = taxIdFormat['en-CA'];

// Algorithmic tax id check functions for various locales
var taxIdCheck = {
    'bg-BG': bgBgCheck,
    'cs-CZ': csCzCheck,
    'de-AT': deAtCheck,
    'de-DE': deDeCheck,
    'dk-DK': dkDkCheck,
    'el-CY': elCyCheck,
    'el-GR': elGrCheck,
    'en-CA': isCanadianSIN,
    'en-IE': enIeCheck,
    'en-US': enUsCheck,
    'es-AR': esArCheck,
    'es-ES': esEsCheck,
    'et-EE': etEeCheck,
    'fi-FI': fiFiCheck,
    'fr-BE': frBeCheck,
    'fr-FR': frFrCheck,
    'fr-LU': frLuCheck,
    'hr-HR': hrHrCheck,
    'hu-HU': huHuCheck,
    'it-IT': itItCheck,
    'lv-LV': lvLvCheck,
    'mt-MT': mtMtCheck,
    'nl-NL': nlNlCheck,
    'pl-PL': plPlCheck,
    'pt-BR': ptBrCheck,
    'pt-PT': ptPtCheck,
    'ro-RO': roRoCheck,
    'sk-SK': skSkCheck,
    'sl-SI': slSiCheck,
    'sv-SE': svSeCheck,
    'uk-UA': ukUaCheck
};
// taxIdCheck locale aliases
taxIdCheck['lb-LU'] = taxIdCheck['fr-LU'];
taxIdCheck['lt-LT'] = taxIdCheck['et-EE'];
taxIdCheck['nl-BE'] = taxIdCheck['fr-BE'];
taxIdCheck['fr-CA'] = taxIdCheck['en-CA'];

// Regexes for locales where characters should be omitted before checking format
var allsymbols = /[-\\/!@#$%^&*()+=[\]]+/g;
var sanitizeRegexes = {
    'de-AT': allsymbols,
    'de-DE': /[/\\]/g,
    'fr-BE': allsymbols
};
// sanitizeRegexes locale aliases
sanitizeRegexes['nl-BE'] = sanitizeRegexes['fr-BE'];

/*
 * Validator function
 * Return true if the passed string is a valid tax identification number
 * for the specified locale.
 * Throw an error exception if the locale is not supported.
 */
/**
 * isTaxID.
 *
 * @param {*} str - str value
 * @returns {*} Result of isTaxID
 */
function isTaxID(str) {
    var locale = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'en-US';
    assertString(str);
    // Copy TIN to avoid replacement if sanitized
    var strcopy = str.slice(0);
    if (locale in taxIdFormat) {
        if (locale in sanitizeRegexes) {
            strcopy = strcopy.replace(sanitizeRegexes[locale], '');
        }
        if (!taxIdFormat[locale].test(strcopy)) {
            return false;
        }
        if (locale in taxIdCheck) {
            return taxIdCheck[locale](strcopy);
        }
        // Fallthrough; not all locales have algorithmic checks
        return true;
    }
    throw new Error(("Invalid locale '" + (locale) + ("'")));
}
module.exports = isTaxID;
