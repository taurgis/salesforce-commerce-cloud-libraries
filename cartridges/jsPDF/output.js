'use strict';

/**
 * Move a jsPDF document out of a B2C Commerce script.
 *
 * jsPDF output() is a binary string: each character is one PDF byte.
 * dw.util.Bytes, FileWriter, and FileReader default to UTF-8, which would
 * rewrite bytes above 0x7F. Every conversion here uses ISO-8859-1 so one
 * character stays one byte.
 *
 * dw.io.FileWriter is forbidden in a storefront request. The quota
 * api.dw.io.FileWriter(File,String) has limit 0, so writeToFile,
 * readFromFile, and any other dw.io file writing work only in a job
 * or another non-storefront context. A storefront controller should
 * stream the PDF with streamToResponse.
 *
 * dw.net.Mail.addAttachment(File) exists from B2C Commerce 25.9 and is
 * restricted to job context. Storefront scripts should send
 * toAttachment() through an email service (dw.svc) instead. There is
 * no dw.io.RandomAccessFileWriter.
 * https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.Mail.html
 */

var ENCODING = 'ISO-8859-1';
var CONTENT_TYPE = 'application/pdf';

/**
 * @param {Object} doc - jsPDF document
 * @returns {string} PDF binary string
 */
function pdfString(doc) {
    return String(doc.output());
}

/**
 * @param {string} filename - download name
 * @returns {string} a name safe for Content-Disposition
 */
function safeFilename(filename) {
    var name = String(filename || 'document.pdf');
    name = name.replace(/["\\\r\n]/g, '_');
    if (name.slice(-4).toLowerCase() !== '.pdf') {
        name += '.pdf';
    }
    return name;
}

/**
 * Raw PDF bytes. Uses ISO-8859-1 so the Bytes length matches output().length.
 * @param {Object} doc - jsPDF document
 * @returns {dw.util.Bytes} PDF bytes
 */
function toBytes(doc) {
    var Bytes = require('dw/util/Bytes');
    return new Bytes(pdfString(doc), ENCODING);
}

/**
 * Base64 of the raw PDF bytes.
 * @param {Object} doc - jsPDF document
 * @returns {string} base64
 */
function toBase64(doc) {
    var Encoding = require('dw/crypto/Encoding');
    return Encoding.toBase64(toBytes(doc));
}

/**
 * Write the PDF to a dw.io.File with ISO-8859-1 so the bytes stay intact.
 * Job or other non-storefront context only: storefront FileWriter quota is 0.
 * @param {Object} doc - jsPDF document
 * @param {dw.io.File} file - destination
 * @returns {dw.io.File} the same file
 */
function writeToFile(doc, file) {
    var FileWriter = require('dw/io/FileWriter');
    var writer = new FileWriter(file, ENCODING);
    try {
        writer.write(pdfString(doc));
    } finally {
        writer.close();
    }
    return file;
}

/**
 * Read a file written by writeToFile.
 * Job or other non-storefront context only: this path uses dw.io.FileReader
 * after a FileWriter write, and storefront file writing is quota-blocked.
 * @param {dw.io.File} file - source
 * @returns {string} PDF binary string
 */
function readFromFile(file) {
    var FileReader = require('dw/io/FileReader');
    var reader = new FileReader(file, ENCODING);
    var text;
    try {
        text = reader.readString();
    } finally {
        reader.close();
    }
    return text;
}

/**
 * Set PDF headers and write the bytes to the response.
 * @param {Object} doc - jsPDF document
 * @param {dw.system.Response} response - current response
 * @param {string} filename - download name
 * @param {boolean} inline - true for inline, false for attachment
 * @returns {void}
 */
function streamToResponse(doc, response, filename, inline) {
    var disposition = inline ? 'inline' : 'attachment';
    response.setContentType(CONTENT_TYPE + '; charset=iso-8859-1');
    response.setHttpHeader('Content-Disposition', disposition + '; filename="' + safeFilename(filename) + '"');
    response.getWriter().print(pdfString(doc));
}

/**
 * Attachment payload for an email service called through dw.svc.
 * dw.net.Mail.addAttachment is job-only, so a storefront request should use this object.
 * @param {Object} doc - jsPDF document
 * @param {string} filename - attachment name
 * @returns {Object} filename, contentType, and base64 content
 */
function toAttachment(doc, filename) {
    return {
        filename: safeFilename(filename),
        contentType: CONTENT_TYPE,
        content: toBase64(doc)
    };
}

/**
 * Attach the PDF to a dw.net.Mail. Restricted to job context, matching Mail.addAttachment.
 * Mail.addAttachment was added in B2C Commerce 25.9. Older instances do not have it.
 * @param {dw.net.Mail} mail - mail message
 * @param {dw.io.File} file - file already written with writeToFile
 * @returns {dw.net.Mail} the same mail
 */
function attachFile(mail, file) {
    if (!mail || typeof mail.addAttachment !== 'function') {
        throw new Error('dw.net.Mail.addAttachment requires B2C Commerce 25.9 or later and job context');
    }
    return mail.addAttachment(file);
}

module.exports = {
    toBytes: toBytes,
    toBase64: toBase64,
    writeToFile: writeToFile,
    readFromFile: readFromFile,
    streamToResponse: streamToResponse,
    toAttachment: toAttachment,
    attachFile: attachFile
};
