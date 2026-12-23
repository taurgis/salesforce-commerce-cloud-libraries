var slugify = require('../../../cartridges/slugify/slugify');
var charMap = require('../../../cartridges/slugify/charMap');

describe('slugify', function () {
    test('replaces spaces and rejects a non-string', function () {
        expect(slugify('foo bar baz')).toBe('foo-bar-baz');
        expect(slugify('foo bar baz', '_')).toBe('foo_bar_baz');
        expect(function () { slugify(undefined); }).toThrow('slugify: string argument expected');
    });

    test('transliterates the published charMap', function () {
        var keys = Object.keys(charMap);
        var remove = /[^\w\s$*_+~.()'"!\-:@]+/g;
        var count = 0;
        keys.forEach(function (ch) {
            var mapped = charMap[ch] === '-' ? ' ' : charMap[ch];
            var expected = ('foo ' + mapped.replace(remove, '') + ' bar baz').replace(/\s+/g, '-');
            expect(slugify('foo ' + ch + ' bar baz')).toBe(expected);
            count += 1;
        });
        expect(count).toBe(641);
    });

    test('applies locale, strict, lower, remove, and trim', function () {
        expect(slugify('Ä ä Ö ö Ü ü', { locale: 'de' })).toBe('AE-ae-OE-oe-UE-ue');
        expect(slugify('Đ đ', { locale: 'vi' })).toBe('D-d');
        expect(slugify('foo_bar. -@-baz!', { strict: true })).toBe('foobar-baz');
        expect(slugify('Foo bAr baZ', { lower: true })).toBe('foo-bar-baz');
        expect(slugify('foo *+~.() bar \'"!:@ baz', { remove: /[$*_+~.()'"!\-:@]/g })).toBe('foo-bar-baz');
        expect(slugify(' foo bar baz ', { trim: false })).toBe('-foo-bar-baz-');
    });

    test('normalizes decomposed accents', function () {
        var slug = decodeURIComponent('a%CC%8Aa%CC%88o%CC%88-123');
        expect(slugify(slug, { remove: /[*+~.()'"!:@]/g })).toBe('aao-123');
    });

    test('extend overrides the shared charMap', function () {
        var original = charMap['☢'];
        slugify.extend({ '☢': 'radioactive' });
        expect(slugify('unicode ♥ is ☢')).toBe('unicode-love-is-radioactive');
        if (original === undefined) {
            delete charMap['☢'];
        } else {
            charMap['☢'] = original;
        }
        expect(slugify('unicode ♥ is ☢')).toBe('unicode-love-is');
    });

    test('extend ignores null and undefined', function () {
        expect(slugify.extend(null)).toBeUndefined();
        expect(slugify.extend(undefined)).toBeUndefined();
        expect(slugify('foo bar')).toBe('foo-bar');
        expect(charMap['é']).toBe('e');
    });
});
