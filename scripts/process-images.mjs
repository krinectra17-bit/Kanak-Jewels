import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE_DIR =
  'C:/Users/ks953/.gemini/antigravity/brain/a4db95a8-0bd3-4980-a668-4181551e6792/.user_uploaded';
const OUT_DIR = path.resolve(process.cwd(), 'public/images/products');

fs.mkdirSync(OUT_DIR, { recursive: true });

/**
 * Seamlessly patches a rectangular region using surrounding pixels (top/bottom/left/right border interpolation
 * with subtle natural grain matching the surrounding surface), preserving all jewellery and foreground pixels.
 */
function patchRegionFromBorder(buffer, width, height, channels, rect, opts = {}) {
  const { x0, y0, x1, y1 } = rect;
  const feather = opts.feather ?? 6;
  const sampleBand = opts.sampleBand ?? 10;
  const onlySampleTopBottom = opts.onlySampleTopBottom ?? false;
  const onlyPatchIfCondition = opts.onlyPatchIfCondition ?? null;
  const out = Buffer.from(buffer);

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  // Deterministic tiny grain so patched solid surfaces retain authentic photographic texture
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let y = y0; y <= y1; y++) {
    const ty = (y - y0) / Math.max(1, y1 - y0);
    for (let x = x0; x <= x1; x++) {
      const tx = (x - x0) / Math.max(1, x1 - x0);
      const idx = (y * width + x) * channels;
      const origR = buffer[idx];
      const origG = buffer[idx + 1];
      const origB = buffer[idx + 2];

      if (onlyPatchIfCondition && !onlyPatchIfCondition(origR, origG, origB, x, y)) {
        continue;
      }

      // Sample top & bottom boundary averages across a small horizontal window
      const sampleX = clamp(x, 0, width - 1);
      let topR = 0, topG = 0, topB = 0, botR = 0, botG = 0, botB = 0;
      let leftR = 0, leftG = 0, leftB = 0, rightR = 0, rightG = 0, rightB = 0;

      for (let s = 0; s < sampleBand; s++) {
        const syTop = clamp(y0 - 2 - s, 0, height - 1);
        const syBot = clamp(y1 + 2 + s, 0, height - 1);
        const topIdx = (syTop * width + sampleX) * channels;
        const botIdx = (syBot * width + sampleX) * channels;
        topR += buffer[topIdx];
        topG += buffer[topIdx + 1];
        topB += buffer[topIdx + 2];
        botR += buffer[botIdx];
        botG += buffer[botIdx + 1];
        botB += buffer[botIdx + 2];

        const sxLeft = clamp(x0 - 2 - s, 0, width - 1);
        const sxRight = clamp(x1 + 2 + s, 0, width - 1);
        const sampleY = clamp(y, 0, height - 1);
        const leftIdx = (sampleY * width + sxLeft) * channels;
        const rightIdx = (sampleY * width + sxRight) * channels;
        leftR += buffer[leftIdx];
        leftG += buffer[leftIdx + 1];
        leftB += buffer[leftIdx + 2];
        rightR += buffer[rightIdx];
        rightG += buffer[rightIdx + 1];
        rightB += buffer[rightIdx + 2];
      }

      topR /= sampleBand; topG /= sampleBand; topB /= sampleBand;
      botR /= sampleBand; botG /= sampleBand; botB /= sampleBand;
      leftR /= sampleBand; leftG /= sampleBand; leftB /= sampleBand;
      rightR /= sampleBand; rightG /= sampleBand; rightB /= sampleBand;

      const vR = topR * (1 - ty) + botR * ty;
      const vG = topG * (1 - ty) + botG * ty;
      const vB = topB * (1 - ty) + botB * ty;

      let targetR, targetG, targetB;
      if (onlySampleTopBottom) {
        targetR = vR;
        targetG = vG;
        targetB = vB;
      } else {
        const hR = leftR * (1 - tx) + rightR * tx;
        const hG = leftG * (1 - tx) + rightG * tx;
        const hB = leftB * (1 - tx) + rightB * tx;
        // Weight vertical vs horizontal by proximity to edges
        const distV = Math.min(y - y0, y1 - y);
        const distH = Math.min(x - x0, x1 - x);
        const wV = distH / (distV + distH + 0.001);
        const wH = 1 - wV;
        targetR = vR * wV + hR * wH;
        targetG = vG * wV + hG * wH;
        targetB = vB * wV + hB * wH;
      }

      const noise = (rand() - 0.5) * (opts.grain ?? 3.5);
      targetR = clamp(targetR + noise, 0, 255);
      targetG = clamp(targetG + noise, 0, 255);
      targetB = clamp(targetB + noise, 0, 255);

      const edgeDist = Math.min(x - x0, x1 - x, y - y0, y1 - y);
      const alpha = edgeDist < feather ? (edgeDist + 1) / (feather + 1) : 1;

      out[idx] = Math.round(origR * (1 - alpha) + targetR * alpha);
      out[idx + 1] = Math.round(origG * (1 - alpha) + targetG * alpha);
      out[idx + 2] = Math.round(origB * (1 - alpha) + targetB * alpha);
    }
  }

  return out;
}

