'use strict';

/**
 * defaultParsingFlags.
 * @returns {*} result
 */
function defaultParsingFlags() {
    // We need to deep clone this object.
    return {
        empty: false,
        unusedTokens: [],
        unusedInput: [],
        overflow: -2,
        charsLeftOver: 0,
        nullInput: false,
        invalidEra: null,
        invalidMonth: null,
        invalidOffset: null,
        invalidFormat: false,
        userInvalidated: false,
        iso: false,
        parsedDateParts: [],
        era: null,
        meridiem: null,
        rfc2822: false,
        weekdayMismatch: false
    };
}

/**
 * getParsingFlags.
 * @param {*} m - m value
 * @returns {*} result
 */
function getParsingFlags(m) {
    var mLocal = m;
    if (mLocal.uPf == null) {
        mLocal.uPf = defaultParsingFlags();
    }
    return mLocal.uPf;
}

module.exports = getParsingFlags;
