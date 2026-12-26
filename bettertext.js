
const refWconst = (929 * 16 / 9) / 100;

const bettertextCache = new Map();
// cache system to optimize!!! ^^^ yippee!!!

function bettertext(str, x, y, maxWidth, maxHeight, dofit = false, doalignx = true, doaligny = true, safetyBuffer = false, colorKeywords = false) {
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
        let sw = safetyBuffer && stroke() ? strokeWeight() : 0;

        let fitWidth = safetyBuffer
            ? maxWidth - sw - Wper/20
            : maxWidth;

        let fitHeight = safetyBuffer
            ? maxHeight - sw - Hper/10
            : maxHeight;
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
        const cacheKey = JSON.stringify([
            str,
            fitWidth,
            fitHeight,
            alignment.horizontal,
            alignment.vertical,
            textStyle(),
            textLeading(),
            finalSize
        ]);

        let fittedSize = fontCache.get(cacheKey);


        // Only measure text if we haven't calculated this before.
        if (fittedSize === undefined) {

            function fits(size) {
                textSize(size);
                let bounds = textBounds(str, 0, 0, fitWidth);

                return bounds.w <= fitWidth &&
                    bounds.h <= fitHeight;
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

            fittedSize = low;
            fontCache.set(cacheKey, fittedSize);
            }


        // Adjust offsets to match the fitted font size.
        let scale = finalSize !== 0 ? fittedSize / finalSize : 1;
        xoff *= scale;
        yoff *= scale;

        finalSize = fittedSize;
    }

    textSize(finalSize);

const drawX = x + (doalignx ? xoff : 0);
const drawY = y + (doaligny ? yoff : 0);

// The ordinary p5 text call remains the source of truth for layout.
text(str, drawX, drawY, maxWidth);
if (colorKeywords) {
    drawKeywordColors(str, drawX, drawY, maxWidth);
}

pop();

}

// This helper is deliberately limited to p5.js 2.3.2's 2D renderer.
// It uses p5's exact line layout, and redraws the *original entire string*
// through a small clip around each highlighted keyword. It does not create
// a separate wrapping/alignment algorithm.
function drawKeywordColors(str, x, y, maxWidth) {
  const renderer = p5.instance?._renderer;
  if (!renderer || !renderer._handleRectMode ||
      !renderer._processLines || !renderer._positionLines) return;

  const ctx = drawingContext;
  const originalBaseline = ctx.textBaseline;
  try {
    const box = renderer._handleRectMode(x, y, maxWidth, undefined);
    const lines = renderer._processLines(String(str), box.width);
    const positioned = renderer._positionLines(box.x, box.y, box.width, undefined, lines);
    const alignment = textAlign().horizontal;
    const pad = Math.min(Wper, Hper) / 20;
    const strokePad = stroke() ? strokeWeight() / 2 : 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const metrics = ctx.measureText(line);
      const lineStart = positioned[i].x - (
        alignment === CENTER ? metrics.width / 2 :
        alignment === RIGHT ? metrics.width : 0
      );
      const top = positioned[i].y - metrics.actualBoundingBoxAscent - pad - strokePad;
      const height = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent + 2*(pad+strokePad);

      for (const match of line.matchAll(/[A-Za-z][A-Za-z0-9_]*/g)) {
        const word = match[0];
        const identityKey = Object.keys(identityDefinitions).find(
          key => key.toLowerCase() === word.toLowerCase()
        );
        const status = Object.values(statusDefinitions).find(
          item => item.name.toLowerCase() === word.toLowerCase()
        );
        const keywordColor = identityKey ? identityDefinitions[identityKey].color : status?.color;
        if (!keywordColor) continue;

        const left = lineStart + ctx.measureText(line.slice(0, match.index)).width;
        const right = lineStart + ctx.measureText(line.slice(0, match.index + word.length)).width;
        if (right <= left) continue;

        push();
        ctx.save();
        try {
          ctx.beginPath();
          ctx.rect(left, top, right-left, height);
          ctx.clip();
          fill(keywordColor);
          text(str, x, y, maxWidth); // same p5 text layout as the original call
        } finally {
          ctx.restore();
          pop();
        }
      }
    }
  } finally {
    ctx.textBaseline = originalBaseline;
  }
}
