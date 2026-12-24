var PNG = require('../libs/png');

/**
 * Attach a function to the jsPDF API without assigning a parameter property.
 *
 * @param {Object} target API object.
 * @param {string} name Property name.
 * @param {Function} fn Function to attach.
 */
function publish(target, name, fn) {
    var dest = target;
    dest[name] = fn;
}

/**
 * PNG support for jsPDF, from the 1.5.3 processPNG path
 * (https://github.com/parallax/jsPDF/blob/v1.5.3/src/modules/png_support.js).
 *
 * Images without alpha that are not interlaced keep their IDAT flate stream.
 * PDF predictor 15 reads the PNG filter byte on each row, so the reader
 * inflates the original stream and no second deflate runs in the script.
 *
 * Alpha and Adam7 images are decoded here and stored as raw samples. When
 * the document was created with compress: true, those samples are written
 * as FlateDecode streams. An SMask is still written for alpha. A palette
 * with a single fully transparent index uses a PDF Mask. A palette with
 * several partial alpha values is embedded as opaque indexes.
 *
 * @param {Object} api jsPDF API object. addImage must already be loaded.
 * @returns {Object} The same API object.
 */
function pngSupport(api) {
    /**
     * @param {Uint8Array} bytes Sample bytes.
     * @returns {string} Latin-1 binary string for a PDF stream.
     */
    function asBinary(bytes) {
        return api.arrayBufferToBinaryString(bytes);
    }

    /**
     * Index of the one fully transparent palette entry, when that is the only
     * transparency in the chunk.
     *
     * @param {Array} indexed tRNS bytes, one per palette entry.
     * @returns {Array|null} A one-element mask, or null.
     */
    function singleTransparentIndex(indexed) {
        var i;
        var found = -1;
        for (i = 0; i < indexed.length; i += 1) {
            if (indexed[i] === 0) {
                if (found !== -1) {
                    return null;
                }
                found = i;
            } else if (indexed[i] !== 255) {
                return null;
            }
        }
        if (found === -1) {
            return null;
        }
        return [found];
    }

    /**
     * @param {Uint8Array} pixels Decoded samples with alpha in the last channel.
     * @param {number} channels Colour channels, not counting alpha.
     * @returns {Object} color and alpha Uint8Arrays.
     */
    function splitAlpha(pixels, channels) {
        var stride = channels + 1;
        var count = pixels.length / stride;
        var color = new Uint8Array(count * channels);
        var alpha = new Uint8Array(count);
        var i;
        var n = 0;
        var p;
        for (i = 0; i < pixels.length; i += stride) {
            for (p = 0; p < channels; p += 1) {
                color[n] = pixels[i + p];
                n += 1;
            }
            alpha[i / stride] = pixels[i + channels];
        }
        return { color: color, alpha: alpha };
    }

    /**
     * @param {Uint8Array} imageData PNG file bytes.
     * @param {number} imageIndex Image index assigned by addImage.
     * @param {string} alias Image alias.
     * @returns {Object} Image info for putImage.
     */
    publish(api, 'processPNG', function processPNG(imageData, imageIndex, alias) {
        var img;
        var data;
        var decode = api.decode.FLATE_DECODE;
        var colorSpace;
        var colors;
        var bpc;
        var predictor = 15;
        var dp = null;
        var pal = null;
        var trns = null;
        var smask = null;
        var pixels;
        var parts;
        var filters;
        var compressRaw = false;

        if (!(imageData instanceof Uint8Array)) {
            throw new Error('Unsupported PNG image data, try using JPEG instead.');
        }
        img = new PNG(imageData);
        bpc = img.bits;
        colors = img.colors;
        colorSpace = img.colorSpace;
        if (img.bits !== 8 && (img.hasAlphaChannel || img.interlaceMethod === 1)) {
            throw new Error('Only 8-bit PNG images with alpha or interlacing are supported');
        }
        if (img.hasAlphaChannel || img.interlaceMethod === 1) {
            pixels = img.decodePixels();
            if (img.hasAlphaChannel) {
                parts = splitAlpha(pixels, img.colors);
                data = asBinary(parts.color);
                smask = asBinary(parts.alpha);
            } else {
                data = asBinary(pixels);
            }
            decode = null;
            predictor = null;
            if (img.colorType === 3) {
                colorSpace = api.color_spaces.INDEXED;
                pal = img.palette;
                colors = 1;
            }
            filters = this.internal && this.internal.getFilters ? this.internal.getFilters() : [];
            if (filters.indexOf('FlateEncode') !== -1) {
                compressRaw = true;
            }
            if (compressRaw) {
                if (typeof api.flateEncode !== 'function') {
                    require('./filters')(api);
                }
                data = api.flateEncode(data);
                decode = api.decode.FLATE_DECODE;
                if (smask) {
                    smask = api.flateEncode(smask);
                }
            }
        } else {
            data = asBinary(img.imgData);
            if (img.colorType === 3) {
                colorSpace = api.color_spaces.INDEXED;
                pal = img.palette;
                colors = 1;
                if (img.transparency && img.transparency.indexed) {
                    trns = singleTransparentIndex(img.transparency.indexed);
                }
            }
            dp = '/Predictor ' + predictor + ' /Colors ' + colors
                + ' /BitsPerComponent ' + bpc + ' /Columns ' + img.width;
        }
        return api.createImageInfo(
            data,
            img.width,
            img.height,
            colorSpace,
            bpc,
            decode,
            imageIndex,
            alias,
            dp,
            trns,
            pal,
            smask,
            predictor
        );
    });

    return api;
}

module.exports = pngSupport;
