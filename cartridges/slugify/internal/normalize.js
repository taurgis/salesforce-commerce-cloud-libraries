'use strict';

/**
 * Canonical compositions used when String.prototype.normalize is missing.
 * Keys are base character plus combining mark.
 * @type {Object}
 */
var COMPOSITIONS = {
    À: '\u00C0',
    Á: '\u00C1',
    Â: '\u00C2',
    Ã: '\u00C3',
    Ä: '\u00C4',
    Å: '\u00C5',
    Ç: '\u00C7',
    È: '\u00C8',
    É: '\u00C9',
    Ê: '\u00CA',
    Ë: '\u00CB',
    Ì: '\u00CC',
    Í: '\u00CD',
    Î: '\u00CE',
    Ï: '\u00CF',
    Ñ: '\u00D1',
    Ò: '\u00D2',
    Ó: '\u00D3',
    Ô: '\u00D4',
    Õ: '\u00D5',
    Ö: '\u00D6',
    Ù: '\u00D9',
    Ú: '\u00DA',
    Û: '\u00DB',
    Ü: '\u00DC',
    Ý: '\u00DD',
    à: '\u00E0',
    á: '\u00E1',
    â: '\u00E2',
    ã: '\u00E3',
    ä: '\u00E4',
    å: '\u00E5',
    ç: '\u00E7',
    è: '\u00E8',
    é: '\u00E9',
    ê: '\u00EA',
    ë: '\u00EB',
    ì: '\u00EC',
    í: '\u00ED',
    î: '\u00EE',
    ï: '\u00EF',
    ñ: '\u00F1',
    ò: '\u00F2',
    ó: '\u00F3',
    ô: '\u00F4',
    õ: '\u00F5',
    ö: '\u00F6',
    ù: '\u00F9',
    ú: '\u00FA',
    û: '\u00FB',
    ü: '\u00FC',
    ý: '\u00FD',
    ÿ: '\u00FF'
};

/**
 * Compose a string to NFC. Uses the platform normalizer when it exists.
 *
 * @param {string} value - input text
 * @returns {string} composed text
 */
function normalize(value) {
    var out;
    var i;
    var pair;
    var composed;
    if (typeof value.normalize === 'function') {
        return value.normalize();
    }
    out = '';
    for (i = 0; i < value.length; i += 1) {
        if (i + 1 < value.length) {
            pair = value.charAt(i) + value.charAt(i + 1);
            composed = COMPOSITIONS[pair];
            if (composed) {
                out += composed;
                i += 1;
            } else {
                out += value.charAt(i);
            }
        } else {
            out += value.charAt(i);
        }
    }
    return out;
}

module.exports = normalize;
