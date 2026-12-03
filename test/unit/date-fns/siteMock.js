'use strict';

/**
 * Stand-in for dw/system/Site while Jest runs the date-fns controller cases.
 * The offset is US Eastern standard time, five hours behind UTC.
 */
module.exports = {
    getCurrent: function getCurrent() {
        return {
            getTimezoneOffset: function getTimezoneOffset() {
                return -5 * 3600000;
            }
        };
    }
};
