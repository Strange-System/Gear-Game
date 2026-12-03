
const refWconst = (929 * 16 / 9) / 100;

const bettertextCache = new Map();
// cache system to optimize!!! ^^^ yippee!!!

function bettertext(str, x, y, maxWidth, maxHeight, dofit) {
    push();
    
    let xoff = 0;
    let yoff = 0;
    let txts = textSize();
    let txtm = 1;

    if (player.identity === "Tough") {
        xoff = refWconst*txts*-1/200;
    }
    if (player.identity === "Sorrow") {
        xoff = refWconst*txts*-0.5/200;
        yoff = refWconst*txts*-0.5/400;
    }
    if (player.identity === "Creative") {
        xoff = refWconst*txts*-1/200;
        yoff = refWconst*txts*1/55;
    }
    if (player.identity === "Wrath") {
        xoff = refWconst*txts*-1/80;
        yoff = refWconst*txts*-1/300;
        txtm = 1.3;
    }
    if (player.identity === "Panic") {
        xoff = refWconst*txts*-1/300;
        yoff = refWconst*txts*-1/200;
        txtm = 1.1;
    }

    let finalSize = txts * txtm;
    str = String(str);

    if (dofit && maxWidth > 0 && maxHeight > 0 && str.length > 0) {
        textWrap(WORD);

        // Separate caches for different fonts.
        const font = textFont();
        let fontCache = bettertextCache.get(font);

        if (!fontCache) {
            fontCache = new Map();
            bettertextCache.set(font, fontCache);
        }

        // These values determine the fitting result.
        const alignment = textAlign();
        const ratio = maxHeight / maxWidth;

        const cacheKey = JSON.stringify([
            str,
            ratio.toFixed(4),
            alignment.horizontal,
            alignment.vertical,
            textStyle(),
            (textLeading() / maxWidth).toFixed(4)
        ]);

        let fittedSize = fontCache.get(cacheKey);

        // Only measure text if we haven't calculated this before.
        if (fittedSize === undefined) {

            function fits(size) {
                textSize(size);
                let bounds = textBounds(str, 0, 0, maxWidth);

                return bounds.w <= maxWidth &&
                       bounds.h <= maxHeight;
            }

            let low = 0;
            let high = Math.max(1, finalSize);

            while (fits(high) && high < 4096) {
                high *= 2;
            }

            for (let i = 0; i < 15; i++) {
                let mid = (low + high) / 2;

                if (fits(mid)) {
                    low = mid;
                } else {
                    high = mid;
                }
            }

            if (fontCache.size >= 400) {
                fontCache.delete(fontCache.keys().next().value);
            }

            fittedSize = low / maxWidth;
            fontCache.set(cacheKey, fittedSize);
            }

        // Convert the cached proportion back into an actual font size.
        fittedSize *= maxWidth;

        // Adjust offsets to match the fitted font size.
        let scale = finalSize !== 0 ? fittedSize / finalSize : 1;
        xoff *= scale;
        yoff *= scale;

        finalSize = fittedSize;
    }

    textSize(finalSize);

    if (textAlign().horizontal === CENTER) {
        text(str, x+xoff, y+yoff, maxWidth);
    } else {
        text(str, x, y, maxWidth);
    }

    pop();
}
