/*
 * PNG decoder for the jsPDF cartridge.
 *
 * Ported from jsPDF 1.5.3 src/libs/png.js
 * https://github.com/parallax/jsPDF/blob/v1.5.3/src/libs/png.js
 * which vendors PNG.js, copyright (c) 2011 Devon Govett, MIT license.
 *
 * This file keeps the chunk reader, the PNG filters, and the Adam7 passes
 * that processPNG needs. Canvas drawing, XMLHttpRequest loading, and APNG
 * playback from that file are not included: they call document and
 * setTimeout, which a B2C Commerce script does not have.
 *
 * MIT license, same terms as PNG.js:
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

var FlateStream = require('./zlib');

/**
 * @param {Uint8Array} data File bytes.
 * @param {number} pos Offset.
 * @returns {number} Unsigned 32-bit value.
 */
function readUInt32(data, pos) {
    return ((data[pos] * 16777216) + (data[pos + 1] << 16) + (data[pos + 2] << 8) + data[pos + 3]) >>> 0;
}

/**
 * @param {Uint8Array} data File bytes.
 * @param {number} pos Offset.
 * @param {number} length Byte count.
 * @returns {Array} Copied bytes.
 */
function readBytes(data, pos, length) {
    var out = [];
    var i;
    for (i = 0; i < length; i += 1) {
        out.push(data[pos + i]);
    }
    return out;
}

/**
 * @param {number} colorType PNG colour type.
 * @returns {number} Channels, not counting alpha.
 */
function colorCount(colorType) {
    if (colorType === 2 || colorType === 6) {
        return 3;
    }
    return 1;
}

/**
 * @param {PNG} png Image being parsed.
 * @param {Uint8Array} data File bytes.
 * @param {number} pos Offset of the tRNS payload.
 * @param {number} chunkSize Payload length.
 */
function readTransparency(png, data, pos, chunkSize) {
    var bytes = readBytes(data, pos, chunkSize);
    var palLen;
    var shortfall;
    var i;
    var image = png;
    if (png.colorType === 3) {
        palLen = png.palette.length / 3;
        if (bytes.length > palLen) {
            throw new Error('More transparent colors than palette size');
        }
        shortfall = palLen - bytes.length;
        for (i = 0; i < shortfall; i += 1) {
            bytes.push(255);
        }
        image.transparency.indexed = bytes;
    } else if (png.colorType === 0) {
        image.transparency.grayscale = bytes[0];
    } else if (png.colorType === 2) {
        image.transparency.rgb = bytes;
    }
}

/**
 * Reverse one PNG scanline filter.
 *
 * @param {number} filter Filter type byte.
 * @param {Uint8Array} source Inflated bytes.
 * @param {number} sourcePos First sample.
 * @param {Uint8Array} pixels Destination.
 * @param {number} destPos First destination sample.
 * @param {number} scanlineLength Samples in the row.
 * @param {number} pixelBytes Bytes per pixel.
 * @param {number} row Row index in this pass.
 * @returns {Object} sourcePos and destPos after the row.
 */
function unfilterRow(filter, source, sourcePos, pixels, destPos, scanlineLength, pixelBytes, row) {
    var i;
    var sample;
    var left;
    var upper;
    var upperLeft;
    var col;
    var predictor;
    var pa;
    var pb;
    var pc;
    var prior;
    var src = sourcePos;
    var dest = destPos;
    var output = pixels;

    if (filter < 0 || filter > 4) {
        throw new Error('Invalid filter algorithm: ' + filter);
    }
    for (i = 0; i < scanlineLength; i += 1) {
        sample = source[src];
        src += 1;
        left = i < pixelBytes ? 0 : pixels[dest - pixelBytes];
        col = Math.floor(i / pixelBytes);
        prior = (row - 1) * scanlineLength + (col * pixelBytes) + (i % pixelBytes);
        upper = row === 0 ? 0 : pixels[prior];
        if (row === 0 || col === 0) {
            upperLeft = 0;
        } else {
            upperLeft = pixels[prior - pixelBytes];
        }
        if (filter === 1) {
            sample = (sample + left) % 256;
        } else if (filter === 2) {
            sample = (sample + upper) % 256;
        } else if (filter === 3) {
            sample = (sample + Math.floor((left + upper) / 2)) % 256;
        } else if (filter === 4) {
            predictor = left + upper - upperLeft;
            pa = Math.abs(predictor - left);
            pb = Math.abs(predictor - upper);
            pc = Math.abs(predictor - upperLeft);
            if (pa <= pb && pa <= pc) {
                sample = (sample + left) % 256;
            } else if (pb <= pc) {
                sample = (sample + upper) % 256;
            } else {
                sample = (sample + upperLeft) % 256;
            }
        }
        output[dest] = sample;
        dest += 1;
    }
    return { sourcePos: src, destPos: dest };
}

