'use strict';

var arrayEach = require('./internal/arrayEach');
var baseAssignValue = require('./internal/baseAssignValue');
var bind = require('./bind');
var flatRest = require('./internal/flatRest');
var toKey = require('./internal/toKey');

/**
 * Binds methods of an object to the object itself, overwriting the existing
 * method.
 *
 * **Note:** This method doesn't set the "length" property of bound functions.
 *
 * @static
 * @since 0.1.0
 * @category Util
 * @param {Object} object The object to bind and assign the bound methods to.
 * @param {...(string|string[])} methodNames The object method names to bind,
 *  specified individually or in arrays.
 * @returns {Object} Returns `object`.
 * @example
 *
 * var view = {
 *   'label': 'docs',
 *   'click': function () {
 *     return 'clicked ' + this.label;
 *   }
 * };
 *
 * bindAll(view, ['click']);
 * view.click(); => 'clicked docs'
 */
var bindAll = flatRest(function (object, methodNames) {
    arrayEach(methodNames, function (key) {
        key = toKey(key);
        baseAssignValue(object, key, bind(object[key], object));
    });
    return object;
});

module.exports = bindAll;
