'use strict';

var register = require('./internal/register.js');

register();

/**
 * JsonLogic entry point. The public methods hang off this object.
 *
 * @type {Object}
 */
var jsonLogic = {
    apply: require('./apply.js'),
    add_operation: require('./add_operation.js'),
    rm_operation: require('./rm_operation.js'),
    is_logic: require('./is_logic.js'),
    truthy: require('./truthy.js'),
    get_operator: require('./get_operator.js'),
    get_values: require('./get_values.js'),
    uses_data: require('./uses_data.js'),
    rule_like: require('./rule_like.js')
};

module.exports = jsonLogic;