/**
 * Cleanly removes printed ink on a flat matte studio display card by interpolating
 * strictly from clean white card pixels (filtering out warm shadows or folds) and matching
 * the card's subtle horizontal lighting gradient.
 */
function cleanWhiteCardArea(buffer, width, height, channels, rects, sampleRowStart, sampleRowEnd) {
  const out = Buffer.from(buffer);
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  let seed = 4242;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (const rect of rects) {
    const { x0, y0, x1, y1, feather = 5 } = rect;
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        // Compute local clean card color at column x from clean card band
        let sumR = 0, sumG = 0, sumB = 0, count = 0;
        for (let sy = sampleRowStart; sy <= sampleRowEnd; sy++) {
          for (let dx = -4; dx <= 4; dx += 2) {
            const sx = clamp(x + dx, 0, width - 1);
            const sIdx = (sy * width + sx) * channels;
            const r = buffer[sIdx], g = buffer[sIdx + 1], b = buffer[sIdx + 2];
            // Accept neutral matte card pixels (shadowed white card can be ~180..240)
            if (r > 170 && g > 170 && b > 170 && Math.max(r, g, b) - Math.min(r, g, b) < 22) {
              sumR += r; sumG += g; sumB += b; count++;
            }
          }
        }
        if (count === 0) continue;
        // Subtle natural vertical highlight lift (+2 toward top of card)
        const vLift = ((sampleRowStart - y) / 140) * 3.5;
        const noise = (rand() - 0.5) * 2.2;
        const targetR = clamp(sumR / count + vLift + noise, 0, 255);
        const targetG = clamp(sumG / count + vLift + noise, 0, 255);
        const targetB = clamp(sumB / count + vLift + noise, 0, 255);

        const idx = (y * width + x) * channels;
        const edgeDist = Math.min(x - x0, x1 - x, y - y0, y1 - y);
        const alpha = edgeDist < feather ? (edgeDist + 1) / (feather + 1) : 1;

        out[idx] = Math.round(buffer[idx] * (1 - alpha) + targetR * alpha);
        out[idx + 1] = Math.round(buffer[idx + 1] * (1 - alpha) + targetG * alpha);
        out[idx + 2] = Math.round(buffer[idx + 2] * (1 - alpha) + targetB * alpha);
      }
    }
  }
  return out;
}

