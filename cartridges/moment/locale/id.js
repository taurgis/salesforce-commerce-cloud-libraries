'use strict';

//! moment.js locale configuration
//! locale : Indonesian [id]
//! author : Mohammad Satrio Utomo : https://github.com/tyok
//! reference: http://id.wikisource.org/wiki/Pedoman_Umum_Ejaan_Bahasa_Indonesia_yang_Disempurnakan

var moment = require('../moment.js');

var monthsParse = [];
var longMonthsParse = [];
var shortMonthsParse = [];

monthsParse[7] = /^agustus|^agu|^agt/i;
longMonthsParse[7] = /^agustus$/i;
shortMonthsParse[7] = /^agu$|^agt$/i;

module.exports = moment.defineLocale('id', {
    months: 'Januari_Februari_Maret_April_Mei_Juni_Juli_Agustus_September_Oktober_November_Desember'.split(
        '_'
    ),
    monthsShort: 'Jan_Feb_Mar_Apr_Mei_Jun_Jul_Agu_Sep_Okt_Nov_Des'.split('_'),
    monthsParse: monthsParse,
    longMonthsParse: longMonthsParse,
    shortMonthsParse: shortMonthsParse,
    weekdays: 'Minggu_Senin_Selasa_Rabu_Kamis_Jumat_Sabtu'.split('_'),
    weekdaysShort: 'Min_Sen_Sel_Rab_Kam_Jum_Sab'.split('_'),
    weekdaysMin: 'Mg_Sn_Sl_Rb_Km_Jm_Sb'.split('_'),
    longDateFormat: {
        LT: 'HH.mm',
        LTS: 'HH.mm.ss',
        L: 'DD/MM/YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY [pukul] HH.mm',
        LLLL: 'dddd, D MMMM YYYY [pukul] HH.mm'
    },
    meridiemParse: /pagi|siang|sore|malam/,
    meridiemHour: function (hour, meridiem) {
        var hourLocal = hour;
        if (hourLocal === 12) {
            hourLocal = 0;
        }
        if (meridiem === 'pagi') {
            return hourLocal;
        } if (meridiem === 'siang') {
            return hourLocal >= 11 ? hourLocal : hourLocal + 12;
        } if (meridiem === 'sore' || meridiem === 'malam') {
            return hourLocal + 12;
        }
        return undefined;
    },
    meridiem: function (hours, minutes, isLower) {
        if (minutes || isLower) {
            // Callback keeps the upstream argument list.
        }
        if (hours < 11) {
            return 'pagi';
        } if (hours < 15) {
            return 'siang';
        } if (hours < 19) {
            return 'sore';
        }
        return 'malam';
    },
    calendar: {
        sameDay: '[Hari ini pukul] LT',
        nextDay: '[Besok pukul] LT',
        nextWeek: 'dddd [pukul] LT',
        lastDay: '[Kemarin pukul] LT',
        lastWeek: 'dddd [lalu pukul] LT',
        sameElse: 'L'
    },
    relativeTime: {
        future: 'dalam %s',
        past: '%s yang lalu',
        s: 'beberapa detik',
        ss: '%d detik',
        m: 'semenit',
        mm: '%d menit',
        h: 'sejam',
        hh: '%d jam',
        d: 'sehari',
        dd: '%d hari',
        M: 'sebulan',
        MM: '%d bulan',
        y: 'setahun',
        yy: '%d tahun'
    },
    week: {
        dow: 0, // Sunday is the first day of the week.
        doy: 6 // The week that contains Jan 6th is the first week of the year.
    }
});
