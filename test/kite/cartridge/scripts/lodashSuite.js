'use strict';

var root = globalThis;

function errorMessage(error) {
    if (error && error.message) {
        return String(error.message);
    }
    return String(error);
}

root.Buffer = undefined;
root.setTimeout = function (fn, ms) {
    var start = +new Date();
    var wait = ms || 0;
    var spin = 0;
    while ((+new Date()) - start < wait) {
        spin += 1;
    }
    fn();
    return spin;
};

var results = {
    passed: 0,
    failed: 0,
    loadFailed: 0,
    failures: [],
    loadErrors: []
};

root.describe = function (name, fn) {
    try {
        fn();
    } catch (e) {
        results.failed += 1;
        results.failures.push({ suite: name, message: errorMessage(e) });
    }
};

root.it = function (name, fn) {
    try {
        fn(function () {});
        results.passed += 1;
    } catch (e) {
        results.failed += 1;
        if (results.failures.length < 60) {
            results.failures.push({
                test: String(name),
                message: errorMessage(e),
                stack: String(e && e.stack ? e.stack : '').split('\n').slice(0, 5)
            });
        }
    }
};
var ids = ['Strings-category-methods.test', 'add.test', 'after.test', 'arrays-category-methods.test', 'assign-and-assignIn.test', 'attempt.test', 'before.test', 'camelCase.test', 'capitalize.test', 'case-methods.test', 'castArray.test', 'chain.test', 'chunk.test', 'clamp.test', 'compact.test', 'concat.test', 'cond.test', 'conforms-methods.test', 'conforms.test', 'constant.test', 'countBy.test', 'create.test', 'curry-methods.test', 'curry.test', 'deburr.test', 'defaultTo.test', 'defaults.test', 'difference-methods.test', 'differenceBy.test', 'differenceWith.test', 'divide.test', 'drop.test', 'dropRight.test', 'dropRightWhile.test', 'dropWhile.test', 'endsWith.test', 'eq.test', 'escape.test', 'every.test', 'exit-early.test', 'fill.test', 'filter-methods.test', 'filter.test', 'find-and-findLast.test', 'find-and-includes.test', 'find-methods.test', 'findLast.test', 'findLastIndex-and-lastIndexOf.test', 'flatMap-methods.test', 'flatMapDepth.test', 'flatten-methods.test', 'flattenDepth.test', 'flip.test', 'flow-methods.test', 'forEach.test', 'forEachRight.test', 'forIn-methods.test', 'forOwn-methods.test', 'fromPairs.test', 'functions.test', 'get-and-result.test', 'groupBy.test', 'gt.test', 'gte.test', 'has-methods.test', 'head.test', 'identity.test', 'inRange.test', 'includes.test', 'indexOf-methods.test', 'indexOf.test', 'initial.test', 'intersection-methods.test', 'intersectionBy.test', 'intersectionWith.test', 'invert.test', 'invertBy.test', 'invoke.test', 'invokeMap.test', 'isArguments.test', 'isArray.test', 'isArrayLike.test', 'isBoolean.test', 'isDate.test', 'isElement.test', 'isEmpty.test', 'isEqual.test', 'isEqualWith.test', 'isError.test', 'isFinite.test', 'isFunction.test', 'isIndex.test', 'isInteger-methods.test', 'isIterateeCall.test', 'isLength.test', 'isMatchWith.test', 'isNaN.test', 'isNil.test', 'isNull.test', 'isNumber.test', 'isObject.test', 'isObjectLike.test', 'isPlainObject.test', 'isRegExp.test', 'isString.test', 'isUndefined.test', 'iteratee.test', 'iteration-methods.test', 'join.test', 'keyBy.test', 'keys-methods.test', 'last.test', 'lodash-methods.test', 'lowerCase.test', 'lowerFirst.test', 'lt.test', 'lte.test', 'map.test', 'mapKeys-and-mapValues.test', 'mapKeys.test', 'mapValues.test', 'matches-methods.test', 'matches.test', 'matchesProperty.test', 'math-operator-methods.test', 'max.test', 'mean.test', 'meanBy.test', 'memoize.test', 'memoizeCapped.test', 'merge.test', 'mergeWith.test', 'method.test', 'methodOf.test', 'methods-using-createWrapper.test', 'min.test', 'multiply.test', 'negate.test', 'now.test', 'nth.test', 'nthArg.test', 'number-coercion-methods.test', 'object-assignments.test', 'omit-methods.test', 'omit.test', 'omitBy.test', 'once.test', 'orderBy.test', 'over.test', 'overArgs.test', 'overEvery.test', 'overSome.test', 'pad-methods.test', 'pad.test', 'padEnd.test', 'padStart.test', 'parseInt.test', 'partial-methods.test', 'partialRight.test', 'partition.test', 'pick-methods.test', 'pick.test', 'pickBy.test', 'property.test', 'propertyOf.test', 'pull-methods.test', 'pullAll.test', 'pullAllBy.test', 'pullAllWith.test', 'pullAt.test', 'random.test', 'range-methods.test', 'rearg.test', 'reduce-methods.test', 'reduce.test', 'reduceRight.test', 'reject.test', 'remove.test', 'repeat.test', 'replace.test', 'rest.test', 'result.test', 'reverse.test', 'round-methods.test', 'sample.test', 'sampleSize.test', 'set-methods.test', 'setWith.test', 'shuffle.test', 'size.test', 'slice-and-toArray.test', 'slice.test', 'some.test', 'sortBy-methods.test', 'sortBy.test', 'sortedIndex-methods.test', 'sortedIndexBy-methods.test', 'sortedIndexOf-methods.test', 'sortedUniq.test', 'split.test', 'spread.test', 'startCase.test', 'startsWith-and-endsWith', 'startsWith.test', 'subtract.test', 'sum-methods.test', 'sumBy.test', 'tail.test', 'take.test', 'takeRight.test', 'takeRightWhile.test', 'takeWhile.test', 'tap.test', 'template.test', 'times.test', 'toArray.test', 'toInteger-methods.test', 'toLength.test', 'toLower.test', 'toPairs-methods.test', 'toPairs.test', 'toPairsIn.test', 'toPath.test', 'toPlainObject.test', 'toString.test', 'toUpper.test', 'transform.test', 'trim-methods.test', 'truncate.test', 'unary.test', 'unescape.test', 'union-methods.test', 'unionBy.test', 'unionWith.test', 'uniq-methods.test', 'uniq.test', 'uniqBy-methods.test', 'uniqWith.test', 'uniqueId.test', 'unset.test', 'unzip-and-zip.test', 'unzipWith.test', 'update-methods.test', 'updateWith.test', 'upperCase.test', 'upperFirst.test', 'values-methods.test', 'without.test', 'words.test', 'wrap.test', 'xor-methods.test', 'xorBy.test', 'xorWith.test', 'zipObject-methods.test', 'zipWith.test', 'bindAll.test', 'cloneWith.test', 'functionsIn.test', 'stub.test', 'extend.test'];
function run(params) {
    var start = parseInt(params && params.start, 10) || 0;
    var count = parseInt(params && params.count, 10) || ids.length;
    var end = Math.min(ids.length, start + count);
    for (var i = start; i < end; i++) {
        try {
            require('*/' + ids[i]);
        } catch (e) {
            results.loadFailed += 1;
            if (results.loadErrors.length < 15) {
                results.loadErrors.push({ file: ids[i], message: errorMessage(e) });
            }
        }
    }
    results.files = end - start;
    results.start = start;
    results.failureCount = results.failures.length;
    return results;
}
module.exports = { run: run };
