'use strict';

var charMap = require('./charMap.js');
var locales = require('./locales.js');
var extend = require('./extend.js');
var normalize = require('./internal/normalize.js');

var DEFAULT_REMOVE = /[^\w\s$*_+~.()'"!\-:@]+/g;

/**
 * Turn a string into a URL slug.
 *
 * @param {string} string - text to slugify
 * @param {Object|string} options - options object, or a replacement string
 * @returns {string} slug
 */
function slugify(string, options) {
    var opts;
    var locale;
    var replacement;
    var trim;
    var chars;
    var slug;
    var i;
    var ch;
    var appendChar;
    var remove;

    if (typeof string !== 'string') {
        throw new Error('slugify: string argument expected');
    }

    if (typeof options === 'string') {
        opts = { replacement: options };
    } else {
        opts = options || {};
    }

    locale = locales[opts.locale] || {};
    replacement = opts.replacement === undefined ? '-' : opts.replacement;
    trim = opts.trim === undefined ? true : opts.trim;
    remove = opts.remove || DEFAULT_REMOVE;

    chars = normalize(string).split('');
    slug = '';
    for (i = 0; i < chars.length; i += 1) {
        ch = chars[i];
        appendChar = locale[ch];
        if (appendChar === undefined) {
            appendChar = charMap[ch];
        }
        if (appendChar === undefined) {
            appendChar = ch;
        }
        if (appendChar === replacement) {
            appendChar = ' ';
        }
        slug += appendChar.replace(remove, '');
    }

    if (opts.strict) {
        slug = slug.replace(/[^A-Za-z0-9\s]/g, '');
    }

    if (trim) {
        slug = slug.trim();
    }

    slug = slug.replace(/\s+/g, replacement);

    if (opts.lower) {
        slug = slug.toLowerCase();
    }

    return slug;
}

slugify.extend = extend;
slugify.charMap = charMap;
slugify.locales = locales;

module.exports = slugify;
