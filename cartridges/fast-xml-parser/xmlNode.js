'use strict';

var safeKey = require('./util').safeKey;

module.exports = function (tagname, parent, val) {
    this.tagname = safeKey(tagname);
    this.parent = parent;
    this.child = {}; // child tags
    this.attrsMap = {}; // attributes map
    this.val = val; // text only
    this.addChild = function (child) {
        var name = safeKey(child.tagname);
        child.tagname = name;
        if (Array.isArray(this.child[name])) {
            // already presents
            this.child[name].push(child);
        } else {
            this.child[name] = [child];
        }
    };
};
