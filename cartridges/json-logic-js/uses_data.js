'use strict';

var isArray = require('./internal/isArray.js');
var isLogic = require('./is_logic.js');
var getOperator = require('./get_operator.js');

/**
 * Collect unique var paths referenced by a rule.
 *
 * @param {*} logic - rule
 * @returns {Array} variable paths
 */
function usesData(logic) {
    var collection = [];
    var op;
    var values;
    var i;
    var nested;
    var n;

    /**
     * Return the list without duplicate entries.
     * @param {Array} list - values
     * @returns {Array} unique values
     */
    function unique(list) {
        var out = [];
        var index;
        for (index = 0; index < list.length; index += 1) {
            if (out.indexOf(list[index]) === -1) {
                out.push(list[index]);
            }
        }
        return out;
    }

    if (isLogic(logic)) {
        op = getOperator(logic);
        values = logic[op];
        if (!isArray(values)) {
            values = [values];
        }
        if (op === 'var') {
            collection.push(values[0]);
        } else {
            for (i = 0; i < values.length; i += 1) {
                nested = usesData(values[i]);
                for (n = 0; n < nested.length; n += 1) {
                    collection.push(nested[n]);
                }
            }
        }
    }
    return unique(collection);
}

module.exports = usesData;