/**
 * Read one PNG and expose its header, compressed IDAT bytes, and decoded pixels.
 *
 * @param {Uint8Array} data PNG file bytes.
 */
function PNG(data) {
    var pos = 8;
    var idat = [];
    var section;
    var chunkSize;
    var i;

    if (!data || data.length < 8 || data[0] !== 0x89 || data[1] !== 0x50 || data[2] !== 0x4e || data[3] !== 0x47) {
        throw new Error('Not a PNG file');
    }
    this.data = data;
    this.palette = null;
    this.transparency = {};
    this.text = {};

    while (pos + 8 <= data.length) {
        chunkSize = readUInt32(data, pos);
        pos += 4;
        section = String.fromCharCode(data[pos], data[pos + 1], data[pos + 2], data[pos + 3]);
        pos += 4;
        if (section === 'IHDR') {
            this.width = readUInt32(data, pos);
            this.height = readUInt32(data, pos + 4);
            this.bits = data[pos + 8];
            this.colorType = data[pos + 9];
            this.compressionMethod = data[pos + 10];
            this.filterMethod = data[pos + 11];
            this.interlaceMethod = data[pos + 12];
        } else if (section === 'PLTE') {
            this.palette = readBytes(data, pos, chunkSize);
        } else if (section === 'IDAT') {
            for (i = 0; i < chunkSize; i += 1) {
                idat.push(data[pos + i]);
            }
        } else if (section === 'tRNS') {
            readTransparency(this, data, pos, chunkSize);
        } else if (section === 'IEND') {
            break;
        }
        pos += chunkSize + 4;
    }

    this.colors = colorCount(this.colorType);
    this.hasAlphaChannel = this.colorType === 4 || this.colorType === 6;
    this.pixelBitlength = this.bits * (this.colors + (this.hasAlphaChannel ? 1 : 0));
    this.colorSpace = this.colors === 1 ? 'DeviceGray' : 'DeviceRGB';
    this.imgData = new Uint8Array(idat);
}

/**
 * Decode the IDAT stream into raw samples. Interlaced images are deinterlaced.
 *
 * @returns {Uint8Array} Unfiltered samples.
 */
PNG.prototype.decodePixels = function decodePixels() {
    var pixelBytes = this.pixelBitlength / 8;
    var fullPixels;
    var inflated;
    var pos;
    var png = this;

    if (pixelBytes !== Math.floor(pixelBytes) || pixelBytes < 1) {
        throw new Error('PNG bit depth is not supported by the decoder');
    }
    fullPixels = new Uint8Array(this.width * this.height * pixelBytes);
    if (this.imgData.length === 0) {
        return fullPixels;
    }
    inflated = new FlateStream(this.imgData).getBytes();
    pos = 0;

    /**
     * @param {number} x0 Starting column.
     * @param {number} y0 Starting row.
     * @param {number} dx Column step.
     * @param {number} dy Row step.
     */
    function pass(x0, y0, dx, dy) {
        var w = Math.ceil((png.width - x0) / dx);
        var h = Math.ceil((png.height - y0) / dy);
        var isFull = png.width === w && png.height === h;
        // An Adam7 pass with no pixels is absent from the inflated stream.
        if (w <= 0 || h <= 0) {
            return;
        }
        var scanlineLength = pixelBytes * w;
        var pixels = isFull ? fullPixels : new Uint8Array(scanlineLength * h);
        var row = 0;
        var dest = 0;
        var filter;
        var fullPos;
        var partPos;
        var i;
        var j;
        var step;

        while (row < h && pos < inflated.length) {
            filter = inflated[pos];
            pos += 1;
            step = unfilterRow(filter, inflated, pos, pixels, dest, scanlineLength, pixelBytes, row);
            pos = step.sourcePos;
            dest = step.destPos;
            if (!isFull) {
                fullPos = ((y0 + (row * dy)) * png.width + x0) * pixelBytes;
                partPos = row * scanlineLength;
                for (i = 0; i < w; i += 1) {
                    for (j = 0; j < pixelBytes; j += 1) {
                        fullPixels[fullPos] = pixels[partPos];
                        fullPos += 1;
                        partPos += 1;
                    }
                    fullPos += (dx - 1) * pixelBytes;
                }
            }
            row += 1;
        }
    }

    if (png.interlaceMethod === 1) {
        pass(0, 0, 8, 8);
        pass(4, 0, 8, 8);
        pass(0, 4, 4, 8);
        pass(2, 0, 4, 4);
        pass(0, 2, 2, 4);
        pass(1, 0, 2, 2);
        pass(0, 1, 1, 2);
    } else {
        pass(0, 0, 1, 1);
    }
    return fullPixels;
};

module.exports = PNG;
