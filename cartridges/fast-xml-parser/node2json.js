'use strict';

var util = require('./util');

var convertToJson = function (node, options) {
    var jObj = {};

    // when no child node or attr is present
    if ((!node.child || util.isEmptyObject(node.child)) && (!node.attrsMap || util.isEmptyObject(node.attrsMap))) {
        return util.isExist(node.val) ? node.val : '';
    }
    // otherwise create a textnode if node has some text
    if (util.isExist(node.val)) {
        if (!(typeof node.val === 'string' && (node.val === '' || node.val === options.cdataPositionChar))) {
            jObj[util.safeKey(options.textNodeName)] = node.val;
        }
    }

    util.merge(jObj, node.attrsMap);

    var keys = Object.keys(node.child);
    for (let index = 0; index < keys.length; index++) {
        var sourceName = keys[index];
        var tagname = util.safeKey(sourceName);
        if (node.child[sourceName] && node.child[sourceName].length > 1) {
            jObj[tagname] = [];
            for (var tag in node.child[sourceName]) {
                if (Object.prototype.hasOwnProperty.call(node.child[sourceName], tag)) {
                    jObj[tagname].push(convertToJson(node.child[sourceName][tag], options));
                }
            }
        } else {
            jObj[tagname] = convertToJson(node.child[sourceName][0], options);
        }
    }

    // add value
    return jObj;
};

exports.convertToJson = convertToJson;
