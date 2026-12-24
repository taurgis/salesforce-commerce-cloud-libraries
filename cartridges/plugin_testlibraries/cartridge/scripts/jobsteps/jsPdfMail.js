'use strict';

var Status = require('dw/system/Status');
var File = require('dw/io/File');
var Logger = require('dw/system/Logger');
var Mail = require('dw/net/Mail');

/**
 * @param {Object} parameters - job step parameters
 * @returns {boolean} true when the step should skip mail
 */
function isWriteOnly(parameters) {
    var value = parameters.writeOnly;
    return value === true || value === 'true';
}

/**
 * Build a small invoice PDF with a table and a QR code.
 * @returns {Object} jsPDF document
 */
function buildDoc() {
    var JSPDF = require('jsPDF/main');
    var doc = new JSPDF();
    doc.setFontSize(14);
    doc.text(14, 16, 'jsPDF job mail');
    doc.autoTable({
        startY: 22,
        head: [['SKU', 'Qty']],
        body: [['SKU-100', '2']],
        theme: 'striped',
        styles: { fontSize: 9 }
    });
    doc.qrCode('INV-1042', 14, doc.lastAutoTable.finalY + 8, 28, { ecc: 'M' });
    return doc;
}

/**
 * Write a PDF under IMPEX, check the bytes, and mail it unless writeOnly is set.
 * Mail.addAttachment needs B2C Commerce 25.9 or later and job context.
 *
 * @param {Object} parameters - Job step parameters: to, writeOnly
 * @returns {dw.system.Status} Exit status for a job run
 */
function run(parameters) {
    var log = Logger.getLogger('job', 'JsPdfMail');
    var output = require('jsPDF/output');
    var writeOnly = isWriteOnly(parameters);
    var to = parameters.to;
    var dir;
    var file;
    var doc;
    var raw;
    var mail;
    var sendStatus;

    try {
        if (!writeOnly && (!to || String(to).replace(/^\s+|\s+$/g, '') === '')) {
            return new Status(Status.ERROR, 'ERROR', 'Parameter to is required unless writeOnly is true.');
        }

        dir = new File(File.IMPEX + '/src/jspdf-test');
        dir.mkdirs();
        file = new File(dir, String(new Date().getTime()) + '.pdf');
        doc = buildDoc();
        raw = String(doc.output());
        output.writeToFile(doc, file);

        if (!file.exists()) {
            return new Status(Status.ERROR, 'ERROR', 'PDF was not written to ' + file.fullPath);
        }
        if (output.readFromFile(file) !== raw) {
            return new Status(Status.ERROR, 'ERROR', 'PDF bytes changed after writeToFile: ' + file.fullPath);
        }

        log.info('Wrote jsPDF test file {0}', file.fullPath);

        if (writeOnly) {
            return new Status(Status.OK, 'OK', 'Wrote ' + file.fullPath + ' and skipped mail because writeOnly is true.');
        }

        mail = new Mail();
        if (typeof mail.addAttachment !== 'function') {
            log.error('dw.net.Mail.addAttachment is missing. It requires B2C Commerce 25.9 or later and job context.');
            return new Status(Status.ERROR, 'ERROR', 'dw.net.Mail.addAttachment is missing. It requires B2C Commerce 25.9 or later and job context. PDF written to ' + file.fullPath);
        }

        mail.addTo(String(to));
        mail.setFrom('info@forward.eu');
        mail.setSubject('jsPDF test PDF');
        mail.setContent('Attached is a jsPDF test document written by custom.TestLibraries.JsPdfMail.');
        output.attachFile(mail, file);
        sendStatus = mail.send();
        if (!sendStatus || sendStatus.status === Status.ERROR) {
            return new Status(Status.ERROR, 'ERROR', 'Mail.send failed after attaching ' + file.fullPath);
        }
        return new Status(Status.OK, 'OK', 'Wrote ' + file.fullPath + ' and queued mail to ' + to);
    } catch (e) {
        log.error('JsPdfMail failed: {0}', e.message);
        return new Status(Status.ERROR, 'ERROR', 'JsPdfMail failed: ' + e.message);
    }
}

exports.Run = run;