async function processAll() {
  // 1. Royal Multicolour Necklace Set (576x1024)
  // Cleanly remove top-right third-party watermark on dark teal background (x: 334..492, y: 40..218)
  {
    const src = path.join(SOURCE_DIR, 'media_1797266411273_485fcc19.jpg');
    const { data, info } = await sharp(src).raw().toBuffer({ resolveWithObject: true });

    // First pass: patch the white logo pixels inside dark teal backdrop
    const cleaned = patchRegionFromBorder(
      data,
      info.width,
      info.height,
      info.channels,
      { x0: 332, y0: 38, x1: 486, y1: 214 },
      {
        feather: 8,
        sampleBand: 14,
        onlySampleTopBottom: false,
        grain: 4.5,
      }
    );

    const baseImage = sharp(cleaned, {
      raw: { width: info.width, height: info.height, channels: info.channels },
    });

    await baseImage
      .clone()
      .webp({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'royal-multicolour-necklace-set-main.webp'));

    await baseImage
      .clone()
      .jpeg({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'royal-multicolour-necklace-set-main.jpg'));

    // Detail crop 1: Left necklace bust & matching earrings (full drop & earrings intact)
    await baseImage
      .clone()
      .extract({ left: 14, top: 75, width: 318, height: 645 })
      .webp({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'royal-multicolour-necklace-set-detail-1.webp'));

    // Detail crop 2: Right navy-magenta necklace bust & matching earrings
    await baseImage
      .clone()
      .extract({ left: 262, top: 245, width: 310, height: 645 })
      .webp({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'royal-multicolour-necklace-set-detail-2.webp'));
  }

  // 2. Silver Floral Designer Bangles (1024x1024)
  {
    const src = path.join(SOURCE_DIR, 'media_1797266431864_29f239ff.jpg');
    await sharp(src)
      .webp({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'silver-floral-designer-bangles-main.webp'));
    await sharp(src)
      .jpeg({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'silver-floral-designer-bangles-main.jpg'));

    // Macro detail crop of the floral filigree & gold blossom center
    await sharp(src)
      .extract({ left: 220, top: 225, width: 590, height: 590 })
      .resize(900, 900)
      .webp({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'silver-floral-designer-bangles-detail-1.webp'));
  }

  // 3. Butterfly Pendant Necklace (1024x1024)
  // Clean printed branding on the flat white cardboard card header only, leaving glove/chain/pendant 100% untouched
  {
    const src = path.join(SOURCE_DIR, 'media_1797266441851_edaf059d.jpg');
    const { data, info } = await sharp(src).raw().toBuffer({ resolveWithObject: true });

    const cleaned = cleanWhiteCardArea(
      data,
      info.width,
      info.height,
      info.channels,
      [
        { x0: 416, y0: 294, x1: 634, y1: 376, feather: 5 },
        { x0: 614, y0: 282, x1: 654, y1: 318, feather: 4 },
      ],
      382,
      405
    );

    const baseImage = sharp(cleaned, {
      raw: { width: info.width, height: info.height, channels: info.channels },
    });

    await baseImage
      .clone()
      .webp({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'butterfly-pendant-necklace-main.webp'));
    await baseImage
      .clone()
      .jpeg({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'butterfly-pendant-necklace-main.jpg'));

    // Tight macro detail crop on the butterfly halo pendant and chain
    await baseImage
      .clone()
      .extract({ left: 325, top: 410, width: 380, height: 380 })
      .resize(900, 900)
      .webp({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'butterfly-pendant-necklace-detail-1.webp'));
  }

  // 4. Ruby Drop Pendant & Earrings (1024x1024)
  {
    const src = path.join(SOURCE_DIR, 'media_1797266450939_ab4fd513.jpg');
    await sharp(src)
      .webp({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'ruby-drop-pendant-earrings-main.webp'));
    await sharp(src)
      .jpeg({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'ruby-drop-pendant-earrings-main.jpg'));

    // Macro detail 1: Crescent pendant with ruby pear drop
    await sharp(src)
      .extract({ left: 130, top: 390, width: 675, height: 595 })
      .resize(900, 900, { fit: 'cover' })
      .webp({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'ruby-drop-pendant-earrings-detail-1.webp'));

    // Macro detail 2: Matching paisley earrings with ruby pear drops
    await sharp(src)
      .extract({ left: 265, top: 40, width: 470, height: 365 })
      .resize(900, 900, { fit: 'cover' })
      .webp({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'ruby-drop-pendant-earrings-detail-2.webp'));
  }

  // 5. Infinity Silver Pendant (1024x1024)
  {
    const src = path.join(SOURCE_DIR, 'media_1797266459564_d0edc288.jpg');
    const { data, info } = await sharp(src).raw().toBuffer({ resolveWithObject: true });

    const cleaned = cleanWhiteCardArea(
      data,
      info.width,
      info.height,
      info.channels,
      [
        { x0: 408, y0: 320, x1: 638, y1: 406, feather: 5 },
        { x0: 622, y0: 306, x1: 660, y1: 342, feather: 4 },
      ],
      414,
      436
    );

    const baseImage = sharp(cleaned, {
      raw: { width: info.width, height: info.height, channels: info.channels },
    });

    await baseImage
      .clone()
      .webp({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'infinity-silver-pendant-main.webp'));
    await baseImage
      .clone()
      .jpeg({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'infinity-silver-pendant-main.jpg'));

    await baseImage
      .clone()
      .extract({ left: 335, top: 430, width: 390, height: 390 })
      .resize(900, 900)
      .webp({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'infinity-silver-pendant-detail-1.webp'));
  }

  // 6. Cherry Charm Necklace (1024x1024)
  {
    const src = path.join(SOURCE_DIR, 'media_1797266468430_29c95351.jpg');
    const { data, info } = await sharp(src).raw().toBuffer({ resolveWithObject: true });

    const cleaned = cleanWhiteCardArea(
      data,
      info.width,
      info.height,
      info.channels,
      [
        { x0: 420, y0: 304, x1: 640, y1: 384, feather: 5 },
        { x0: 616, y0: 286, x1: 656, y1: 324, feather: 4 },
      ],
      392,
      414
    );

    const baseImage = sharp(cleaned, {
      raw: { width: info.width, height: info.height, channels: info.channels },
    });

    await baseImage
      .clone()
      .webp({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'cherry-charm-necklace-main.webp'));
    await baseImage
      .clone()
      .jpeg({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'cherry-charm-necklace-main.jpg'));

    await baseImage
      .clone()
      .extract({ left: 325, top: 410, width: 380, height: 380 })
      .resize(900, 900)
      .webp({ quality: 92 })
      .toFile(path.join(OUT_DIR, 'cherry-charm-necklace-detail-1.webp'));
  }

  console.log('Processed all 6 product images and macro gallery crops into', OUT_DIR);
}

processAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
