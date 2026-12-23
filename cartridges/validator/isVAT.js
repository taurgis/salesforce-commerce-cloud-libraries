'use strict';

var algorithms = require('./lib/util/algorithms');
var assertString = require('./lib/util/assertString');
var AU = function (str) {
    var strValue = str;
    var match = strValue.match(/^(AU)?(\d{11})$/);
    if (!match) {
        return false;
    }
    // @see {@link https://abr.business.gov.au/Help/AbnFormat}
    var weights = [10, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
    strValue = strValue.replace(/^AU/, '');
    var ABN = (parseInt(strValue.slice(0, 1), 10) - 1).toString() + strValue.slice(1);
    var total = 0;
    for (var i = 0; i < 11; i++) {
        total += weights[i] * ABN.charAt(i);
    }
    return total !== 0 && total % 89 === 0;
};
var CH = function (str) {
    // @see {@link https://www.ech.ch/de/ech/ech-0097/5.2.0}
    var hasValidCheckNumber = function (digits) {
        var lastDigit = digits.pop(); // used as check number
        var weights = [5, 4, 3, 2, 7, 6, 5, 4];
        var calculatedCheckNumber = ((11 - (digits.reduce(function (acc, el, idx) { return acc + (el * weights[idx]); }, 0) % 11))) % 11;
        return lastDigit === calculatedCheckNumber;
    };

    // @see {@link https://www.estv.admin.ch/estv/de/home/mehrwertsteuer/uid/mwst-uid-nummer.html}
    return /^(CHE[- ]?)?(\d{9}|(\d{3}\.\d{3}\.\d{3})|(\d{3} \d{3} \d{3})) ?(TVA|MWST|IVA)?$/.test(str) && hasValidCheckNumber(str.match(/\d/g).map(function (el) { return +el; }));
};
var PT = function (str) {
    var match = str.match(/^(PT)?(\d{9})$/);
    if (!match) {
        return false;
    }
    var tin = match[2];
    var checksum = 11 - (algorithms.reverseMultiplyAndSum(tin.split('').slice(0, 8).map(function (a) { return parseInt(a, 10); }), 9) % 11);
    if (checksum > 9) {
        return parseInt(tin[8], 10) === 0;
    }
    return checksum === parseInt(tin[8], 10);
};
var vatMatchers = {
    /*
  * European Union VAT identification numbers
  */
    AT: function (str) { return /^(AT)?U\d{8}$/.test(str); },
    BE: function (str) { return /^(BE)?\d{10}$/.test(str); },
    BG: function (str) { return /^(BG)?\d{9,10}$/.test(str); },
    HR: function (str) { return /^(HR)?\d{11}$/.test(str); },
    CY: function (str) { return /^(CY)?\w{9}$/.test(str); },
    CZ: function (str) { return /^(CZ)?\d{8,10}$/.test(str); },
    DK: function (str) { return /^(DK)?\d{8}$/.test(str); },
    EE: function (str) { return /^(EE)?\d{9}$/.test(str); },
    FI: function (str) { return /^(FI)?\d{8}$/.test(str); },
    FR: function (str) { return /^(FR)([A-Z0-9]{2}\d{9})$/.test(str); },
    DE: function (str) { return /^(DE)?\d{9}$/.test(str); },
    EL: function (str) { return /^(EL)?\d{9}$/.test(str); },
    HU: function (str) { return /^(HU)?\d{8}$/.test(str); },
    IE: function (str) { return /^(IE)?\d{7}\w{1}(W)?$/.test(str); },
    IT: function (str) { return /^(IT)?\d{11}$/.test(str); },
    LV: function (str) { return /^(LV)?\d{11}$/.test(str); },
    LT: function (str) { return /^(LT)?\d{9,12}$/.test(str); },
    LU: function (str) { return /^(LU)?\d{8}$/.test(str); },
    MT: function (str) { return /^(MT)?\d{8}$/.test(str); },
    NL: function (str) { return /^(NL)?\d{9}B\d{2}$/.test(str); },
    PL: function (str) { return /^(PL)?(\d{10}|(\d{3}-\d{3}-\d{2}-\d{2})|(\d{3}-\d{2}-\d{2}-\d{3}))$/.test(str); },
    PT,
    RO: function (str) { return /^(RO)?\d{2,10}$/.test(str); },
    SK: function (str) { return /^(SK)?\d{10}$/.test(str); },
    SI: function (str) { return /^(SI)?\d{8}$/.test(str); },
    ES: function (str) { return /^(ES)?\w\d{7}[A-Z]$/.test(str); },
    SE: function (str) { return /^(SE)?\d{12}$/.test(str); },
    /*
  * VAT numbers of non-EU countries
  */
    AL: function (str) { return /^(AL)?\w{9}[A-Z]$/.test(str); },
    MK: function (str) { return /^(MK)?\d{13}$/.test(str); },
    AU,
    BY: function (str) { return /^(УНП )?\d{9}$/.test(str); },
    CA: function (str) { return /^(CA)?\d{9}$/.test(str); },
    IS: function (str) { return /^(IS)?\d{5,6}$/.test(str); },
    IN: function (str) { return /^(IN)?\d{15}$/.test(str); },
    ID: function (str) { return /^(ID)?(\d{15}|(\d{2}.\d{3}.\d{3}.\d{1}-\d{3}.\d{3}))$/.test(str); },
    IL: function (str) { return /^(IL)?\d{9}$/.test(str); },
    KZ: function (str) { return /^(KZ)?\d{12}$/.test(str); },
    NZ: function (str) { return /^(NZ)?\d{9}$/.test(str); },
    NG: function (str) { return /^(NG)?(\d{12}|(\d{8}-\d{4}))$/.test(str); },
    NO: function (str) { return /^(NO)?\d{9}MVA$/.test(str); },
    PH: function (str) { return /^(PH)?(\d{12}|\d{3} \d{3} \d{3} \d{3})$/.test(str); },
    RU: function (str) { return /^(RU)?(\d{10}|\d{12})$/.test(str); },
    SM: function (str) { return /^(SM)?\d{5}$/.test(str); },
    SA: function (str) { return /^(SA)?\d{15}$/.test(str); },
    RS: function (str) { return /^(RS)?\d{9}$/.test(str); },
    CH,
    TR: function (str) { return /^(TR)?\d{10}$/.test(str); },
    UA: function (str) { return /^(UA)?\d{12}$/.test(str); },
    GB: function (str) { return /^GB((\d{3} \d{4} ([0-8][0-9]|9[0-6]))|(\d{9} \d{3})|(((GD[0-4])|(HA[5-9]))[0-9]{2}))$/.test(str); },
    UZ: function (str) { return /^(UZ)?\d{9}$/.test(str); },
    /*
  * VAT numbers of Latin American countries
  */
    AR: function (str) { return /^(AR)?\d{11}$/.test(str); },
    BO: function (str) { return /^(BO)?\d{7}$/.test(str); },
    BR: function (str) { return /^(BR)?((\d{2}.\d{3}.\d{3}\/\d{4}-\d{2})|(\d{3}.\d{3}.\d{3}-\d{2}))$/.test(str); },
    CL: function (str) { return /^(CL)?\d{8}-\d{1}$/.test(str); },
    CO: function (str) { return /^(CO)?\d{10}$/.test(str); },
    CR: function (str) { return /^(CR)?\d{9,12}$/.test(str); },
    EC: function (str) { return /^(EC)?\d{13}$/.test(str); },
    SV: function (str) { return /^(SV)?\d{4}-\d{6}-\d{3}-\d{1}$/.test(str); },
    GT: function (str) { return /^(GT)?\d{7}-\d{1}$/.test(str); },
    HN: function (str) { return /^(HN)?$/.test(str); },
    MX: function (str) { return /^(MX)?\w{3,4}\d{6}\w{3}$/.test(str); },
    NI: function (str) { return /^(NI)?\d{3}-\d{6}-\d{4}\w{1}$/.test(str); },
    PA: function (str) { return /^(PA)?$/.test(str); },
    PY: function (str) { return /^(PY)?\d{6,8}-\d{1}$/.test(str); },
    PE: function (str) { return /^(PE)?\d{11}$/.test(str); },
    DO: function (str) { return /^(DO)?(\d{11}|(\d{3}-\d{7}-\d{1})|[1,4,5]{1}\d{8}|([1,4,5]{1})-\d{2}-\d{5}-\d{1})$/.test(str); },
    UY: function (str) { return /^(UY)?\d{12}$/.test(str); },
    VE: function (str) { return /^(VE)?[J,G,V,E]{1}-(\d{9}|(\d{8}-\d{1}))$/.test(str); }
};
/**
 * isVAT.
 *
 * @param {*} str - str value
 * @param {*} countryCode - countryCode value
 * @returns {*} Result of isVAT
 */
function isVAT(str, countryCode) {
    assertString(str);
    assertString(countryCode);
    if (countryCode in vatMatchers) {
        return vatMatchers[countryCode](str);
    }
    throw new Error(("Invalid country code: '" + (countryCode) + ("'")));
}
module.exports = isVAT;
module.exports.vatMatchers = vatMatchers;
