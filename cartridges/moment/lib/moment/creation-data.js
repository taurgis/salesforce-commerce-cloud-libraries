'use strict';

/**
 * creationData.
 * @returns {*} result
 */
function creationData() {
    return {
        input: this.uI,
        format: this.uF,
        locale: this.uLocale,
        isUTC: this.uIsUTC,
        strict: this.uStrict
    };
}

exports.creationData = creationData;
