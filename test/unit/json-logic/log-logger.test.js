jest.mock('dw/system/Logger', function () {
    return {
        debug: jest.fn()
    };
}, { virtual: true });

var Logger = require('dw/system/Logger');
var jsonLogic = require('../../../cartridges/json-logic-js/logic');

describe('json-logic-js log', function () {
    test('writes through dw/system/Logger when that module loads', function () {
        expect(jsonLogic.apply({ log: ['eligible'] })).toBe('eligible');
        expect(Logger.debug).toHaveBeenCalledWith('eligible');
    });
});
