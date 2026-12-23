'use strict';

var assertString = require('./lib/util/assertString');
var includes = require('./lib/util/includesArray');
var isInt = require('./isInt');
var arrayFrom = require('./lib/util/arrayFrom');
var endsWith = require('./lib/util/endsWith');
var validators = {
    PL: function (str) {
        assertString(str);
        var weightOfDigits = {
            1: 1,
            2: 3,
            3: 7,
            4: 9,
            5: 1,
            6: 3,
            7: 7,
            8: 9,
            9: 1,
            10: 3,
            11: 0
        };
        if (str != null && str.length === 11 && isInt(str, {
            allow_leading_zeroes: true
        })) {
            var digits = str.split('').slice(0, -1);
            var sum = digits.reduce(function (acc, digit, index) { return acc + Number(digit) * weightOfDigits[index + 1]; }, 0);
            var modulo = sum % 10;
            var lastDigit = Number(str.charAt(str.length - 1));
            if (((modulo === 0) && (lastDigit === 0)) || (lastDigit === (10 - modulo))) {
                return true;
            }
        }
        return false;
    },
    ES: function (str) {
        assertString(str);
        var DNI = /^[0-9X-Z][0-9]{7}[TRWAGMYFPDXBNJZSQVHLCKE]$/;
        var charsValue = {
            X: 0,
            Y: 1,
            Z: 2
        };
        var controlDigits = ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B', 'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E'];

        // sanitize user input
        var sanitized = str.trim().toUpperCase();

        // validate the data structure
        if (!DNI.test(sanitized)) {
            return false;
        }

        // validate the control digit
        var number = sanitized.slice(0, -1).replace(/[X,Y,Z]/g, function (char) { return charsValue[char]; });
        return endsWith(sanitized, controlDigits[number % 23]);
    },
    FI: function (str) {
    // https://dvv.fi/en/personal-identity-code#:~:text=control%20character%20for%20a-,personal,-identity%20code%20calculated
        assertString(str);
        if (str.length !== 11) {
            return false;
        }
        if (!str.match(/^\d{6}[-A+]\d{3}[0-9ABCDEFHJKLMNPRSTUVWXY]{1}$/)) {
            return false;
        }
        var checkDigits = '0123456789ABCDEFHJKLMNPRSTUVWXY';
        var idAsNumber = parseInt(str.slice(0, 6), 10) * 1000 + parseInt(str.slice(7, 10), 10);
        var remainder = idAsNumber % 31;
        var checkDigit = checkDigits[remainder];
        return checkDigit === str.slice(10, 11);
    },
    IN: function (str) {
        var DNI = /^[1-9]\d{3}\s?\d{4}\s?\d{4}$/;

        // multiplication table
        var d = [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 2, 3, 4, 0, 6, 7, 8, 9, 5], [2, 3, 4, 0, 1, 7, 8, 9, 5, 6], [3, 4, 0, 1, 2, 8, 9, 5, 6, 7], [4, 0, 1, 2, 3, 9, 5, 6, 7, 8], [5, 9, 8, 7, 6, 0, 4, 3, 2, 1], [6, 5, 9, 8, 7, 1, 0, 4, 3, 2], [7, 6, 5, 9, 8, 2, 1, 0, 4, 3], [8, 7, 6, 5, 9, 3, 2, 1, 0, 4], [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]];

        // permutation table
        var p = [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 5, 7, 6, 2, 8, 3, 0, 9, 4], [5, 8, 0, 3, 7, 9, 6, 1, 4, 2], [8, 9, 1, 6, 0, 4, 3, 5, 2, 7], [9, 4, 5, 3, 1, 2, 6, 8, 7, 0], [4, 2, 8, 6, 5, 7, 3, 9, 0, 1], [2, 7, 9, 3, 8, 0, 6, 4, 1, 5], [7, 0, 4, 6, 9, 1, 3, 2, 5, 8]];

        // sanitize user input
        var sanitized = str.trim();

        // validate the data structure
        if (!DNI.test(sanitized)) {
            return false;
        }
        var c = 0;
        var invertedArray = sanitized.replace(/\s/g, '').split('').map(Number).reverse();
        invertedArray.forEach(function (val, i) {
            c = d[c][p[i % 8][val]];
        });
        return c === 0;
    },
    IR: function (str) {
        var strValue = str;
        if (!strValue.match(/^\d{10}$/)) return false;
        strValue = ('0000' + (strValue)).slice(strValue.length - 6);
        if (parseInt(strValue.slice(3, 9), 10) === 0) return false;
        var lastNumber = parseInt(strValue.slice(9, 10), 10);
        var sum = 0;
        for (var i = 0; i < 9; i++) {
            sum += parseInt(strValue.slice(i, i + 1), 10) * (10 - i);
        }
        sum %= 11;
        return ((sum < 2) && (lastNumber === sum)) || ((sum >= 2) && (lastNumber === (11 - sum)));
    },
    IT: function IT(str) {
        if (str.length !== 9) return false;
        if (str === 'CA00000AA') return false; // https://it.wikipedia.org/wiki/Carta_d%27identit%C3%A0_elettronica_italiana
        return str.search(/C[A-Z]\d{5}[A-Z]{2}/i) > -1;
    },
    NO: function (str) {
        var sanitized = str.trim();
        if (isNaN(Number(sanitized))) return false;
        if (sanitized.length !== 11) return false;
        if (sanitized === '00000000000') return false;

        // https://no.wikipedia.org/wiki/F%C3%B8dselsnummer
        var f = sanitized.split('').map(Number);
        var k1 = ((11 - ((((3 * f[0]) + (7 * f[1]) + (6 * f[2]) + (1 * f[3]) + (8 * f[4]) + (9 * f[5]) + (4 * f[6]) + (5 * f[7]) + (2 * f[8]))) % 11))) % 11;
        var k2 = ((11 - ((((5 * f[0]) + (4 * f[1]) + (3 * f[2]) + (2 * f[3]) + (7 * f[4]) + (6 * f[5]) + (5 * f[6]) + (4 * f[7]) + (3 * f[8]) + (2 * k1))) % 11))) % 11;
        if (k1 !== f[9] || k2 !== f[10]) return false;
        return true;
    },
    TH: function (str) {
        if (!str.match(/^[1-8]\d{12}$/)) return false;

        // validate check digit
        var sum = 0;
        for (var i = 0; i < 12; i++) {
            sum += parseInt(str[i], 10) * (13 - i);
        }
        return str[12] === (((11 - (sum % 11))) % 10).toString();
    },
    LK: function (str) {
        var oldNic = /^[1-9]\d{8}[vx]$/i;
        var newNic = /^[1-9]\d{11}$/i;
        if (str.length === 10 && oldNic.test(str)) return true;
        if (str.length === 12 && newNic.test(str)) return true;
        return false;
    },
    'he-IL': function (str) {
        var DNI = /^\d{9}$/;

        // sanitize user input
        var sanitized = str.trim();

        // validate the data structure
        if (!DNI.test(sanitized)) {
            return false;
        }
        var id = sanitized;
        var sum = 0;
        var incNum;
        for (var i = 0; i < id.length; i++) {
            incNum = Number(id[i]) * (((i % 2) + 1)); // Multiply number by 1 or 2
            sum += incNum > 9 ? incNum - 9 : incNum; // Sum the digits up and add to total
        }
        return sum % 10 === 0;
    },
    'ar-LY': function (str) {
    // Libya National Identity Number NIN is 12 digits, the first digit is either 1 or 2
        var NIN = /^(1|2)\d{11}$/;

        // sanitize user input
        var sanitized = str.trim();
        return NIN.test(sanitized);
    },
    'ar-TN': function (str) {
        var DNI = /^\d{8}$/;

        // sanitize user input
        var sanitized = str.trim();
        return DNI.test(sanitized);
    },
    'zh-CN': function (str) {
        var provincesAndCities = ['11',
            // 北京
            '12',
            // 天津
            '13',
            // 河北
            '14',
            // 山西
            '15',
            // 内蒙古
            '21',
            // 辽宁
            '22',
            // 吉林
            '23',
            // 黑龙江
            '31',
            // 上海
            '32',
            // 江苏
            '33',
            // 浙江
            '34',
            // 安徽
            '35',
            // 福建
            '36',
            // 江西
            '37',
            // 山东
            '41',
            // 河南
            '42',
            // 湖北
            '43',
            // 湖南
            '44',
            // 广东
            '45',
            // 广西
            '46',
            // 海南
            '50',
            // 重庆
            '51',
            // 四川
            '52',
            // 贵州
            '53',
            // 云南
            '54',
            // 西藏
            '61',
            // 陕西
            '62',
            // 甘肃
            '63',
            // 青海
            '64',
            // 宁夏
            '65',
            // 新疆
            '71',
            // 台湾
            '81',
            // 香港
            '82',
            // 澳门
            '91' // 国外
        ];
        var powers = ['7', '9', '10', '5', '8', '4', '2', '1', '6', '3', '7', '9', '10', '5', '8', '4', '2'];
        var parityBit = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2'];
        var checkAddressCode = function (addressCode) { return includes(provincesAndCities, addressCode); };
        var checkBirthDayCode = function (birDayCode) {
            var yyyy = parseInt(birDayCode.substring(0, 4), 10);
            var mm = parseInt(birDayCode.substring(4, 6), 10);
            var dd = parseInt(birDayCode.substring(6), 10);
            var xdata = new Date(yyyy, mm - 1, dd);
            if (xdata > new Date()) {
                return false;
            }
            if (xdata.getFullYear() === yyyy && xdata.getMonth() === mm - 1 && xdata.getDate() === dd) {
                return true;
            }
            return false;
        };
        var getParityBit = function (idCardNo) {
            var id17 = idCardNo.substring(0, 17);
            var power = 0;
            for (var i = 0; i < 17; i++) {
                power += parseInt(id17.charAt(i), 10) * parseInt(powers[i], 10);
            }
            var mod = power % 11;
            return parityBit[mod];
        };
        var checkParityBit = function (idCardNo) { return getParityBit(idCardNo) === idCardNo.charAt(17).toUpperCase(); };
        var check15IdCardNo = function (idCardNo) {
            var check = /^[1-9]\d{7}((0[1-9])|(1[0-2]))((0[1-9])|([1-2][0-9])|(3[0-1]))\d{3}$/.test(idCardNo);
            if (!check) return false;
            var addressCode = idCardNo.substring(0, 2);
            check = checkAddressCode(addressCode);
            if (!check) return false;
            var birDayCode = ('19' + (idCardNo.substring(6, 12)));
            check = checkBirthDayCode(birDayCode);
            if (!check) return false;
            return true;
        };
        var check18IdCardNo = function (idCardNo) {
            var check = /^[1-9]\d{5}[1-9]\d{3}((0[1-9])|(1[0-2]))((0[1-9])|([1-2][0-9])|(3[0-1]))\d{3}(\d|x|X)$/.test(idCardNo);
            if (!check) return false;
            var addressCode = idCardNo.substring(0, 2);
            check = checkAddressCode(addressCode);
            if (!check) return false;
            var birDayCode = idCardNo.substring(6, 14);
            check = checkBirthDayCode(birDayCode);
            if (!check) return false;
            return checkParityBit(idCardNo);
        };
        var checkIdCardNo = function (idCardNo) {
            var check = /^\d{15}|(\d{17}(\d|x|X))$/.test(idCardNo);
            if (!check) return false;
            if (idCardNo.length === 15) {
                return check15IdCardNo(idCardNo);
            }
            return check18IdCardNo(idCardNo);
        };
        return checkIdCardNo(str);
    },
    'zh-HK': function (str) {
        var strValue = str;
        // sanitize user input
        strValue = strValue.trim();

        // HKID number starts with 1 or 2 letters, followed by 6 digits,
        // then a checksum contained in square / round brackets or nothing
        var regexHKID = /^[A-Z]{1,2}[0-9]{6}((\([0-9A]\))|(\[[0-9A]\])|([0-9A]))$/;
        var regexIsDigit = /^[0-9]$/;

        // convert the user input to all uppercase and apply regex
        strValue = strValue.toUpperCase();
        if (!regexHKID.test(strValue)) return false;
        strValue = strValue.replace(/\[|\]|\(|\)/g, '');
        if (strValue.length === 8) strValue = ('3' + (strValue));
        var checkSumVal = 0;
        for (var i = 0; i <= 7; i++) {
            var convertedChar;
            if (!regexIsDigit.test(strValue[i])) convertedChar = (strValue[i].charCodeAt(0) - 55) % 11; else convertedChar = strValue[i];
            checkSumVal += convertedChar * (9 - i);
        }
        checkSumVal %= 11;
        var checkSumConverted;
        if (checkSumVal === 0) checkSumConverted = '0'; else if (checkSumVal === 1) checkSumConverted = 'A'; else checkSumConverted = String(11 - checkSumVal);
        if (checkSumConverted === strValue[strValue.length - 1]) return true;
        return false;
    },
    'zh-TW': function (str) {
        var ALPHABETCODES = {
            A: 10,
            B: 11,
            C: 12,
            D: 13,
            E: 14,
            F: 15,
            G: 16,
            H: 17,
            I: 34,
            J: 18,
            K: 19,
            L: 20,
            M: 21,
            N: 22,
            O: 35,
            P: 23,
            Q: 24,
            R: 25,
            S: 26,
            T: 27,
            U: 28,
            V: 29,
            W: 32,
            X: 30,
            Y: 31,
            Z: 33
        };
        var sanitized = str.trim().toUpperCase();
        if (!/^[A-Z][0-9]{9}$/.test(sanitized)) return false;
        return arrayFrom(sanitized).reduce(function (sum, number, index) {
            if (index === 0) {
                var code = ALPHABETCODES[number];
                return ((code % 10) * 9) + Math.floor(code / 10);
            }
            if (index === 9) {
                return (((10 - (sum % 10) - Number(number))) % 10) === 0;
            }
            return sum + Number(number) * (9 - index);
        }, 0);
    },
    PK: function (str) {
    // Pakistani National Identity Number CNIC is 13 digits
        var CNIC = /^[1-7][0-9]{4}-[0-9]{7}-[1-9]$/;

        // sanitize user input
        var sanitized = str.trim();

        // validate the data structure
        return CNIC.test(sanitized);
    }
};
/**
 * isIdentityCard.
 *
 * @param {*} str - str value
 * @param {*} locale - locale value
 * @returns {*} Result of isIdentityCard
 */
function isIdentityCard(str, locale) {
    assertString(str);
    if (locale in validators) {
        return validators[locale](str);
    }
    if (locale === 'any') {
        var forInKeys = Object.keys(validators);
        for (var forInIndex = 0; forInIndex < forInKeys.length; forInIndex += 1) {
            var key = forInKeys[forInIndex];
            // https://github.com/gotwarlost/istanbul/blob/master/ignoring-code-for-coverage.md#ignoring-code-for-coverage-purposes
            // istanbul ignore else
            if (Object.prototype.hasOwnProperty.call(validators, key)) {
                var validator = validators[key];
                if (validator(str)) {
                    return true;
                }
            }
        }
        return false;
    }
    throw new Error(("Invalid locale '" + (locale) + ("'")));
}
module.exports = isIdentityCard;
