'use strict';

let util = require('./util');

let convertToJson = function (node, options, parentTagName) {
    let jObj = {};

    // when no child node or attr is present
    if (!options.alwaysCreateTextNode && (!node.child || util.isEmptyObject(node.child)) && (!node.attrsMap || util.isEmptyObject(node.attrsMap))) {
        return util.isExist(node.val) ? node.val : '';
    }

    // otherwise create a textnode if node has some text
    if (util.isExist(node.val) && !(typeof node.val === 'string' && (node.val === '' || node.val === options.cdataPositionChar))) {
        let asArray = util.isTagNameInArrayMode(node.tagname, options.arrayMode, parentTagName);
        jObj[util.safeKey(options.textNodeName)] = asArray ? [node.val] : node.val;
    }

    util.merge(jObj, node.attrsMap, options.arrayMode);

    let keys = Object.keys(node.child);
    for (let index = 0; index < keys.length; index++) {
        let tagName = util.safeKey(keys[index]);
        if (node.child[tagName] && node.child[tagName].length > 1) {
            jObj[tagName] = [];
            for (let tag in node.child[tagName]) {
                if (node.child[tagName].hasOwnProperty(tag)) {
                    jObj[tagName].push(convertToJson(node.child[tagName][tag], options, tagName));
                }
            }
        } else {
            let result = convertToJson(node.child[tagName][0], options, tagName);
            let childAsArray = (options.arrayMode === true && typeof result === 'object') || util.isTagNameInArrayMode(tagName, options.arrayMode, parentTagName);
            jObj[tagName] = childAsArray ? [result] : result;
        }
    }

    // add value
    return jObj;
};

exports.convertToJson = convertToJson;
