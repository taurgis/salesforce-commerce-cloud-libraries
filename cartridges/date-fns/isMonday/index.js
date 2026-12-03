'use strict';

var _interopRequireDefault = require('../_babel/interopRequireDefault').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.default = isMonday;
var _index = _interopRequireDefault(require('../toDate/index.js'));
var _index2 = _interopRequireDefault(require('../_lib/requiredArgs/index.js'));
/**
 * @name isMonday
 * @category Weekday Helpers
 * @summary Is the given date Monday?
 *
 * @description
 * Is the given date Monday?
 *
 * @param {Date|number} date - the date to check
 * @returns {boolean} the date is Monday
 * @throws {TypeError} 1 argument required
 *
 * @example
 * // Is 22 September 2014 Monday?
 * const result = isMonday(new Date(2014, 8, 22))
 * //=> true
 */
function isMonday(date) {
    (0, _index2.default)(1, arguments);
    return (0, _index.default)(date).getDay() === 1;
}
module.exports = exports.default;
