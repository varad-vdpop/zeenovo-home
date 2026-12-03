// Small GIF89a encoder for the playground's "Download GIF" button: one shared 256-colour palette (median cut over a
// 15-bit colour histogram), LZW-compressed full frames, looping forever. No dependencies.

export type GifFrame = { pixels: Uint8ClampedArray; delayMs: number };

type Bin = { r: number; g: number; b: number; n: number };

function buildPalette(frames: GifFrame[]): Uint8Array {
  const hist = new Uint32Array(32768);
  const step = Math.max(1, Math.floor(frames.length / 24)); // a sample of frames is enough for the colour spread
  for (let f = 0; f < frames.length; f += step) {
    const px = frames[f].pixels;
    for (let i = 0; i < px.length; i += 4) hist[((px[i] >> 3) << 10) | ((px[i + 1] >> 3) << 5) | (px[i + 2] >> 3)]++;
  }
  const bins: Bin[] = [];
  for (let k = 0; k < hist.length; k++) if (hist[k]) bins.push({ r: ((k >> 10) << 3) | 4, g: (((k >> 5) & 31) << 3) | 4, b: ((k & 31) << 3) | 4, n: hist[k] });

  // Median cut: keep splitting the box with the widest colour range at its weighted median.
  const range = (box: Bin[], c: "r" | "g" | "b") => { let lo = 255, hi = 0; for (const x of box) { lo = Math.min(lo, x[c]); hi = Math.max(hi, x[c]); } return hi - lo; };
  let boxes: Bin[][] = [bins];
  while (boxes.length < 256) {
    let best = -1, bestScore = 0, channel: "r" | "g" | "b" = "r";
    boxes.forEach((box, i) => {
      if (box.length < 2) return;
      for (const c of ["r", "g", "b"] as const) { const score = range(box, c); if (score > bestScore) { bestScore = score; best = i; channel = c; } }
    });
    if (best < 0) break;
    const box = boxes[best].sort((a, b) => a[channel] - b[channel]);
    const total = box.reduce((s, x) => s + x.n, 0);
    let acc = 0, cut = 1;
    for (let i = 0; i < box.length - 1; i++) { acc += box[i].n; if (acc >= total / 2) { cut = i + 1; break; } }
    boxes = [...boxes.slice(0, best), box.slice(0, cut), box.slice(cut), ...boxes.slice(best + 1)];
  }
  const palette = new Uint8Array(768);
  boxes.forEach((box, i) => {
    const n = box.reduce((s, x) => s + x.n, 0);
    palette[i * 3] = Math.round(box.reduce((s, x) => s + x.r * x.n, 0) / n);
    palette[i * 3 + 1] = Math.round(box.reduce((s, x) => s + x.g * x.n, 0) / n);
    palette[i * 3 + 2] = Math.round(box.reduce((s, x) => s + x.b * x.n, 0) / n);
  });
  return palette;
}

function lzw(indices: Uint8Array, out: number[]) {
  const clear = 256, eoi = 257;
  let codeSize = 9, next = 258, cur = 0, bits = 0;
  const bytes: number[] = [];
  const emit = (code: number) => { cur |= code << bits; bits += codeSize; while (bits >= 8) { bytes.push(cur & 255); cur >>>= 8; bits -= 8; } };
  const write = (code: number) => { emit(code); if (next > (1 << codeSize) - 1 && codeSize < 12) codeSize++; };
  const dict = new Map<number, number>();
  emit(clear);
  let prefix = indices[0];
  for (let i = 1; i < indices.length; i++) {
    const k = indices[i], key = prefix * 256 + k, hit = dict.get(key);
    if (hit !== undefined) { prefix = hit; continue; }
    write(prefix);
    if (next < 4096) dict.set(key, next++);
    else { emit(clear); dict.clear(); next = 258; codeSize = 9; }
    prefix = k;
  }
  write(prefix);
  emit(eoi);
  if (bits > 0) bytes.push(cur & 255);
  out.push(8);
  for (let i = 0; i < bytes.length; i += 255) { const n = Math.min(255, bytes.length - i); out.push(n); for (let j = 0; j < n; j++) out.push(bytes[i + j]); }
  out.push(0);
}

export function encodeGif(frames: GifFrame[], width: number, height: number): Uint8Array {
  const palette = buildPalette(frames);
  const lookup = new Int16Array(32768).fill(-1);
  const nearest = (r: number, g: number, b: number) => {
    let best = 0, bestD = Infinity;
    for (let i = 0; i < 256; i++) { const dr = palette[i * 3] - r, dg = palette[i * 3 + 1] - g, db = palette[i * 3 + 2] - b, d = dr * dr + dg * dg + db * db; if (d < bestD) { bestD = d; best = i; } }
    return best;
  };
  const out: number[] = [];
  const u16 = (v: number) => out.push(v & 255, (v >> 8) & 255);
  for (const c of "GIF89a") out.push(c.charCodeAt(0));
  u16(width); u16(height); out.push(0xf7, 0, 0);
  for (const v of palette) out.push(v);
  out.push(0x21, 0xff, 0x0b); for (const c of "NETSCAPE2.0") out.push(c.charCodeAt(0)); out.push(3, 1, 0, 0, 0); // loop forever
  const indices = new Uint8Array(width * height);
  for (const frame of frames) {
    const px = frame.pixels;
    for (let i = 0, p = 0; i < indices.length; i++, p += 4) {
      const key = ((px[p] >> 3) << 10) | ((px[p + 1] >> 3) << 5) | (px[p + 2] >> 3);
      let idx = lookup[key];
      if (idx < 0) idx = lookup[key] = nearest(px[p], px[p + 1], px[p + 2]);
      indices[i] = idx;
    }
    out.push(0x21, 0xf9, 4, 0x04); u16(Math.max(2, Math.round(frame.delayMs / 10))); out.push(0, 0);
    out.push(0x2c); u16(0); u16(0); u16(width); u16(height); out.push(0);
    lzw(indices, out);
  }
  out.push(0x3b);
  return Uint8Array.from(out);
}
