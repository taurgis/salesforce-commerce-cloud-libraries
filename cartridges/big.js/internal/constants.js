'use strict';

/**
 * Shared limits and error text for big.js 7.0.1.
 */
module.exports = {
    MAX_DP: 1E6,
    MAX_POWER: 1E6,
    NAME: '[big.js] ',
    INVALID: '[big.js] Invalid ',
    INVALID_DP: '[big.js] Invalid decimal places',
    INVALID_RM: '[big.js] Invalid rounding mode',
    DIV_BY_ZERO: '[big.js] Division by zero',
    NUMERIC: /^-?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i
};
