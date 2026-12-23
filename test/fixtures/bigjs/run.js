var methods = [
    'abs',
    'cmp',
    'div',
    'minus',
    'mod',
    'neg',
    'plus',
    'pow',
    'prec',
    'round',
    'sqrt',
    'times',
    'toExponential',
    'toFixed',
    'toNumber',
    'toPrecision',
    'toString'
];

var passed = 0;
var total = 0;

methods.forEach(function (method) {
    require('./methods/' + method);
    passed += global.test.result[0];
    total += global.test.result[1];
});

if (passed !== total) {
    console.error(passed + ' of ' + total + ' big.js tests passed');
    process.exit(1);
}

console.log(passed + ' of ' + total);
