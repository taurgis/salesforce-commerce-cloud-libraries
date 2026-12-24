'use strict';

/**
 * Job-only output cases. Storefront FileWriter quota is 0, so jsPdfCases/run.js
 * does not load this group. Jest and the Kite smoke still cover the round-trip.
 * @returns {Array<Object>} cases
 */
function cases() {
    return [
        {
            name: 'output',
            label: 'writeToFile and readFromFile round-trip the bytes',
            input: 'writeToFile TEMP',
            run: function () {
                var File = require('dw/io/File');
                var pdf = new (require('jsPDF'))();
                var output = require('jsPDF/output');
                var file;
                pdf.text('Invoice INV-1042', 20, 20);
                file = new File('/' + File.TEMP + '/jspdf-output-case.pdf');
                output.writeToFile(pdf, file);
                return output.readFromFile(file) === pdf.output();
            },
            expected: function () {
                return true;
            }
        }
    ];
}

module.exports = cases;
