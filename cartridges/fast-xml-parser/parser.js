'use strict';

let nodeToJson = require('./node2json');
let xmlToNodeobj = require('./xmlstr2xmlnode');
let x2xmlnode = require('./xmlstr2xmlnode');
let buildOptions = require('./util').buildOptions;
let validator = require('./validator');

exports.parse = function (xmlData, givenOptions, validationOption) {
    if (givenOptions === undefined) {
        givenOptions = {};
    }
    if (validationOption) {
        if (validationOption === true) validationOption = {};

        let result = validator.validate(xmlData, validationOption);
        if (result !== true) {
            throw Error(result.err.msg);
        }
    }
    if (givenOptions.parseTrueNumberOnly
    && givenOptions.parseNodeValue !== false
    && !givenOptions.numParseOptions) {
        givenOptions.numParseOptions = {
            leadingZeros: false
        };
    }
    let options = buildOptions(givenOptions, x2xmlnode.defaultOptions, x2xmlnode.props);

    let traversableObj = xmlToNodeobj.getTraversalObj(xmlData, options);
    // print(traversableObj, "  ");
    return nodeToJson.convertToJson(traversableObj, options);
};
exports.convertTonimn = require('./nimndata').convert2nimn;
exports.getTraversalObj = xmlToNodeobj.getTraversalObj;
exports.convertToJson = nodeToJson.convertToJson;
exports.convertToJsonString = require('./node2json_str').convertToJsonString;
exports.validate = validator.validate;
exports.j2xParser = require('./json2xml');
exports.parseToNimn = function (xmlData, schema, options) {
    return exports.convertTonimn(exports.getTraversalObj(xmlData, options), schema, options);
};
