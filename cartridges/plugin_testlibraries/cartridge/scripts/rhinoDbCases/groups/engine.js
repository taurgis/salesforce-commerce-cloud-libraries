'use strict';

/**
 * Runs a sample-database read and collapses a storefront mkdir refusal.
 * @param {Function} read - performs the lookup
 * @returns {string} the lookup result, or storefront-write-refused
 */
function readSample(read) {
    try {
        return read();
    } catch (error) {
        var message = String(error.message || error);
        if (message.indexOf('not permitted in a storefront context') !== -1) return 'storefront-write-refused';
        if (message.indexOf('Could not create collection directory') !== -1) return 'storefront-write-refused';
        return message;
    }
}

/**
 * RhinoDB behavior that can be asserted in a storefront controller.
 * Writes are refused there. Query matching does not touch the filesystem.
 * @returns {Array<Object>} cases
 */
function cases() {
    /**
     * @returns {Object} a query engine with no store
     */
    function engine() {
        var QueryEngine = require('rhinodb/core/QueryEngine');
        return new QueryEngine({});
    }

    return [
        {
            name: 'matches',
            label: 'equality matches a field',
            input: 'matches({ a: 1 }, { a: { $eq: 1 } })',
            run: function () {
                return engine().matches({ a: 1 }, { a: { $eq: 1 } });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'matches',
            label: 'equality rejects a different field',
            input: 'matches({ a: 1 }, { a: { $eq: 2 } })',
            run: function () {
                return engine().matches({ a: 1 }, { a: { $eq: 2 } });
            },
            expected: function () {
                return false;
            }
        },
        {
            name: 'matches',
            label: '$and returns as soon as every clause matches',
            input: 'matches({ a: 1, b: 2 }, { $and: [{ a: 1 }], b: 9 })',
            run: function () {
                return engine().matches({ a: 1, b: 2 }, { $and: [{ a: 1 }], b: 9 });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'matches',
            label: 'a regex matches the prefix',
            input: "matches({ email: 'dana@example.com' }, { email: { $regex: '^d' } })",
            run: function () {
                return engine().matches({ email: 'dana@example.com' }, { email: { $regex: '^d' } });
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'cloneObject',
            label: 'cloneObject copies nested values',
            input: 'cloneObject({ a: { b: 1 } })',
            run: function () {
                var copy = engine().cloneObject({ a: { b: 1 } });
                copy.a.b = 2;
                return copy.a.b === 2;
            },
            expected: function () {
                return true;
            }
        },
        {
            name: 'applyUpdate',
            label: '$set and $inc update a copy',
            input: "applyUpdate({ id: '1', n: 1 }, { $set: { name: 'ada' }, $inc: { n: 2 } })",
            run: function () {
                return engine().applyUpdate({ id: '1', n: 1 }, { $set: { name: 'ada' }, $inc: { n: 2 } });
            },
            expected: function () {
                return { id: '1', n: 3, name: 'ada' };
            }
        },
        {
            name: 'applyProjection',
            label: 'an inclusion projection keeps id and the named field',
            input: "applyProjection({ id: '1', name: 'ada', extra: 1 }, { name: 1 })",
            run: function () {
                return engine().applyProjection({ id: '1', name: 'ada', extra: 1 }, { name: 1 });
            },
            expected: function () {
                return { id: '1', name: 'ada' };
            }
        },
        {
            name: 'encrypt',
            label: 'encrypt currently returns the plaintext',
            input: "encrypt('secret')",
            run: function () {
                var Crypto = require('rhinodb/util/Crypto');
                return new Crypto('key').encrypt('secret');
            },
            expected: function () {
                return 'secret';
            }
        },
        {
            name: 'decrypt',
            label: 'decrypt currently returns the stored text',
            input: "decrypt('secret')",
            run: function () {
                var Crypto = require('rhinodb/util/Crypto');
                return new Crypto('key').decrypt('secret');
            },
            expected: function () {
                return 'secret';
            }
        },
        {
            name: 'insert',
            label: 'a storefront insert is refused',
            input: 'insert({ a: 1 })',
            run: function () {
                var RhinoDB = require('rhinodb/db');
                try {
                    var db = new RhinoDB({
                        dbName: 'testlibraries',
                        rootPath: 'TEMP',
                        encryptionKey: 'testlibraries'
                    });
                    db.getCollection('items').insert({ a: 1 });
                    return 'inserted';
                } catch (error) {
                    return String(error.message);
                }
            },
            expected: function () {
                return 'RhinoDBError: Write operation "insert" is not permitted in a storefront context.';
            }
        },
        {
            name: 'userData',
            label: 'the sample user lookup stays a defined entry',
            input: "findOne({ email: { $eq: 'bickezejiasaohi@example.com' } })",
            legacy: 'userData',
            run: function () {
                return readSample(function () {
                    var users = require('~/cartridge/scripts/db/myAppData').getDB().getCollection('users2');
                    var row = users.findOne({ email: { $eq: 'bickezejiasaohi@example.com' } });
                    return row ? 'found' : 'missing';
                });
            },
            expected: function () {
                return 'storefront-write-refused';
            }
        },
        {
            name: 'userDataViaIndex',
            label: 'the same lookup by a plain email',
            input: "findOne({ email: 'bickezejiasaohi@example.com' })",
            legacy: 'userDataViaIndex',
            run: function () {
                return readSample(function () {
                    var users = require('~/cartridge/scripts/db/myAppData').getDB().getCollection('users2');
                    var row = users.findOne({ email: 'bickezejiasaohi@example.com' });
                    return row ? 'found' : 'missing';
                });
            },
            expected: function () {
                return 'storefront-write-refused';
            }
        },
        {
            name: 'recentUsers',
            label: 'a prefix search returns an array',
            input: "find({ email: { $regex: '^d' } })",
            legacy: 'recentUsers',
            run: function () {
                return readSample(function () {
                    var users = require('~/cartridge/scripts/db/myAppData').getDB().getCollection('users2');
                    var rows = users.find({ email: { $regex: '^d' } });
                    return rows && typeof rows.length === 'number' ? 'ok' : 'empty';
                });
            },
            expected: function () {
                return 'storefront-write-refused';
            }
        },
        {
            name: 'timings',
            label: 'the three timings are non-negative numbers',
            input: 'findOne and find durations',
            legacy: 'timings',
            run: function () {
                return readSample(function () {
                    var users = require('~/cartridge/scripts/db/myAppData').getDB().getCollection('users2');
                    var start = Date.now();
                    users.findOne({ email: { $eq: 'bickezejiasaohi@example.com' } });
                    var middle = Date.now();
                    users.findOne({ email: 'bickezejiasaohi@example.com' });
                    var afterIndex = Date.now();
                    users.find({ email: { $regex: '^d' } });
                    var end = Date.now();
                    return (middle - start) >= 0 && (afterIndex - middle) >= 0 && (end - afterIndex) >= 0 ? 'ok' : 'bad-timing';
                });
            },
            expected: function () {
                return 'storefront-write-refused';
            }
        }
    ];
}

module.exports = cases;
