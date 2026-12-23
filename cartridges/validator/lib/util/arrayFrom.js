'use strict';

/**
 * arrayFrom.
 *
 * @param {*} value - value value
 * @returns {*} Result of arrayFrom
 */
function arrayFrom(value) {
    var out = [];
    var i = 0;
    var code;
    var next;
    if (value == null) return out;
    if (typeof value === 'string') {
        while (i < value.length) {
            code = value.charCodeAt(i);
            if ((code >= 0xD800) && (code <= 0xDBFF) && ((i + 1) < value.length)) {
                next = value.charCodeAt(i + 1);
                if ((next >= 0xDC00) && (next <= 0xDFFF)) {
                    out.push(value.slice(i, i + 2));
                    i += 2;
                } else {
                    out.push(value.charAt(i));
                    i += 1;
                }
            } else {
                out.push(value.charAt(i));
                i += 1;
            }
        }
        return out;
    }
    for (i = 0; i < value.length; i += 1) {
        out.push(value[i]);
    }
    return out;
}
module.exports = arrayFrom;
